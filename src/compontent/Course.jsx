import React, { use, useState } from "react";
import { motion } from "framer-motion";
import { data } from "../compontent/data";
import { python } from "../compontent/Card2";
import { useNavigate } from "react-router-dom";

function Course() {
 
  const [hoveredCard, setHoveredCard] = useState(null);

  const renderCards = (cards) => (
    <div className="flex flex-wrap justify-center gap-6 p-6">
      {cards.map((count, index) => (
        <motion.div
      
          key={count.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
          onMouseEnter={() => setHoveredCard(count.id)}
          onMouseLeave={() => setHoveredCard(null)}
          className={`group relative flex w-96 transform transition-transform duration-300 cursor-pointer rounded-xl shadow-xl overflow-hidden 
            bg-gradient-to-br from-gray-800 via-gray-900 to-black
            ${hoveredCard === count.id ? "scale-105 z-10 shadow-2xl" : hoveredCard ? "opacity-70 blur-sm" : ""}`}
        >
          {/* Image */}
          <div className="w-28 h-28 flex-shrink-0 overflow-hidden rounded-l-xl m-4 border-2 border-yellow-500">
            <img
              src={count.logo}
              alt={count.name}
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
            />
          </div>

          {/* Content */}
          <div className="p-4 flex flex-col justify-between flex-1">
            <div>
              <h2   onClick={()=>{
          window.open(count.videoLink, "_blank");
        }} className="text-xl font-bold mb-2 text-white group-hover:text-yellow-400 transition-colors duration-300">
                {count.name}
              </h2>
              <p className="text-gray-300 text-sm">{count.description}</p>
            </div>

            <div className="flex justify-between text-sm mt-4">
              <a
                href={count.videoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-blue-400 hover:text-yellow-300 transition-colors duration-300"
              >
                Video
              </a>
              <a
                href={count.sourceLink}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-blue-400 hover:text-yellow-300 transition-colors duration-300"
              >
                Source
              </a>
            </div>
          </div>

          {hoveredCard === count.id && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.2 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-yellow-400 rounded-xl blur-xl pointer-events-none"
            />
          )}
        </motion.div>
      ))}
    </div>
  );

  return (
    <div className="bg-black min-h-screen text-white">
      {/* Header */}
      <div className="flex flex-col justify-center items-center py-10">
        <p className="text-gray-400">HOME / COURSE</p>
        <h1 className="text-4xl text-amber-50 font-bold text-center">
          Master software development
          <br />
          <span className="ml-0 sm:ml-6">with our structured courses</span>
        </h1>
        <p className="text-gray-400 mt-5 text-center">designed to make you job-ready.</p>
      </div>

      <hr className="border-t border-gray-600 w-full" />

      {/* React Section */}
      <section className="bg-gray-900 bg-opacity-20 mt-10 py-6">
        <div className="text-gray-400 font-bold ml-6 text-2xl mb-4">REACT.JS</div>
        {renderCards(data)}
      </section>

      <hr className="border-t border-gray-600 w-full" />

      {/* Python Section */}
      <section className="bg-gray-900 bg-opacity-20 mt-10 py-6">
        <div className="text-gray-400 font-bold ml-6 text-2xl mb-4">PYTHON</div>
        {renderCards(python)}
      </section>

      <br />
    </div>
  );
}

export default Course;
