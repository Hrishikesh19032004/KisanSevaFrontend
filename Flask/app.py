from flask import Flask, request, jsonify
from flask_cors import CORS
import torch
import torch.nn as nn
import torch.nn.functional as F
import torchvision.transforms as transforms
from torchvision.models import resnet50, ResNet50_Weights
import cv2
import numpy as np
from PIL import Image
import io
import base64
import requests
import json
import math
from datetime import datetime, timedelta
from sklearn.cluster import KMeans
from scipy import ndimage, stats
from skimage import segmentation, measure, filters, morphology
from skimage.feature import local_binary_pattern, graycomatrix, graycoprops
from skimage.color import rgb2hsv, rgb2lab
import logging
import warnings
warnings.filterwarnings('ignore')

app = Flask(__name__)
CORS(app)

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Device configuration
device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
logger.info(f"Using device: {device}")

class WeatherDataProcessor:
    """
    Processes weather data to extract drought and waterlogging indicators
    """
    def __init__(self, api_key="3f4d4fb5687d8952e20514b35bd51c49"):
        self.api_key = api_key
        self.base_url = "http://api.openweathermap.org/data/2.5"
        
    def get_current_weather(self, location):
        """Get current weather data for location"""
        try:
            url = f"{self.base_url}/weather"
            params = {
                'q': location,
                'appid': self.api_key,
                'units': 'metric'
            }
            response = requests.get(url, params=params)
            return response.json() if response.status_code == 200 else None
        except Exception as e:
            logger.error(f"Error fetching current weather: {e}")
            return None
    
    def get_forecast_data(self, location, days=7):
        """Get forecast data for specified days"""
        try:
            url = f"{self.base_url}/forecast"
            params = {
                'q': location,
                'appid': self.api_key,
                'units': 'metric',
                'cnt': days * 8  # 8 forecasts per day (3-hour intervals)
            }
            response = requests.get(url, params=params)
            return response.json() if response.status_code == 200 else None
        except Exception as e:
            logger.error(f"Error fetching forecast: {e}")
            return None
    
    def calculate_drought_indicators(self, weather_data, forecast_data):
        """Calculate drought stress indicators from weather data"""
        indicators = {
            'precipitation_deficit': 0.0,
            'high_temp_days': 0,
            'humidity_deficit': 0.0,
            'heat_stress_index': 0.0,
            'drought_probability': 0.0
        }
        
        if not weather_data or not forecast_data:
            return indicators
        
        try:
            # Current conditions
            current_temp = weather_data.get('main', {}).get('temp', 25)
            current_humidity = weather_data.get('main', {}).get('humidity', 50)
            
            # Analyze forecast data
            temps = []
            rainfall = []
            humidity_vals = []
            
            for item in forecast_data.get('list', []):
                temps.append(item['main']['temp'])
                humidity_vals.append(item['main']['humidity'])
                rain = item.get('rain', {}).get('3h', 0) or item.get('rain', {}).get('1h', 0) or 0
                rainfall.append(rain)
            
            # Calculate indicators
            avg_temp = np.mean(temps) if temps else current_temp
            total_rainfall = sum(rainfall)
            avg_humidity = np.mean(humidity_vals) if humidity_vals else current_humidity
            
            # High temperature days (>35°C indicates heat stress)
            indicators['high_temp_days'] = sum(1 for t in temps if t > 35)
            
            # Precipitation deficit (less than 5mm in a week indicates drought risk)
            indicators['precipitation_deficit'] = max(0, 5 - total_rainfall)
            
            # Humidity deficit (less than 40% indicates dry conditions)
            indicators['humidity_deficit'] = max(0, 40 - avg_humidity)
            
            # Heat stress index (combination of high temp and low humidity)
            indicators['heat_stress_index'] = max(0, (avg_temp - 30) * (50 - avg_humidity) / 100)
            
            # Overall drought probability
            drought_score = (
                indicators['precipitation_deficit'] * 0.4 +
                indicators['high_temp_days'] * 0.3 +
                indicators['humidity_deficit'] * 0.2 +
                indicators['heat_stress_index'] * 0.1
            )
            indicators['drought_probability'] = min(1.0, drought_score / 20.0)
            
        except Exception as e:
            logger.error(f"Error calculating drought indicators: {e}")
        
        return indicators
    
    def calculate_waterlogging_indicators(self, weather_data, forecast_data):
        """Calculate waterlogging indicators from weather data"""
        indicators = {
            'excess_rainfall': 0.0,
            'consecutive_rainy_days': 0,
            'rainfall_intensity': 0.0,
            'humidity_excess': 0.0,
            'waterlogging_probability': 0.0
        }
        
        if not weather_data or not forecast_data:
            return indicators
        
        try:
            current_humidity = weather_data.get('main', {}).get('humidity', 50)
            
            rainfall = []
            humidity_vals = []
            rainy_days = 0
            consecutive_rain = 0
            max_consecutive = 0
            
            for item in forecast_data.get('list', []):
                humidity_vals.append(item['main']['humidity'])
                rain = item.get('rain', {}).get('3h', 0) or item.get('rain', {}).get('1h', 0) or 0
                rainfall.append(rain)
                
                if rain > 0.1:  # Consider 0.1mm as rainy
                    consecutive_rain += 1
                    rainy_days += 1
                else:
                    max_consecutive = max(max_consecutive, consecutive_rain)
                    consecutive_rain = 0
            
            max_consecutive = max(max_consecutive, consecutive_rain)
            
            total_rainfall = sum(rainfall)
            avg_humidity = np.mean(humidity_vals) if humidity_vals else current_humidity
            max_intensity = max(rainfall) if rainfall else 0
            
            # Calculate indicators
            indicators['excess_rainfall'] = max(0, total_rainfall - 20)  # >20mm/week is excessive
            indicators['consecutive_rainy_days'] = max_consecutive
            indicators['rainfall_intensity'] = max_intensity
            indicators['humidity_excess'] = max(0, avg_humidity - 80)  # >80% indicates waterlogged conditions
            
            # Overall waterlogging probability
            waterlog_score = (
                min(indicators['excess_rainfall'] / 50, 1) * 0.4 +
                min(indicators['consecutive_rainy_days'] / 5, 1) * 0.3 +
                min(indicators['rainfall_intensity'] / 10, 1) * 0.2 +
                indicators['humidity_excess'] / 20 * 0.1
            )
            indicators['waterlogging_probability'] = min(1.0, waterlog_score)
            
        except Exception as e:
            logger.error(f"Error calculating waterlogging indicators: {e}")
        
        return indicators

class AdvancedSpectralAnalyzer:
    """
    Advanced spectral analysis for crop stress detection
    """
    @staticmethod
    def extract_vegetation_indices(image):
        """Extract multiple vegetation indices from RGB image"""
        # Convert to float
        img = image.astype(np.float32) / 255.0
        red = img[:, :, 0]
        green = img[:, :, 1]
        blue = img[:, :, 2]
        
        # Simulate NIR from RGB (approximation)
        nir = (green + red) / 2
        
        indices = {}
        
        # NDVI approximation
        indices['ndvi'] = (nir - red) / (nir + red + 1e-8)
        
        # Green NDVI
        indices['gndvi'] = (nir - green) / (nir + green + 1e-8)
        
        # Excess Green Index
        indices['exg'] = 2 * green - red - blue
        
        # Color Index of Vegetation
        indices['cive'] = 0.441 * red - 0.881 * green + 0.385 * blue + 18.78745
        
        # Normalized Green Red Difference Index
        indices['ngrdi'] = (green - red) / (green + red + 1e-8)
        
        return indices
    
    @staticmethod
    def analyze_drought_features(image, weather_indicators):
        """Analyze image features specific to drought stress"""
        # Convert to different color spaces
        hsv = rgb2hsv(image)
        lab = rgb2lab(image)
        
        # Extract features
        features = {}
        
        # Color-based drought indicators
        # Yellowing/browning detection
        hue = hsv[:, :, 0]
        saturation = hsv[:, :, 2]
        
        # Yellow-brown range in HSV (drought stress colors)
        yellow_brown_mask = ((hue >= 0.08) & (hue <= 0.17)) | (hue <= 0.08)
        features['yellow_brown_ratio'] = np.mean(yellow_brown_mask) * weather_indicators.get('drought_probability', 0.5)
        
        # Reduced saturation indicates stress
        features['low_saturation_ratio'] = np.mean(saturation < 0.3) * weather_indicators.get('drought_probability', 0.5)
        
        # Texture analysis for wilting detection
        gray = cv2.cvtColor(image, cv2.COLOR_RGB2GRAY)
        
        # Local Binary Pattern for texture
        lbp = local_binary_pattern(gray, 24, 3, method='uniform')
        features['texture_uniformity'] = np.std(lbp)
        
        # Edge density (wilted leaves have different edge patterns)
        edges = cv2.Canny(gray, 50, 150)
        features['edge_density'] = np.mean(edges > 0)
        
        # Spectral indices
        indices = AdvancedSpectralAnalyzer.extract_vegetation_indices(image)
        
        # Low NDVI indicates stress
        features['ndvi_mean'] = np.mean(indices['ndvi'])
        features['ndvi_std'] = np.std(indices['ndvi'])
        
        # Combine with weather data
        features['drought_stress_score'] = (
            features['yellow_brown_ratio'] * 0.3 +
            features['low_saturation_ratio'] * 0.2 +
            (1 - features['ndvi_mean']) * 0.3 +
            features['texture_uniformity'] / 100 * 0.2
        ) * weather_indicators.get('drought_probability', 0.5)
        
        return features
    
    @staticmethod
    def analyze_waterlogging_features(image, weather_indicators):
        """Analyze image features specific to waterlogging stress"""
        hsv = rgb2hsv(image)
        lab = rgb2lab(image)
        
        features = {}
        
        # Color-based waterlogging indicators
        # Dark, bluish-green coloration
        hue = hsv[:, :, 0]
        value = hsv[:, :, 2]
        
        # Dark green/blue range (waterlogged vegetation)
        waterlog_color_mask = ((hue >= 0.25) & (hue <= 0.65)) & (value < 0.5)
        features['dark_green_ratio'] = np.mean(waterlog_color_mask) * weather_indicators.get('waterlogging_probability', 0.5)
        
        # Reduced brightness indicates waterlogging
        features['low_brightness_ratio'] = np.mean(value < 0.4) * weather_indicators.get('waterlogging_probability', 0.5)
        
        # Water reflection detection
        b_channel = lab[:, :, 2]  # Blue-yellow channel in LAB
        features['blue_shift'] = np.mean(b_channel < -10)  # Negative values indicate blue shift
        
        # Spectral indices
        indices = AdvancedSpectralAnalyzer.extract_vegetation_indices(image)
        
        # Modified vegetation indices for waterlogging
        features['excess_green_mean'] = np.mean(indices['exg'])
        features['cive_mean'] = np.mean(indices['cive'])
        
        # Surface water detection (high reflectance in certain areas)
        gray = cv2.cvtColor(image, cv2.COLOR_RGB2GRAY)
        water_mask = gray > 200  # Bright reflective areas
        features['water_reflection_ratio'] = np.mean(water_mask)
        
        # Combine features
        features['waterlogging_stress_score'] = (
            features['dark_green_ratio'] * 0.3 +
            features['low_brightness_ratio'] * 0.2 +
            features['blue_shift'] * 0.2 +
            features['water_reflection_ratio'] * 0.3
        ) * weather_indicators.get('waterlogging_probability', 0.5)
        
        return features

class EnhancedStressDetectionModel(nn.Module):
    """
    Enhanced PyTorch model with weather integration and fine-tuned feature extraction
    """
    def __init__(self, num_classes=3):  # drought, waterlogging, healthy
        super(EnhancedStressDetectionModel, self).__init__()
        
        # Pre-trained ResNet50 backbone
        self.backbone = resnet50(weights=ResNet50_Weights.DEFAULT)
        self.backbone.fc = nn.Identity()
        
        # Weather feature processor
        self.weather_processor = nn.Sequential(
            nn.Linear(8, 64),  # 8 weather features
            nn.ReLU(),
            nn.Dropout(0.2),
            nn.Linear(64, 128),
            nn.ReLU(),
        )
        
        # Spectral feature processor
        self.spectral_processor = nn.Sequential(
            nn.Linear(12, 64),  # 12 spectral features
            nn.ReLU(),
            nn.Dropout(0.2),
            nn.Linear(64, 128),
            nn.ReLU(),
        )
        
        # Combined feature processor
        self.feature_fusion = nn.Sequential(
            nn.Linear(2048 + 128 + 128, 1024),  # ResNet + weather + spectral
            nn.ReLU(),
            nn.Dropout(0.5),
            nn.Linear(1024, 512),
            nn.ReLU(),
            nn.Dropout(0.3),
            nn.Linear(512, 256),
            nn.ReLU(),
        )
        
        # Stress-specific heads
        self.drought_head = nn.Sequential(
            nn.Linear(256, 128),
            nn.ReLU(),
            nn.Linear(128, 2),  # drought/no_drought
        )
        
        self.waterlog_head = nn.Sequential(
            nn.Linear(256, 128),
            nn.ReLU(),
            nn.Linear(128, 2),  # waterlog/no_waterlog
        )
        
        # Severity estimation
        self.severity_head = nn.Sequential(
            nn.Linear(256, 128),
            nn.ReLU(),
            nn.Linear(128, 1),  # severity score 0-1
        )
        
        # Final classification
        self.classifier = nn.Linear(256, num_classes)
    
    def forward(self, image, weather_features, spectral_features):
        # Extract image features
        img_features = self.backbone(image)
        
        # Process weather features
        weather_processed = self.weather_processor(weather_features)
        
        # Process spectral features
        spectral_processed = self.spectral_processor(spectral_features)
        
        # Fuse all features
        combined = torch.cat([img_features, weather_processed, spectral_processed], dim=1)
        fused_features = self.feature_fusion(combined)
        
        # Multi-head outputs
        drought_pred = self.drought_head(fused_features)
        waterlog_pred = self.waterlog_head(fused_features)
        severity = torch.sigmoid(self.severity_head(fused_features))
        classification = self.classifier(fused_features)
        
        return {
            'drought': torch.softmax(drought_pred, dim=1),
            'waterlogging': torch.softmax(waterlog_pred, dim=1),
            'severity': severity,
            'classification': torch.softmax(classification, dim=1)
        }

class CropStressMapper:
    """
    Main class for crop stress detection and mapping
    """
    def __init__(self):
        self.weather_processor = WeatherDataProcessor()
        self.spectral_analyzer = AdvancedSpectralAnalyzer()
        self.model = EnhancedStressDetectionModel()
        self.model.eval()
        
        # Image preprocessing
        self.transform = transforms.Compose([
            transforms.Resize((224, 224)),
            transforms.ToTensor(),
            transforms.Normalize(mean=[0.485, 0.456, 0.406], 
                               std=[0.229, 0.224, 0.225])
        ])
    
    def process_image_with_weather(self, image, location):
        """Process image with weather data integration"""
        try:
            # Get weather data
            current_weather = self.weather_processor.get_current_weather(location)
            forecast_data = self.weather_processor.get_forecast_data(location, 7)
            
            # Calculate weather indicators
            drought_indicators = self.weather_processor.calculate_drought_indicators(
                current_weather, forecast_data
            )
            waterlog_indicators = self.weather_processor.calculate_waterlogging_indicators(
                current_weather, forecast_data
            )
            
            # Analyze image features
            drought_features = self.spectral_analyzer.analyze_drought_features(
                image, drought_indicators
            )
            waterlog_features = self.spectral_analyzer.analyze_waterlogging_features(
                image, waterlog_indicators
            )
            
            # Create stress probability maps
            stress_maps = self.create_stress_maps(
                image, drought_features, waterlog_features, 
                drought_indicators, waterlog_indicators
            )
            
            # Generate comprehensive report
            report = self.generate_detailed_report(
                drought_indicators, waterlog_indicators,
                drought_features, waterlog_features,
                current_weather, location
            )
            
            return {
                'stress_maps': stress_maps,
                'weather_data': {
                    'current': current_weather,
                    'drought_indicators': drought_indicators,
                    'waterlog_indicators': waterlog_indicators
                },
                'analysis': {
                    'drought_features': drought_features,
                    'waterlog_features': waterlog_features
                },
                'report': report
            }
            
        except Exception as e:
            logger.error(f"Error processing image with weather: {e}")
            raise
    
    def create_stress_maps(self, image, drought_features, waterlog_features, 
                          drought_indicators, waterlog_indicators):
        """Create pixel-wise stress probability maps"""
        h, w = image.shape[:2]
        
        # Initialize maps
        drought_map = np.zeros((h, w), dtype=np.float32)
        waterlog_map = np.zeros((h, w), dtype=np.float32)
        
        # Segment image for regional analysis
        segments = segmentation.slic(image, n_segments=100, compactness=10, sigma=1)
        
        for segment_id in np.unique(segments):
            mask = segments == segment_id
            segment_pixels = image[mask]
            
            if len(segment_pixels) == 0:
                continue
            
            # Analyze segment
            segment_drought = self.analyze_segment_drought(segment_pixels, drought_indicators)
            segment_waterlog = self.analyze_segment_waterlog(segment_pixels, waterlog_indicators)
            
            # Apply to maps
            drought_map[mask] = segment_drought
            waterlog_map[mask] = segment_waterlog
        
        # Apply Gaussian smoothing
        drought_map = ndimage.gaussian_filter(drought_map, sigma=2)
        waterlog_map = ndimage.gaussian_filter(waterlog_map, sigma=2)
        
        return {
            'drought_probability': drought_map,
            'waterlogging_probability': waterlog_map
        }
    
    def analyze_segment_drought(self, pixels, weather_indicators):
        """Analyze a segment for drought stress"""
        if len(pixels) == 0:
            return 0.0
        
        # Color analysis
        mean_color = np.mean(pixels, axis=0) / 255.0
        hsv_mean = rgb2hsv(mean_color.reshape(1, 1, 3))[0, 0]
        
        # Drought color indicators
        hue = hsv_mean[0]
        sat = hsv_mean[1]
        val = hsv_mean[2]
        
        # Yellow-brown stress colors
        color_stress = 0.0
        if 0.08 <= hue <= 0.17 or hue <= 0.08:  # Yellow to brown
            color_stress = 0.7
        
        # Low saturation indicates stress
        sat_stress = max(0, (0.5 - sat) * 2)
        
        # Brightness factor
        brightness_factor = 1.0 - val if val < 0.6 else 0.0
        
        # Combine with weather probability
        segment_drought = (
            color_stress * 0.4 +
            sat_stress * 0.3 +
            brightness_factor * 0.3
        ) * weather_indicators.get('drought_probability', 0.5)
        
        return min(1.0, segment_drought)
    
    def analyze_segment_waterlog(self, pixels, weather_indicators):
        """Analyze a segment for waterlogging stress"""
        if len(pixels) == 0:
            return 0.0
        
        # Color analysis
        mean_color = np.mean(pixels, axis=0) / 255.0
        hsv_mean = rgb2hsv(mean_color.reshape(1, 1, 3))[0, 0]
        
        hue = hsv_mean[0]
        sat = hsv_mean[1]
        val = hsv_mean[2]
        
        # Dark green-blue stress colors
        color_stress = 0.0
        if 0.25 <= hue <= 0.65 and val < 0.5:  # Dark green/blue
            color_stress = 0.8
        
        # High reflectance (water surface)
        water_reflection = 1.0 if val > 0.8 else 0.0
        
        # Combine with weather probability
        segment_waterlog = (
            color_stress * 0.6 +
            water_reflection * 0.4
        ) * weather_indicators.get('waterlogging_probability', 0.5)
        
        return min(1.0, segment_waterlog)
    
    def generate_detailed_report(self, drought_indicators, waterlog_indicators,
                               drought_features, waterlog_features, 
                               current_weather, location):
        """Generate comprehensive analysis report"""
        report = {
            'location': location,
            'analysis_timestamp': datetime.now().isoformat(),
            'weather_summary': {},
            'stress_analysis': {},
            'recommendations': []
        }
        
        # Weather summary
        if current_weather:
            report['weather_summary'] = {
                'temperature': current_weather.get('main', {}).get('temp'),
                'humidity': current_weather.get('main', {}).get('humidity'),
                'description': current_weather.get('weather', [{}])[0].get('description', ''),
                'rainfall_7days': sum([item.get('rain', {}).get('3h', 0) 
                                     for item in current_weather.get('list', [])]) if 'list' in current_weather else 0
            }
        
        # Stress analysis
        drought_risk = drought_indicators.get('drought_probability', 0) * 100
        waterlog_risk = waterlog_indicators.get('waterlogging_probability', 0) * 100
        
        report['stress_analysis'] = {
            'drought_risk_percentage': round(drought_risk, 1),
            'waterlogging_risk_percentage': round(waterlog_risk, 1),
            'primary_stress_type': 'drought' if drought_risk > waterlog_risk else 'waterlogging' if waterlog_risk > 0.3 else 'healthy',
            'severity_level': self.get_severity_level(max(drought_risk, waterlog_risk)),
            'affected_area_percentage': round(max(drought_features.get('drought_stress_score', 0) * 100,
                                                 waterlog_features.get('waterlogging_stress_score', 0) * 100), 1)
        }
        
        # Recommendations
        if drought_risk > 50:
            report['recommendations'].extend([
                'Increase irrigation frequency and duration',
                'Apply mulch to retain soil moisture',
                'Consider drought-resistant crop varieties',
                'Monitor soil moisture levels daily'
            ])
        
        if waterlog_risk > 50:
            report['recommendations'].extend([
                'Improve field drainage systems',
                'Reduce irrigation until conditions improve',
                'Monitor for fungal diseases',
                'Consider raised bed cultivation'
            ])
        
        if max(drought_risk, waterlog_risk) < 30:
            report['recommendations'].append('Maintain current agricultural practices')
        
        return report
    
    def get_severity_level(self, risk_percentage):
        """Convert risk percentage to severity level"""
        if risk_percentage > 75:
            return 'Critical'
        elif risk_percentage > 50:
            return 'High'
        elif risk_percentage > 25:
            return 'Moderate'
        else:
            return 'Low'

# Initialize the crop stress mapper
crop_mapper = CropStressMapper()

@app.route('/analyze_crop_stress', methods=['POST'])
def analyze_crop_stress():
    """Main endpoint for crop stress analysis"""
    try:
        data = request.json
        
        # Decode image
        image_data = base64.b64decode(data['image'].split(',')[1])
        image = Image.open(io.BytesIO(image_data)).convert('RGB')
        image_array = np.array(image)
        
        # Get location
        location = data.get('location', 'Mumbai, Maharashtra')
        
        # Process image with weather integration
        result = crop_mapper.process_image_with_weather(image_array, location)
        
        # Encode stress maps as base64
        drought_map = result['stress_maps']['drought_probability']
        waterlog_map = result['stress_maps']['waterlogging_probability']
        
        # Create colored overlay maps
        drought_overlay = create_colored_overlay(drought_map, 'red')
        waterlog_overlay = create_colored_overlay(waterlog_map, 'blue')
        
        response = {
            'success': True,
            'drought_map': drought_overlay,
            'waterlogging_map': waterlog_overlay,
            'weather_data': result['weather_data'],
            'report': result['report'],
            'analysis': result['analysis']
        }
        
        return jsonify(response)
        
    except Exception as e:
        logger.error(f"Error in crop stress analysis: {e}")
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

def create_colored_overlay(probability_map, color):
    """Create colored overlay for probability map"""
    # Normalize to 0-255
    normalized = ((probability_map - probability_map.min()) / 
                  (probability_map.max() - probability_map.min() + 1e-8) * 255).astype(np.uint8)
    
    # Create colored overlay
    if color == 'red':
        colored = cv2.applyColorMap(normalized, cv2.COLORMAP_HOT)
    else:  # blue
        colored = cv2.applyColorMap(normalized, cv2.COLORMAP_COOL)
    
    # Convert to base64
    _, buffer = cv2.imencode('.png', colored)
    img_base64 = base64.b64encode(buffer).decode()
    
    return f"data:image/png;base64,{img_base64}"

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'device': str(device),
        'timestamp': datetime.now().isoformat()
    })

if __name__ == '__main__':
    logger.info("Starting Enhanced Crop Stress Detection Server...")
    app.run(debug=True, host='0.0.0.0', port=5000)