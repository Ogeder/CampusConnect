import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Card } from "./ui/card";
import { Label } from "./ui/label";
import { Mail, MessageSquare, HelpCircle } from "lucide-react";

export function Enquiries() {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Info */}
          <div>
            <h2 className="text-4xl lg:text-5xl mb-6">
              Have Questions? <br />
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                We're Here to Help
              </span>
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Whether you need help with your account, have questions about listings, 
              or want to know more about CampusConnect, our team is ready to assist you.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl mb-2">Email Support</h3>
                  <p className="text-gray-600">Get responses within 24 hours from our support team</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl mb-2">Live Chat</h3>
                  <p className="text-gray-600">Chat with us in real-time during business hours</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <HelpCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl mb-2">Help Center</h3>
                  <p className="text-gray-600">Browse our comprehensive FAQ and guides</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <Card className="p-8 shadow-xl">
            <h3 className="text-2xl mb-6">Send us a Message</h3>
            <form className="space-y-6">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input 
                  id="name" 
                  placeholder="Enter your name" 
                  className="mt-2"
                />
              </div>
              
              <div>
                <Label htmlFor="email">Student Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="your.name@university.edu" 
                  className="mt-2"
                />
              </div>
              
              <div>
                <Label htmlFor="subject">Subject</Label>
                <Input 
                  id="subject" 
                  placeholder="What is this about?" 
                  className="mt-2"
                />
              </div>
              
              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea 
                  id="message" 
                  placeholder="Tell us more about your enquiry..." 
                  rows={5}
                  className="mt-2"
                />
              </div>
              
              <Button 
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700"
                size="lg"
              >
                Send Enquiry
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}
