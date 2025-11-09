import UrlInput from "./UrlInput";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <header className="min-h-[70vh] bg-gradient-to-br from-blue-50 to-purple-100 flex flex-col items-center justify-center px-4">
      <motion.h1 
        initial={{ opacity: 0, y: 24 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 1 }}
        className="text-5xl md:text-6xl font-black text-blue-700 mb-4 text-center"
      >
        Transform URLs into Instant Reels
      </motion.h1>
      <p className="text-lg md:text-xl mb-8 text-gray-700 text-center max-w-2xl">Paste any website link and instantly get a draft, editable vertical video ready for social media.</p>
      <UrlInput />
    </header>
  );
}
