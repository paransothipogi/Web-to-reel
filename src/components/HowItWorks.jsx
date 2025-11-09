import { motion } from "framer-motion";
export default function HowItWorks() {
  const steps = [
    {
      label: "Paste Link",
      desc: "Just paste the URL of any website, article, or blog you want to convert.",
    },
    {
      label: "Auto-Generate Draft",
      desc: "Our AI analyzes content, extracts the most important visuals and text.",
    },
    {
      label: "Edit & Personalize",
      desc: "Reorder clips, update captions, swap images, add music or voiceover.",
    },
    {
      label: "Export and Share",
      desc: "Download your reel as a vertical MP4, upload anywhere!",
    }
  ];

  return (
    <section id="howitworks" className="py-16 px-4 bg-blue-50 flex flex-col items-center">
      <h2 className="text-3xl font-black text-blue-700 mb-10">How It Works</h2>
      <div className="flex flex-wrap gap-8 justify-center">
        {steps.map((step, i) => (
          <motion.div
            key={step.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15, duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-white max-w-xs rounded-lg shadow-lg px-7 py-7 flex flex-col items-center"
          >
            <div className="text-4xl font-black text-blue-500 mb-2">0{i+1}</div>
            <div className="font-bold mb-1 text-blue-900">{step.label}</div>
            <div className="text-center text-gray-600">{step.desc}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
