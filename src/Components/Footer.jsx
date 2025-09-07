import React from "react";
import { Facebook, Twitter, Instagram, Mail } from "lucide-react";
import { Link } from "react-router-dom";  

export default function Footer() {
  return (
    <footer className="py-12 bg-gradient-to-br from-gray-900 via-green-900 to-black relative overflow-hidden text-gray-300">
      {/* Floating glowing particles */}
      <div className="absolute inset-0 opacity-30">
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-green-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${4 + Math.random() * 4}s infinite ease-in-out`,
            }}
          ></div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & About */}
          <div>
            <h3 className="text-2xl font-bold text-green-400 mb-4">
              KisanSeva
            </h3>
            <p>
              Empowering farmers with AI-driven insights for better yield, 
              sustainability, and a brighter future.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-green-400">Home</Link></li>
              <li><Link to="/about" className="hover:text-green-400">About Us</Link></li>
              <li><Link to="/services" className="hover:text-green-400">Services</Link></li>
              <li><Link to="/contact" className="hover:text-green-400">Contact</Link></li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="text-xl font-semibold mb-4">Connect With Us</h4>
            <div className="flex space-x-4">
              <Link to="#" className="hover:text-green-400"><Facebook /></Link>
              <Link to="#" className="hover:text-green-400"><Twitter /></Link>
              <Link to="#" className="hover:text-green-400"><Instagram /></Link>
              <Link to="mailto:info@smartagri.com" className="hover:text-green-400"><Mail /></Link>
            </div>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="mt-8 border-t border-green-700 pt-6 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} KisanSeva. All rights reserved.
        </div>
      </div>

      {/* Floating animation keyframes */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
      `}</style>
    </footer>
  );
}
