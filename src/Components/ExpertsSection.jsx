import React from "react";
import { Leaf, Zap, TrendingUp } from "lucide-react";

const teamMembers = [
  { 
    name: "Dr. Meera Sharma", 
    role: "Soil Scientist", 
    image: "https://randomuser.me/api/portraits/women/91.jpg" 
  },
  { 
    name: "Rajesh Kumar", 
    role: "Agri-Tech Specialist", 
    image: "https://randomuser.me/api/portraits/men/75.jpg" 
  },
  { 
    name: "Ananya Patel", 
    role: "Crop Advisor", 
    image: "https://randomuser.me/api/portraits/women/68.jpg" 
  },
  { 
    name: "Vikram Singh", 
    role: "Sustainability Expert", 
    image: "https://randomuser.me/api/portraits/men/32.jpg" 
  },
];

export default function ExpertsSection() {
  return (
    <section className="py-20 bg-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Meet Our <span className="text-green-700">Experts</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Our team combines decades of agricultural expertise with
            cutting-edge technology
          </p>
        </div>

        {/* Experts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg overflow-hidden border-2 border-green-200 hover:border-green-400 transition-colors"
            >
              {/* Avatar Image */}
              <div className="h-40 bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full border-4 border-white shadow-lg object-cover"
                />
              </div>
              
              {/* Content */}
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <p className="text-gray-600 mb-4">{member.role}</p>
                
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
