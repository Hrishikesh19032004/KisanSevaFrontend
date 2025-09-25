# advanced_models.py - Enhanced ML models for better crop stress detection

import numpy as np
import cv2
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.svm import SVM
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split, GridSearchCV
from sklearn.metrics import classification_report, accuracy_score
import joblib
from skimage.feature import graycomatrix, graycoprops, local_binary_pattern
from skimage.filters import sobel
from skimage.measure import regionprops
from skimage.segmentation import slic
import warnings
warnings.filterwarnings('ignore')

class AdvancedCropStressDetector:
    def __init__(self):
        self.models = {}
        self.scaler = StandardScaler()
        self.feature_names = [
            'mean_r', 'mean_g', 'mean_b',
            'std_r', 'std_g', 'std_b',
            'ndvi', 'ndwi', 'gndvi', 'evi',
            'contrast', 'dissimilarity', 'homogeneity', 'energy',
            'lbp_uniformity', 'edge_density',
            'brightness', 'saturation'
        ]
        
    def extract_advanced_features(self, image_patch):
        """Extract comprehensive features for better stress detection"""
        features = []
        
        # Ensure the patch is RGB
        if len(image_patch.shape) == 3 and image_patch.shape[2] == 3:
            r, g, b = cv2.split(image_patch)
        else:
            r = g = b = cv2.cvtColor(image_patch, cv2.COLOR_BGR2GRAY) if len(image_patch.shape) == 3 else image_patch
        
        # Basic color statistics
        features.extend([
            np.mean(r) / 255.0, np.mean(g) / 255.0, np.mean(b) / 255.0,
            np.std(r) / 255.0, np.std(g) / 255.0, np.std(b) / 255.0
        ])
        
        # Vegetation indices
        r_norm, g_norm, b_norm = r/255.0, g/255.0, b/255.0
        nir = g_norm  # Approximating NIR with green band
        
        # NDVI (Normalized Difference Vegetation Index)
        ndvi = (nir - r_norm) / (nir + r_norm + 1e-8)
        features.append(np.mean(ndvi))
        
        # NDWI (Normalized Difference Water Index)
        ndwi = (g_norm - b_norm) / (g_norm + b_norm + 1e-8)
        features.append(np.mean(ndwi))
        
        # GNDVI (Green NDVI)
        gndvi = (nir - g_norm) / (nir + g_norm + 1e-8)
        features.append(np.mean(gndvi))
        
        # EVI (Enhanced Vegetation Index)
        evi = 2.5 * ((nir - r_norm) / (nir + 6 * r_norm - 7.5 * b_norm + 1))
        features.append(np.mean(evi))
        
        # Texture features using Gray-Level Co-occurrence Matrix (GLCM)
        gray = cv2.cvtColor(image_patch, cv2.COLOR_RGB2GRAY) if len(image_patch.shape) == 3 else image_patch
        gray_scaled = (gray / 16).astype(np.uint8)  # Reduce levels for GLCM
        
        try:
            glcm = graycomatrix(gray_scaled, distances=[1], angles=[0], levels=16, symmetric=True, normed=True)
            contrast = graycoprops(glcm, 'contrast')[0, 0]
            dissimilarity = graycoprops(glcm, 'dissimilarity')[0, 0]
            homogeneity = graycoprops(glcm, 'homogeneity')[0, 0]
            energy = graycoprops(glcm, 'energy')[0, 0]
            
            features.extend([contrast, dissimilarity, homogeneity, energy])
        except:
            features.extend([0, 0, 0, 0])  # Default values if GLCM fails
        
        # Local Binary Pattern (LBP) for texture
        try:
            radius = 1
            n_points = 8
            lbp = local_binary_pattern(gray, n_points, radius, method='uniform')
            lbp_hist, _ = np.histogram(lbp.ravel(), bins=n_points + 2, range=(0, n_points + 2))
            lbp_uniformity = np.max(lbp_hist) / np.sum(lbp_hist)
            features.append(lbp_uniformity)
        except:
            features.append(0)
        
        # Edge density
        edges = sobel(gray)
        edge_density = np.mean(edges)
        features.append(edge_density)
        
        # Color space features
        hsv = cv2.cvtColor(image_patch, cv2.COLOR_RGB2HSV) if len(image_patch.shape) == 3 else cv2.cvtColor(cv2.cvtColor(image_patch, cv2.COLOR_GRAY2RGB), cv2.COLOR_RGB2HSV)
        brightness = np.mean(hsv[:, :, 2]) / 255.0
        saturation = np.mean(hsv[:, :, 1]) / 255.0
        features.extend([brightness, saturation])
        
        return np.array(features)
    
    def generate_synthetic_training_data(self, n_samples=20000):
        """Generate more sophisticated synthetic training data"""
        np.random.seed(42)
        
        X = []
        y_drought = []
        y_nutrient = []
        y_waterlog = []
        
        for _ in range(n_samples):
            # Generate realistic feature combinations
            features = np.random.rand(len(self.feature_names))
            
            # Simulate different crop conditions
            condition = np.random.choice(['healthy', 'drought', 'nutrient_def', 'waterlogged'], 
                                       p=[0.4, 0.25, 0.25, 0.1])
            
            if condition == 'healthy':
                # Healthy crops: high NDVI, balanced colors
                features[6] = np.random.uniform(0.6, 0.9)  # High NDVI
                features[1] = np.random.uniform(0.4, 0.8)  # Good green
                features[0] = np.random.uniform(0.2, 0.5)  # Lower red
                drought_label = np.random.uniform(0, 0.2)
                nutrient_label = np.random.uniform(0, 0.2)
                waterlog_label = np.random.uniform(0, 0.1)
                
            elif condition == 'drought':
                # Drought: low NDVI, high red, low moisture indicators
                features[6] = np.random.uniform(0.1, 0.4)  # Low NDVI
                features[0] = np.random.uniform(0.5, 0.9)  # High red
                features[1] = np.random.uniform(0.1, 0.4)  # Low green
                features[16] = np.random.uniform(0.3, 0.7)  # Lower brightness
                drought_label = np.random.uniform(0.6, 1.0)
                nutrient_label = np.random.uniform(0, 0.3)
                waterlog_label = np.random.uniform(0, 0.1)
                
            elif condition == 'nutrient_def':
                # Nutrient deficiency: moderate NDVI, specific color patterns
                features[6] = np.random.uniform(0.3, 0.6)  # Moderate NDVI
                features[1] = np.random.uniform(0.2, 0.5)  # Reduced green
                features[0] = np.random.uniform(0.4, 0.7)  # Moderate red
                features[17] = np.random.uniform(0.2, 0.6)  # Lower saturation
                drought_label = np.random.uniform(0, 0.4)
                nutrient_label = np.random.uniform(0.5, 1.0)
                waterlog_label = np.random.uniform(0, 0.2)
                
            else:  # waterlogged
                # Waterlogging: high NDWI, bluish tint
                features[7] = np.random.uniform(0.3, 0.8)  # High NDWI
                features[2] = np.random.uniform(0.4, 0.8)  # High blue
                features[1] = np.random.uniform(0.3, 0.6)  # Moderate green
                features[16] = np.random.uniform(0.2, 0.5)  # Lower brightness
                drought_label = np.random.uniform(0, 0.2)
                nutrient_label = np.random.uniform(0, 0.3)
                waterlog_label = np.random.uniform(0.4, 1.0)
            
            X.append(features)
            y_drought.append(drought_label)
            y_nutrient.append(nutrient_label)
            y_waterlog.append(waterlog_label)
        
        return np.array(X), np.array(y_drought), np.array(y_nutrient), np.array(y_waterlog)
    
    def train_models(self):
        """Train advanced ML models with hyperparameter tuning"""
        print("Generating training data...")
        X, y_drought, y_nutrient, y_waterlog = self.generate_synthetic_training_data()
        
        # Scale features
        X_scaled = self.scaler.fit_transform(X)
        
        # Convert regression to classification for better performance
        y_drought_class = (y_drought > 0.5).astype(int)
        y_nutrient_class = (y_nutrient > 0.5).astype(int)
        y_waterlog_class = (y_waterlog > 0.5).astype(int)
        
        models_config = {
            'drought': y_drought_class,
            'nutrient': y_nutrient_class,
            'waterlogging': y_waterlog_class
        }
        
        for stress_type, y_labels in models_config.items():
            print(f"Training {stress_type} model...")
            
            X_train, X_test, y_train, y_test = train_test_split(
                X_scaled, y_labels, test_size=0.2, random_state=42, stratify=y_labels
            )
            
            # Try different algorithms
            algorithms = {
                'rf': RandomForestClassifier(random_state=42),
                'gb': GradientBoostingClassifier(random_state=42)
            }
            
            best_score = 0
            best_model = None
            
            for name, model in algorithms.items():
                # Hyperparameter tuning
                if name == 'rf':
                    param_grid = {
                        'n_estimators': [100, 200],
                        'max_depth': [10, 15, None],
                        'min_samples_split': [2, 5],
                        'min_samples_leaf': [1, 2]
                    }
                else:  # Gradient Boosting
                    param_grid = {
                        'n_estimators': [100, 200],
                        'learning_rate': [0.1, 0.05],
                        'max_depth': [3, 5],
                        'min_samples_split': [2, 5]
                    }
                
                grid_search = GridSearchCV(model, param_grid, cv=3, scoring='accuracy', n_jobs=-1)
                grid_search.fit(X_train, y_train)
                
                score = grid_search.best_score_
                if score > best_score:
                    best_score = score
                    best_model = grid_search.best_estimator_
                
                print(f"  {name.upper()}: {score:.4f}")
            
            # Test best model
            test_accuracy = accuracy_score(y_test, best_model.predict(X_test))
            print(f"  Best {stress_type} model test accuracy: {test_accuracy:.4f}")
            
            self.models[stress_type] = best_model
        
        print("Training completed!")
    
    def save_models(self, directory='models'):
        """Save trained models"""
        import os
        os.makedirs(directory, exist_ok=True)
        
        for stress_type, model in self.models.items():
            joblib.dump(model, f'{directory}/advanced_{stress_type}_model.joblib')
        
        joblib.dump(self.scaler, f'{directory}/advanced_scaler.joblib')
        print(f"Models saved to {directory}/")
    
    def load_models(self, directory='models'):
        """Load pre-trained models"""
        try:
            for stress_type in ['drought', 'nutrient', 'waterlogging']:
                self.models[stress_type] = joblib.load(f'{directory}/advanced_{stress_type}_model.joblib')
            
            self.scaler = joblib.load(f'{directory}/advanced_scaler.joblib')
            print("Advanced models loaded successfully!")
            return True
        except FileNotFoundError:
            print("Advanced models not found. Training new models...")
            return False
    
    def predict_stress(self, image_patch):
        """Predict stress levels for an image patch"""
        features = self.extract_advanced_features(image_patch)
        features_scaled = self.scaler.transform([features])
        
        predictions = {}
        for stress_type, model in self.models.items():
            # Get probability of stress (class 1)
            prob = model.predict_proba(features_scaled)[0][1]
            predictions[stress_type] = float(prob)
        
        return predictions

# Usage example and model training script
if __name__ == "__main__":
    detector = AdvancedCropStressDetector()
    
    # Try to load existing models
    if not detector.load_models():
        # Train new models if none exist
        detector.train_models()
        detector.save_models()
    
    print("Advanced crop stress detection models ready!")
    
    # Test with a sample patch
    sample_patch = np.random.randint(0, 255, (64, 64, 3), dtype=np.uint8)
    predictions = detector.predict_stress(sample_patch)
    print("Sample predictions:", predictions)