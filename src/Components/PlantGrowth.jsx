import React from 'react'
import { TrendingUp, Sprout, BarChart3, Zap } from "lucide-react";
import { Link } from "react-router-dom";
export default function PlantGrowth() {
  return (
    <>
        <section className="py-24 bg-gradient-to-br from-gray-900 via-green-900 to-black relative overflow-hidden">
        {/* Animated Background Grid */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,197,94,0.1),transparent_50%)] animate-pulse"></div>
          {/* Moving Grid Lines */}
          <div className="absolute inset-0 opacity-20">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute h-full w-px bg-green-400"
                style={{
                  left: `${i * 5}%`,
                  animationDelay: `${i * 0.1}s`,
                  animation: "slideVertical 3s infinite ease-in-out alternate",
                }}
              ></div>
            ))}
            {[...Array(15)].map((_, i) => (
              <div
                key={i}
                className="absolute w-full h-px bg-green-400"
                style={{
                  top: `${i * 6.67}%`,
                  animationDelay: `${i * 0.1}s`,
                  animation:
                    "slideHorizontal 4s infinite ease-in-out alternate",
                }}
              ></div>
            ))}
          </div>
          {/* Floating Particles */}
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-green-400 rounded-full opacity-60"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animation: "float 6s infinite ease-in-out",
              }}
            ></div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-pulse">
              Living{" "}
              <span className="text-green-400 animate-bounce">Ecosystem</span>
            </h2>
            <p className="text-xl text-green-200 max-w-3xl mx-auto">
              Experience the future of agriculture with our AI-powered growth
              simulation
            </p>
          </div>

          {/* Main Dynamic Container */}
          <div className="relative">
            <div className="bg-gradient-to-br from-black/80 to-green-900/80 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-green-400/30 shadow-[0_0_50px_rgba(34,197,94,0.3)]">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Dynamic Plant Growth Theater */}
                <div className="relative h-96 rounded-2xl overflow-hidden bg-gradient-to-b from-sky-900 via-sky-700 to-green-900">
                  {/* Sky with Moving Clouds */}
                  <div className="absolute inset-0">
                    <div
                      className="absolute top-4 left-4 w-16 h-8 bg-white/20 rounded-full animate-pulse transform translate-x-0"
                      style={{ animation: "cloudMove 8s infinite linear" }}
                    ></div>
                    <div
                      className="absolute top-8 right-8 w-12 h-6 bg-white/15 rounded-full animate-pulse transform translate-x-0"
                      style={{
                        animation: "cloudMove 10s infinite linear reverse",
                      }}
                    ></div>
                    <div
                      className="absolute top-12 left-1/3 w-20 h-10 bg-white/10 rounded-full animate-pulse transform translate-x-0"
                      style={{ animation: "cloudMove 12s infinite linear" }}
                    ></div>
                  </div>

                  {/* Animated Sun */}
                  <div
                    className="absolute top-6 right-6 w-16 h-16 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-full animate-spin shadow-[0_0_30px_rgba(251,191,36,0.6)]"
                    style={{ animation: "sunPulse 4s infinite ease-in-out" }}
                  >
                    {[...Array(8)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-1 h-6 bg-yellow-300 rounded-full"
                        style={{
                          top: "-12px",
                          left: "50%",
                          transformOrigin: "50% 44px",
                          transform: `translateX(-50%) rotate(${i * 45}deg)`,
                        }}
                      ></div>
                    ))}
                  </div>

                  {/* Ground Layer */}
                  <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-amber-900 via-amber-800 to-green-800"></div>

                  {/* Underground Root System */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                    <div className="relative">
                      {[...Array(6)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute w-px bg-amber-600 opacity-70"
                          style={{
                            height: `${20 + i * 3}px`,
                            left: `${(i - 3) * 8}px`,
                            bottom: "0",
                            transformOrigin: "bottom",
                            animation: `rootGrow ${
                              2 + i * 0.5
                            }s infinite ease-in-out alternate`,
                          }}
                        ></div>
                      ))}
                    </div>
                  </div>

                  {/* Mega Plant Growth Animation */}
                  <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2">
                    {/* Main Stem */}
                    <div
                      className="relative w-6 bg-gradient-to-t from-green-800 to-green-500 rounded-full shadow-lg"
                      style={{
                        height: "0px",
                        animation: "stemGrow 3s ease-out forwards",
                      }}
                    >
                      {/* Leaves - Appear after stem grows */}
                      {[...Array(8)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute w-8 h-4 bg-gradient-to-br from-green-400 to-green-600 rounded-full shadow-md"
                          style={{
                            top: `${30 + i * 15}px`,
                            left: i % 2 === 0 ? "-16px" : "12px",
                            transform: `rotate(${i % 2 === 0 ? -25 : 25}deg)`,
                            opacity: "0",
                            animation: `leafAppear ${
                              3.5 + i * 0.2
                            }s ease-out forwards`,
                          }}
                        ></div>
                      ))}

                      {/* Flowers */}
                      {[...Array(4)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute w-3 h-3 bg-gradient-to-br from-pink-400 to-red-500 rounded-full shadow-lg"
                          style={{
                            top: `${40 + i * 25}px`,
                            left: i % 2 === 0 ? "-8px" : "8px",
                            opacity: "0",
                            animation: `flowerBloom ${
                              5 + i * 0.3
                            }s ease-out forwards infinite alternate`,
                          }}
                        >
                          <div
                            className="absolute inset-0 bg-yellow-300 rounded-full animate-pulse"
                            style={{ transform: "scale(0.3)" }}
                          ></div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Magical Growth Particles */}
                  <div className="absolute inset-0">
                    {[...Array(20)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-2 h-2 bg-green-400 rounded-full opacity-80"
                        style={{
                          left: `${45 + Math.sin(i) * 10}%`,
                          bottom: `${20 + i * 8}px`,
                          animation: `magicParticles ${
                            2 + Math.random() * 3
                          }s infinite ease-in-out`,
                          animationDelay: `${i * 0.2}s`,
                        }}
                      ></div>
                    ))}
                  </div>

                  {/* Weather Effects */}
                  <div className="absolute inset-0 pointer-events-none">
                    {[...Array(15)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-px h-4 bg-blue-300 opacity-60"
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: "-4px",
                          animation: `rainDrop ${
                            1 + Math.random()
                          }s infinite linear`,
                          animationDelay: `${Math.random() * 2}s`,
                        }}
                      ></div>
                    ))}
                  </div>
                </div>

                {/* Real-time Analytics Dashboard */}
                <div className="space-y-6">
                  <h3 className="text-3xl font-bold text-green-400 mb-8 animate-pulse">
                    Get Growth Data
                  </h3>

                  {/* Dynamic Progress Bars */}
                  <div className="space-y-6">
                    <div className="bg-black/50 p-6 rounded-xl border border-green-400/30">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-green-300">Growth Progress</span>
                        <span className="text-green-400 font-bold text-xl animate-pulse">
                          87%
                        </span>
                      </div>
                      <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-green-500 to-green-300 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.6)]"
                          style={{
                            width: "0%",
                            animation: "progressFill 4s ease-out forwards",
                          }}
                        ></div>
                      </div>
                    </div>

                    <div className="bg-black/50 p-6 rounded-xl border border-blue-400/30">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-blue-300">Water Level</span>
                        <span className="text-blue-400 font-bold text-xl animate-bounce">
                          92%
                        </span>
                      </div>
                      <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-blue-500 to-cyan-300 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.6)] animate-pulse"
                          style={{ width: "92%" }}
                        ></div>
                      </div>
                    </div>

                    <div className="bg-black/50 p-6 rounded-xl border border-yellow-400/30">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-yellow-300">Sunlight</span>
                        <span className="text-yellow-400 font-bold text-xl animate-pulse">
                          95%
                        </span>
                      </div>
                      <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-yellow-500 to-orange-300 rounded-full shadow-[0_0_10px_rgba(251,191,36,0.6)] animate-pulse"
                          style={{ width: "95%" }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  {/* Pulsing CTA */}
                  <div className="pt-6">
                    <button className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-4 px-8 rounded-xl font-bold text-lg transform hover:scale-105 transition-all duration-300 shadow-[0_0_30px_rgba(34,197,94,0.4)] animate-pulse">
                      Launch Growth Simulation
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Custom CSS Animations */}
        <style jsx>{`
          @keyframes cloudMove {
            0% {
              transform: translateX(-100px);
            }
            100% {
              transform: translateX(calc(100vw + 100px));
            }
          }
          @keyframes sunPulse {
            0%,
            100% {
              transform: scale(1) rotate(0deg);
              box-shadow: 0 0 30px rgba(251, 191, 36, 0.6);
            }
            50% {
              transform: scale(1.1) rotate(180deg);
              box-shadow: 0 0 50px rgba(251, 191, 36, 0.8);
            }
          }
          @keyframes stemGrow {
            0% {
              height: 0px;
            }
            100% {
              height: 120px;
            }
          }
          @keyframes leafAppear {
            0% {
              opacity: 0;
              transform: scale(0) rotate(90deg);
            }
            100% {
              opacity: 1;
              transform: scale(1) rotate(0deg);
            }
          }
          @keyframes flowerBloom {
            0% {
              opacity: 0;
              transform: scale(0);
            }
            100% {
              opacity: 1;
              transform: scale(1);
            }
          }
          @keyframes rootGrow {
            0% {
              transform: scaleY(0.5);
            }
            100% {
              transform: scaleY(1);
            }
          }
          @keyframes magicParticles {
            0% {
              transform: translateY(0px) scale(0);
              opacity: 1;
            }
            50% {
              transform: translateY(-20px) scale(1);
              opacity: 0.8;
            }
            100% {
              transform: translateY(-40px) scale(0);
              opacity: 0;
            }
          }
          @keyframes rainDrop {
            0% {
              transform: translateY(-10px);
              opacity: 1;
            }
            100% {
              transform: translateY(400px);
              opacity: 0;
            }
          }
          @keyframes progressFill {
            0% {
              width: 0%;
            }
            100% {
              width: 87%;
            }
          }
          @keyframes float {
            0%,
            100% {
              transform: translateY(0px) rotate(0deg);
            }
            50% {
              transform: translateY(-20px) rotate(180deg);
            }
          }
          @keyframes slideVertical {
            0% {
              opacity: 0.2;
              transform: translateY(-10px);
            }
            100% {
              opacity: 0.6;
              transform: translateY(10px);
            }
          }
          @keyframes slideHorizontal {
            0% {
              opacity: 0.2;
              transform: translateX(-10px);
            }
            100% {
              opacity: 0.6;
              transform: translateX(10px);
            }
          }
        `}</style>
      </section>
    </>
  )
}
