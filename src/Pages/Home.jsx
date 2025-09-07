import React from "react";
import { TrendingUp, Sprout, BarChart3, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import MainBodyP2 from "../Components/MainBodyP2";
import PlantGrowth from "../Components/PlantGrowth";
import HeroSection from "../Components/HeroSection";
import CropsSection from "../Components/CropsSection";
import EndSection from "../Components/EndSection";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section - Dark Green Theme */}
      <HeroSection/>

      {/* Dynamic Plant Growth Ecosystem - Eye-Catching Section */}
      <PlantGrowth/>

      {/* Crops Section - Green Theme with Images */}
      <CropsSection/>

      <MainBodyP2/>

      <EndSection/>
    </div>
  );
};

export default Home;
