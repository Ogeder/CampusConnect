import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Link, useNavigate } from "react-router-dom";
import exampleImage from 'figma:asset/9309ffd7452be1d22266e7da425ffbdaa5ebebbe.png';

export function Hero() {
  const navigate = useNavigate();

  const scrollToFeatures = () => {
    const featuresSection = document.getElementById('features');
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-purple-600 to-pink-600 text-white">
      <div className="container mx-auto px-6 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 z-10">
            <div className="inline-block px-4 py-2 bg-black text-white rounded-full">
              <span>🎓 Student Marketplace</span>
            </div>
            <h1 className="text-5xl lg:text-7xl">
              Your Campus <br />
              <span className="text-black">Marketplace</span> <br />
              Made Simple
            </h1>
            <p className="text-xl text-gray-300 max-w-lg">
              CampusConnect is your one-stop platform to buy, sell, and discover student deals. 
              Connect with fellow students, find amazing deals, and promote your business on campus.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/auth?tab=signup">
                <Button 
                  size="lg" 
                  className="bg-orange-500 hover:bg-orange-700 text-white px-8 py-6 rounded-full border-2 border-orange-500"
                  onClick={() => window.scrollTo(0, 0)}
                >
                  Get Started
                </Button>
              </Link>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-orange-500 text-orange-500 hover:bg-orange-500/10 px-8 py-6 rounded-full"
                onClick={scrollToFeatures}
              >
                Learn More
              </Button>
            </div>
            <div className="flex gap-8 pt-4">
              <div>
                <div className="text-3xl">10K+</div>
                <div className="text-gray-400">Active Students</div>
              </div>
              <div>
                <div className="text-3xl">5K+</div>
                <div className="text-gray-400">Items Listed</div>
              </div>
              <div>
                <div className="text-3xl">50+</div>
                <div className="text-gray-400">Campus Events</div>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative lg:block hidden">
            <div className="relative">
              {/* Decorative circles */}
              <div className="absolute top-0 -left-10 w-24 h-24 bg-yellow-400 rounded-full opacity-80"></div>
              <div className="absolute bottom-20 -right-10 w-32 h-32 bg-green-400 rounded-full opacity-60"></div>
              <div className="absolute top-40 -left-5 w-16 h-16 bg-orange-400 rounded-full opacity-70"></div>
              
              {/* Student images in rounded shapes */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-[3rem] p-1 transform hover:scale-105 transition-transform">
                    <ImageWithFallback 
                      src="https://images.unsplash.com/photo-1758270704025-0e1a1793e1ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwc3R1ZGVudHMlMjBjYW1wdXN8ZW58MXx8fHwxNzY1Njg5NDAxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                      alt="Student" 
                      className="w-full h-64 object-cover rounded-[3rem]"
                    />
                  </div>
                  <div className="bg-gradient-to-br from-green-400 to-emerald-500 rounded-[3rem] p-1 transform hover:scale-105 transition-transform">
                    <ImageWithFallback 
                      src="https://images.unsplash.com/photo-1574476531073-13096ce0a4eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwbWFya2V0cGxhY2UlMjBpdGVtc3xlbnwxfHx8fDE3NjU3MDExMDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                      alt="Student" 
                      className="w-full h-48 object-cover rounded-[3rem]"
                    />
                  </div>
                </div>
                <div className="space-y-4 mt-12">
                  <div className="bg-gradient-to-br from-red-400 to-pink-500 rounded-[3rem] p-1 transform hover:scale-105 transition-transform">
                    <ImageWithFallback 
                      src="https://images.unsplash.com/photo-1741866583820-da9f845a6d40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwc3R1ZGVudCUyMHNlbGxpbmclMjBib29rc3xlbnwxfHx8fDE3NjU3MDExMDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                      alt="Student" 
                      className="w-full h-48 object-cover rounded-[3rem]"
                    />
                  </div>
                  <div className="bg-gradient-to-br from-cyan-400 to-blue-500 rounded-[3rem] p-1 transform hover:scale-105 transition-transform">
                    <ImageWithFallback 
                      src="https://images.unsplash.com/photo-1757143137392-0b1e1a27a7de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1wdXMlMjBldmVudCUyMGNlbGVicmF0aW9ufGVufDF8fHx8MTc2NTcwMTEwOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                      alt="Student" 
                      className="w-full h-64 object-cover rounded-[3rem]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-20 h-20 bg-pink-500 rounded-full opacity-40 blur-2xl"></div>
      <div className="absolute bottom-40 left-40 w-32 h-32 bg-blue-500 rounded-full opacity-30 blur-3xl"></div>
    </section>
  );
}
