import { UserPlus, Upload, MessageCircle, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Create Your Account",
    description: "Sign up with your student email and get verified instantly. Set up your profile with your campus details.",
    color: "from-blue-500 to-cyan-500",
    number: "01"
  },
  {
    icon: Upload,
    title: "List Your Items",
    description: "Upload photos and videos of items you want to sell. Set your price or create an auction.",
    color: "from-purple-500 to-pink-500",
    number: "02"
  },
  {
    icon: MessageCircle,
    title: "Connect & Chat",
    description: "Chat with interested buyers or sellers. Negotiate prices and arrange safe campus meetups.",
    color: "from-orange-500 to-red-500",
    number: "03"
  },
  {
    icon: CheckCircle,
    title: "Complete the Deal",
    description: "Meet up on campus, complete the transaction, and leave feedback for other students.",
    color: "from-green-500 to-emerald-500",
    number: "04"
  }
];

export function HowItWorks() {
  return (
    <section id="auction" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl mb-4">How It Works</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get started in minutes and join thousands of students buying and selling on campus
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connection lines for desktop */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-1 bg-gradient-to-r from-blue-200 via-purple-200 via-orange-200 to-green-200 z-0"></div>
          
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative z-10">
                <div className="bg-white border-2 border-gray-100 rounded-3xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  {/* Number badge */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white">{step.number}</span>
                  </div>
                  
                  {/* Icon */}
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 mx-auto`}>
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  
                  <h3 className="text-xl mb-3 text-center">{step.title}</h3>
                  <p className="text-gray-600 text-center leading-relaxed">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
