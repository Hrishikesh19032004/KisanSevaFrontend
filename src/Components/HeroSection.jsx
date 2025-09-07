import React from 'react'
import { TrendingUp, Sprout, BarChart3, Zap } from "lucide-react";
import { Link } from "react-router-dom";
export default function HeroSection() {
  return (
    <>
        <section className="bg-gradient-to-br from-gray-900 via-green-900 to-gray-800 text-white py-20 pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Smart Agriculture
              <span className="block text-green-400">Solutions</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-3xl mx-auto">
              Get data-driven recommendations to maximize your crop yield and
              optimize farming practices
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors">
                Get Recommendations
              </button>
              <button className="border-2 border-green-400 text-green-400 hover:bg-green-400 hover:text-gray-900 px-8 py-3 rounded-lg text-lg font-semibold transition-colors">
                Learn More
              </button>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="bg-gray-800 border border-green-800 rounded-lg p-6 text-center">
              <TrendingUp className="h-12 w-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Yield Optimization</h3>
              <p className="text-gray-300">
                Increase your crop yield with AI-powered insights
              </p>
            </div>
            <div className="bg-gray-800 border border-green-800 rounded-lg p-6 text-center">
              <BarChart3 className="h-12 w-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Data Analytics</h3>
              <p className="text-gray-300">
                Advanced analytics for better decision making
              </p>
            </div>
            <div className="bg-gray-800 border border-green-800 rounded-lg p-6 text-center">
              <Zap className="h-12 w-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">
                Real-time Monitoring
              </h3>
              <p className="text-gray-300">
                Monitor your crops in real-time with smart sensors
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
