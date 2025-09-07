import React from 'react'
import { TrendingUp, Sprout, BarChart3, Zap } from "lucide-react";
import { Link } from "react-router-dom";
export default function CropsSection() {
  return (
    <>
        <section className="py-20 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Optimize Your <span className="text-green-700">Crops</span>
            </h2>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto">
              Get personalized recommendations for different crop types and
              growing conditions
            </p>
          </div>

          {/* Crop Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden border-2 border-green-200 hover:border-green-400 transition-colors">
              <div className="h-48 bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                <Sprout className="h-16 w-16 text-white" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Wheat
                </h3>
                <p className="text-gray-600 mb-4">
                  Optimize wheat production with soil analysis and weather
                  predictions
                </p>
                <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition-colors">
                  View Recommendations
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden border-2 border-green-200 hover:border-green-400 transition-colors">
              <div className="h-48 bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
                <Sprout className="h-16 w-16 text-white" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Corn
                </h3>
                <p className="text-gray-600 mb-4">
                  Maximize corn yield with precision agriculture techniques
                </p>
                <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition-colors">
                  View Recommendations
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden border-2 border-green-200 hover:border-green-400 transition-colors">
              <div className="h-48 bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center">
                <Sprout className="h-16 w-16 text-white" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Rice
                </h3>
                <p className="text-gray-600 mb-4">
                  Improve rice cultivation with water management insights
                </p>
                <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition-colors">
                  View Recommendations
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden border-2 border-green-200 hover:border-green-400 transition-colors">
              <div className="h-48 bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center">
                <Sprout className="h-16 w-16 text-white" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Tomatoes
                </h3>
                <p className="text-gray-600 mb-4">
                  Enhance tomato growth with nutrient optimization
                </p>
                <Link
                  to="/recommendations/tomatoes"
                  className="block w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition-colors text-center"
                >
                  View Recommendations
                </Link>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="mt-20 bg-white rounded-lg shadow-xl p-8 border-2 border-green-200">
  <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
    <div>
      <div className="text-3xl md:text-4xl font-bold text-green-700 mb-2">
        25%
      </div>
      <div className="text-gray-700">Average Yield Increase</div>
    </div>
    <div>
      <div className="text-3xl md:text-4xl font-bold text-green-700 mb-2">
        10K+
      </div>
      <div className="text-gray-700">Farmers Helped</div>
    </div>
    
    <div>
      <div className="text-3xl md:text-4xl font-bold text-green-700 mb-2">
        95%
      </div>
      <div className="text-gray-700">Accurate Disease Detection</div>
    </div>
    <div>
      <div className="text-3xl md:text-4xl font-bold text-green-700 mb-2">
        50+
      </div>
      <div className="text-gray-700">Local Languages Supported</div>
    </div>
  </div>


          </div>
        </div>
      </section>
    </>
  )
}
