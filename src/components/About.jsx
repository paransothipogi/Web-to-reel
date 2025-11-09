export default function About() {
  return (
    <section id="about" className="py-16 px-4 bg-white flex flex-col items-center">
      <h2 className="text-3xl font-black text-blue-800 mb-6">About This App</h2>
      <p className="max-w-2xl text-lg text-gray-700 text-center mb-4">
        Web2Reel lets you turn any article or web page into a beautiful, editable vertical video reel in seconds! Ideal for marketers, teachers, storytellers, or anyone wanting to supercharge content repurposing. Auto-extracts visuals, headlines, and structured summaries from any URL and builds a social-ready reel you can customize and export instantly.
      </p>
      <div className="flex flex-wrap gap-6 justify-center">
        <FeatureCard title="AI-Powered Extraction" text="Finds the best text, images, and video from any page automatically." />
        <FeatureCard title="Drag-and-Drop Editing" text="Reorder scenes, edit captions, and update music or narration in seconds." />
        <FeatureCard title="One-click Export" text="Download your MP4, ready for Instagram, YouTube Shorts, or more." />
      </div>
    </section>
  );
}

function FeatureCard({ title, text }) {
  return (
    <div className="max-w-xs bg-gradient-to-br from-purple-50 to-blue-50 shadow rounded-lg p-6">
      <div className="text-xl font-bold text-blue-700 mb-2">{title}</div>
      <div className="text-gray-600">{text}</div>
    </div>
  );
}
