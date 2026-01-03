import { ShoppingCart, Gavel, Tag, Calendar, MessageSquare, Shield } from "lucide-react";
import { Card } from "./ui/card";

const features = [
  {
    icon: ShoppingCart,
    title: "Marketplace",
    description: "Buy and sell secondhand items with fellow students. From textbooks to furniture, find everything you need.",
    color: "bg-blue-500",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    icon: Gavel,
    title: "Auction",
    description: "Bid on unique items and get the best deals. Participate in exciting auctions hosted by students.",
    color: "bg-purple-500",
    gradient: "from-purple-500 to-pink-500"
  },
  {
    icon: Tag,
    title: "Deals & Promotions",
    description: "Discover exclusive student discounts, business promotions, and special offers tailored for campus life.",
    color: "bg-orange-500",
    gradient: "from-orange-500 to-red-500"
  },
  {
    icon: Calendar,
    title: "Campus Events",
    description: "Stay updated on campus events, proms, and student gatherings. Never miss what's happening on campus.",
    color: "bg-green-500",
    gradient: "from-green-500 to-emerald-500"
  },
  {
    icon: MessageSquare,
    title: "Chat System",
    description: "Connect directly with buyers and sellers. Negotiate prices and arrange meetups seamlessly.",
    color: "bg-pink-500",
    gradient: "from-pink-500 to-rose-500"
  },
  {
    icon: Shield,
    title: "Verified Students",
    description: "All users are verified with student emails. Buy and sell with confidence in a trusted community.",
    color: "bg-indigo-500",
    gradient: "from-indigo-500 to-purple-500"
  }
];

export function Features() {
  return (
    <section id="marketplace" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl mb-4">
            Everything You Need <br />
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              In One Platform
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            CampusConnect brings together marketplace, auctions, deals, and events in one seamless experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index} 
                className="p-8 hover:shadow-2xl transition-all duration-300 border-2 hover:border-purple-200 group"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
