import React from 'react';
import { Users, Target, Award, Zap, Globe, Heart, Leaf, TrendingUp } from 'lucide-react';
import ExpertsSection from '../Components/ExpertsSection';

const About = () => {
  const teamMembers = [
    { name: "Dr. Sarah Chen", role: "Agricultural AI Specialist", avatar: "SC" },
    { name: "Mark Rodriguez", role: "Crop Data Scientist", avatar: "MR" },
    { name: "Emily Watson", role: "Sustainable Farming Expert", avatar: "EW" },
    { name: "James Kumar", role: "IoT Systems Engineer", avatar: "JK" }
  ];

  const stats = [
    { icon: Users, value: "10K+", label: "Farmers Helped", color: "green" },
    { icon: Globe, value: "95%", label: "Accurate Disease Detection", color: "blue" },
    { icon: TrendingUp, value: "25%", label: "Avg Yield Increase", color: "yellow" },
    { icon: Award, value: "15+", label: "Industry Awards", color: "purple" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-black">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,197,94,0.1),transparent_50%)] "></div>
        {[...Array(40)].map((_, i) => (
          <div key={i} className="absolute w-1 h-1 bg-green-400 rounded-full opacity-40"
               style={{
                 left: `${Math.random() * 100}%`,
                 top: `${Math.random() * 100}%`,
                 animationDelay: `${Math.random() * 3}s`,
                 animation: 'float 8s infinite ease-in-out'
               }}></div>
        ))}
      </div>

      <div className="relative z-10 pt-24 pb-16">
        {/* Hero Section */}
        <section className="text-center mb-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 ">
                About <span className="text-green-400">Us</span>
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-green-200 leading-relaxed">
              We're revolutionizing agriculture with AI-powered insights, helping farmers worldwide 
              maximize their crop yields while promoting sustainable farming practices.
            </p>
          </div>
        </section>

        {/* Stats Section */}
        <section className="mb-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                const colorClasses = {
                  green: 'from-green-600 to-green-700 shadow-[0_0_30px_rgba(34,197,94,0.4)]',
                  blue: 'from-blue-600 to-blue-700 shadow-[0_0_30px_rgba(59,130,246,0.4)]',
                  yellow: 'from-yellow-600 to-orange-600 shadow-[0_0_30px_rgba(251,191,36,0.4)]',
                  purple: 'from-purple-600 to-purple-700 shadow-[0_0_30px_rgba(147,51,234,0.4)]'
                };
                
                return (
                  <div key={index} className={`bg-gradient-to-br ${colorClasses[stat.color]} rounded-2xl p-8 text-center transform hover:scale-105 transition-all duration-300 border border-white/10`}>
                    <Icon className="w-12 h-12 text-white mx-auto mb-4 " />
                    <div className="text-4xl font-bold text-white mb-2 ">{stat.value}</div>
                    <div className="text-white/80 font-medium">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="mb-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Mission */}
              <div className="bg-gray-800 border border-green-800 rounded-lg p-6 text-center">
                <div className="text-center mb-8">
                  <Target className="w-16 h-16 text-green-400 mx-auto mb-4 " />
                  <h2 className="text-3xl font-bold text-white mb-4">Our Mission</h2>
                </div>
                <p className="text-green-200 text-lg leading-relaxed">
                  To empower farmers with cutting-edge AI technology and data-driven insights, 
                  enabling them to make smarter decisions, increase productivity, and contribute 
                  to global food security while preserving our planet's precious resources.
                </p>
                
                
              </div>

              {/* Vision */}
              <div className="bg-gray-800 border border-green-800 rounded-lg p-6 text-center">
                <div className="text-center mb-8">
                  <Heart className="w-16 h-16 text-blue-400 mx-auto mb-4 " />
                  <h2 className="text-3xl font-bold text-white mb-4">Our Vision</h2>
                </div>
                <p className="text-blue-200 text-lg leading-relaxed">
                  A world where every farmer, from smallholder to large-scale operations, 
                  has access to intelligent agricultural solutions that promote sustainable 
                  practices, maximize yields, and ensure food security for future generations.
                </p>
                
            
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <ExpertsSection/>


        {/* Values Section */}
        <section className="px-4 sm:px-6 lg:px-8 mt-[5%]">

          <div className="max-w-7xl mx-auto">
            <div className="relative rounded-3xl p-12 border border-green-400/30 shadow-[0_0_50px_rgba(34,197,94,0.3)] bg-gray-900">
  {/* Grid Background */}
  <div className="absolute inset-0 bg-[linear-gradient(to_right,#16a34a_1px,transparent_1px),linear-gradient(to_bottom,#16a34a_1px,transparent_1px)] bg-[size:40px_40px] opacity-20 rounded-3xl pointer-events-none"></div>

  <div className="relative z-10">
    <div className="text-center mb-12">
      <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
        Our <span className="text-green-400">Values</span>
      </h2>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="text-center group">
        <div className="w-16 h-16 bg-green-700 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
          <Leaf className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-4">Sustainability</h3>
        <p className="text-green-300">Protecting our environment for future generations</p>
      </div>

      <div className="text-center group">
        <div className="w-16 h-16 bg-green-700 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
          <Zap className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-4">Innovation</h3>
        <p className="text-green-300">Pioneering the future of smart agriculture</p>
      </div>

      <div className="text-center group">
        <div className="w-16 h-16 bg-green-700 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
          <Heart className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-4">Community</h3>
        <p className="text-green-300">Supporting farmers worldwide with care</p>
      </div>
    </div>
  </div>
</div>

          </div>
        </section>
      </div>

      {/* Custom CSS */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(180deg); }
        }
        @keyframes leafSway {
          0% { transform: rotate(-10deg); }
          100% { transform: rotate(10deg); }
        }
      `}</style>
    </div>
  );
};

export default About;