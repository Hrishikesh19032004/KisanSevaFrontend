import React from 'react';
import { Link } from 'react-router-dom';
import { Home, RefreshCw, AlertTriangle, Sprout } from 'lucide-react';

const ErrorPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-black relative overflow-hidden flex items-center justify-center ">
      <div className="mt-[10%] mb-[5%]">

        {/* Animated Background */}
      <div className="absolute inset-0 " >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,197,94,0.1),transparent_50%)] animate-pulse "></div>
        {/* Floating Particles */}
        {[...Array(30)].map((_, i) => (
          <div key={i} className="absolute w-1 h-1 bg-green-400 rounded-full opacity-60"
               style={{
                 left: `${Math.random() * 100}%`,
                 top: `${Math.random() * 100}%`,
                 animationDelay: `${Math.random() * 3}s`,
                 animation: 'float 6s infinite ease-in-out'
               }}></div>
        ))}
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 404 Animation */}
        <div className="mb-12">
          <div className="text-8xl md:text-9xl font-bold text-green-400 mb-4 animate-pulse">
            4
            <span className="relative inline-block mx-4">
              <span className="text-green-500">0</span>
              {/* Wilted Plant in the "0" */}
              <div className="absolute inset-0 flex items-center justify-center">
                <Sprout className="w-16 h-16 text-amber-600 transform rotate-45 animate-bounce opacity-60" />
              </div>
            </span>
            4
          </div>
        </div>

        {/* Sad Plant Animation */}
        <div className="mb-12 flex justify-center">
          <div className="relative">
            {/* Pot */}
            <div className="w-32 h-20 bg-gradient-to-b from-amber-700 to-amber-900 rounded-b-full mx-auto mb-4"></div>
            
            {/* Wilted Plant */}
            <div className="absolute top-2 left-1/2 transform -translate-x-1/2">
              <div className="w-4 h-16 bg-gradient-to-t from-green-800 to-green-600 rounded-full relative transform rotate-12 animate-pulse">
                {/* Droopy Leaves */}
                <div className="absolute top-4 -left-3 w-6 h-3 bg-yellow-600 rounded-full transform -rotate-45 animate-bounce"></div>
                <div className="absolute top-8 -right-2 w-5 h-3 bg-yellow-700 rounded-full transform rotate-45 animate-bounce delay-300"></div>
                <div className="absolute top-12 -left-2 w-4 h-2 bg-amber-600 rounded-full transform -rotate-30 animate-bounce delay-600"></div>
              </div>
              
              {/* Falling Leaves */}
              {[...Array(5)].map((_, i) => (
                <div key={i} className="absolute w-2 h-2 bg-yellow-600 rounded-full opacity-70"
                     style={{
                       left: `${10 + i * 8}px`,
                       top: `${50 + i * 5}px`,
                       animation: `leafFall ${3 + i * 0.5}s infinite ease-in`,
                       animationDelay: `${i * 0.3}s`
                     }}></div>
              ))}
            </div>
          </div>
        </div>

        {/* Error Message */}
        <div className="mb-12">
          <div className="flex items-center justify-center mb-6">
            <AlertTriangle className="w-8 h-8 text-yellow-500 mr-3 animate-pulse" />
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Oops! Crop Not Found
            </h1>
          </div>
          <p className="text-xl text-green-200 mb-4">
            It seems like this plant has withered away or never existed in our garden.
          </p>
          <p className="text-lg text-green-300">
            Don't worry, our agricultural experts are working to restore the ecosystem!
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link 
            to="/"
            className="group flex items-center bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transform hover:scale-105 transition-all duration-300 shadow-[0_0_30px_rgba(34,197,94,0.4)] hover:shadow-[0_0_40px_rgba(34,197,94,0.6)]"
          >
            <Home className="w-5 h-5 mr-2 group-hover:animate-bounce" />
            Return to Farm
          </Link>
          
          <button 
            onClick={() => window.location.reload()}
            className="group flex items-center border-2 border-green-400 text-green-400 hover:bg-green-400 hover:text-gray-900 px-8 py-4 rounded-xl font-semibold text-lg transform hover:scale-105 transition-all duration-300"
          >
            <RefreshCw className="w-5 h-5 mr-2 group-hover:animate-spin" />
            Try Again
          </button>
        </div>

        {/* Helpful Links */}
<div className="mt-16 pt-8 border-t border-green-800">
  <p className="text-green-300 mb-4">Maybe you were looking for:</p>
  <div className="flex flex-wrap justify-center gap-4">
    <Link
      to="/recommendations"
      className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
    >
      Crop Recommendations
    </Link>
    <Link
      to="/analytics"
      className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
    >
      Farm Analytics
    </Link>
    <Link
      to="/contact"
      className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
    >
      Contact Support
    </Link>
  </div>
</div>

      </div>

      {/* Custom CSS */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes leafFall {
          0% { transform: translateY(0px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100px) rotate(360deg); opacity: 0; }
        }
      `}</style>
      </div>
    </div>
  );
};

export default ErrorPage;