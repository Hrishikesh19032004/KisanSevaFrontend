import React from "react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Ravi Kumar",
    location: "Punjab",
    quote:
      "Using this platform increased my wheat yield by 30% while reducing fertilizer costs.",
    details:
      "Earlier I struggled with fertilizer planning, but AI recommendations helped me save money and time.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Anita Sharma",
    location: "Maharashtra",
    quote:
      "The disease detection feature saved my tomato crops. Highly recommend to every farmer.",
    details:
      "I used to lose crops due to late detection, but now I get instant alerts with possible treatments.",
    image: "https://randomuser.me/api/portraits/women/54.jpg",
  },
  {
    name: "Suresh Patel",
    location: "Gujarat",
    quote:
      "With real-time water monitoring, I was able to save 20% water and still improve yield.",
    details:
      "The irrigation advisory reduced my water bills and improved soil health in my farm.",
    image: "https://randomuser.me/api/portraits/men/76.jpg",
  },
  {
    name: "Lakshmi Devi",
    location: "Andhra Pradesh",
    quote:
      "AI crop advisory helped me choose the best variety for my region. My profits doubled.",
    details:
      "Earlier I relied only on local advice, but now I have data-backed decisions.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Mohammed Iqbal",
    location: "Uttar Pradesh",
    quote:
      "The mobile advisory service keeps me updated on weather and crop prices instantly.",
    details:
      "With timely alerts, I could avoid crop loss during unseasonal rains.",
    image: "https://randomuser.me/api/portraits/men/83.jpg",
  },
  {
    name: "Kavita Rani",
    location: "Haryana",
    quote:
      "The AI platform guided me to adopt organic methods, improving both soil and crop quality.",
    details:
      "Now I get better prices in the market because of certified organic produce.",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    name: "Arjun Singh",
    location: "Rajasthan",
    quote:
      "Water-saving techniques recommended by the app cut my irrigation costs in half.",
    details:
      "I could expand farming to new land while reducing groundwater usage.",
    image: "https://randomuser.me/api/portraits/men/29.jpg",
  },
  {
    name: "Pooja Nair",
    location: "Kerala",
    quote:
      "The crop disease detection tool saved my banana plantation last year.",
    details:
      "I received early alerts and treatments, preventing what could have been a major loss.",
    image: "https://randomuser.me/api/portraits/women/91.jpg",
  },
  {
    name: "Devendra Joshi",
    location: "Madhya Pradesh",
    quote:
      "With better fertilizer planning, I now use 25% less fertilizer but get more yield.",
    details:
      "The platform helps me balance cost efficiency with sustainable farming.",
    image: "https://randomuser.me/api/portraits/men/47.jpg",
  },
];


const MainBodyP2 = () => {
  return (
    <div className="overflow-hidden relative py-20 bg-gray-50">
        <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
        Farmers <span className="text-green-700">Success Stories</span>
      </h2>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto">
        Hear how our AI-driven solutions have transformed agriculture for farmers across regions.
      </p>
    </div>
      <motion.div
        className="flex gap-8"
        animate={{ x: ["0%", "-100%"] }}
        transition={{
          repeat: Infinity,
          duration: 40, 
          ease: "linear",
        }}
      >
        {[...testimonials, ...testimonials].map((t, idx) => (
          <motion.div
            key={idx}
            className="w-80 flex-shrink-0 bg-white rounded-2xl shadow-lg border border-green-200 p-6 cursor-pointer relative group"
            whileHover={{
              scale: 1.1,
              zIndex: 10,
            }}
          >
            <p className="text-gray-700 italic mb-4 line-clamp-3 group-hover:line-clamp-none">
              "{t.quote}"
            </p>
            <p className="hidden text-gray-600 text-sm group-hover:block mb-4">
              {t.details}
            </p>
            <div className="flex items-center gap-4">
              <img
                src={t.image}
                alt={t.name}
                className="w-12 h-12 rounded-full border-2 border-green-400 object-cover"
              />
              <div>
                <h4 className="font-bold text-gray-900">{t.name}</h4>
                <span className="text-sm text-gray-500">{t.location}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default MainBodyP2;
