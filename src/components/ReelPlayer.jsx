import React from "react";
import { motion } from "framer-motion";

export default function ReelPlayer({ slides }) {
  return (
    <div className="relative w-[250px] h-[450px] mx-auto bg-black rounded-3xl overflow-hidden shadow-lg border-4 border-white">
      {slides.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-full text-white">No Reel Yet</div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 w-full h-full">
          {slides[0].type === "image" ? (
            <img src={slides[0].src} alt="" className="object-cover w-full h-full" />
          ) : (
            <div className="flex items-center justify-center h-full text-xl px-6 text-white">
              {slides[0].caption}
            </div>
          )}
        </motion.div>
      )}
      {/* Add slide indicator, simulate vertical video output */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 mb-3 flex gap-2">
        {slides.map((_, idx) => (
          <span key={idx} className="w-3 h-3 bg-white bg-opacity-50 rounded-full" />
        ))}
      </div>
    </div>
  );
}
