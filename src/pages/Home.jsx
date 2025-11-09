import Hero from "../components/Hero";
import About from "../components/About";
import HowItWorks from "../components/HowItWorks";

export default function Home() {
  return (
    <div>
      <Hero />
      <About />
      <HowItWorks />
      <footer className="text-center text-gray-500 my-8">© {new Date().getFullYear()} Web2Reel. All rights reserved.</footer>
    </div>
  );
}
