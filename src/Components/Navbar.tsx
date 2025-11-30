import { Button } from "./ui/button";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#0F0F1A]/70 backdrop-blur-2xl ">
      <div className=" mx-auto px-6 py-5 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <h1 className="text-3xl font-black tracking-tighter">
            <span className="bg-gradient-to-r from-[#A78BFA] to-[#6A5ACD] bg-clip-text text-transparent">
              Nex
            </span>
            <span className="text-white">AI</span>
          </h1>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center justify-center gap-10">
          <a
          
            href="#"
            className="text-[#E2E8F0]/70 text-lg font-medium hover:text-[#A78BFA] transition-all duration-300 hover:translate-y-[-2px]"
          >
            Features
          </a>
          <a
            href="#"
            className="text-[#E2E8F0]/70 text-lg font-medium hover:text-[#A78BFA] transition-all duration-300 hover:translate-y-[-2px]"
          >
            Pricing
          </a>
          <a
            href="#"
            className="text-[#E2E8F0]/70 text-lg font-medium hover:text-[#A78BFA] transition-all duration-300 hover:translate-y-[-2px]"
          >
            Docs
          </a>
          
      
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-4">
          <Button variant="outline" size="default" className="border-white/20 hover:bg-white/10">
            Sign In
          </Button>
          <Button size="default" className="bg-gradient-to-r from-[#6A5ACD] to-[#A78BFA] hover:shadow-2xl hover:shadow-purple-500/40 hover:scale-105 transition-all duration-300 font-semibold">
            Get Started Free
          </Button>
        </div>
      </div>
    </nav>
  );
}