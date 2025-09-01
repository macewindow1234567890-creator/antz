import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Megaphone, Target, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <section className="bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-6 py-20 text-center">
          <h1 className="text-5xl font-bold mb-6">Antz Brands</h1>
          <p className="text-lg text-gray-600 mb-8">
            We help companies grow by creating powerful ad campaigns that connect brands with people.
          </p>
          <Button size="lg" className="rounded-2xl px-8 py-6">Work With Us</Button>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">About Antz Brands</h2>
        <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto">
          At Antz Brands, our mission is simple: create ads that inspire action. We partner with forward-thinking companies to craft engaging campaigns that reach the right audience at the right time.
        </p>
      </section>

      {/* Services Section */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div whileHover={{ scale: 1.05 }}>
              <Card className="rounded-2xl shadow-md">
                <CardContent className="p-6 text-center">
                  <Megaphone className="mx-auto h-12 w-12 mb-4 text-indigo-600" />
                  <h3 className="font-semibold text-xl mb-2">Ad Campaigns</h3>
                  <p className="text-gray-600">High-impact ad strategies tailored for your brand’s goals.</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }}>
              <Card className="rounded-2xl shadow-md">
                <CardContent className="p-6 text-center">
                  <Target className="mx-auto h-12 w-12 mb-4 text-indigo-600" />
                  <h3 className="font-semibold text-xl mb-2">Brand Promotion</h3>
                  <p className="text-gray-600">We put your brand in front of the right audience with creative precision.</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }}>
              <Card className="rounded-2xl shadow-md">
                <CardContent className="p-6 text-center">
                  <Users className="mx-auto h-12 w-12 mb-4 text-indigo-600" />
                  <h3 className="font-semibold text-xl mb-2">Collaborations</h3>
                  <p className="text-gray-600">We connect with influencers and creators to amplify your message.</p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold mb-6">Let’s Work Together</h2>
        <p className="text-lg text-gray-600 mb-8">Ready to promote your brand with ads that make an impact? Get in touch with us today.</p>
        <Button size="lg" className="rounded-2xl px-8 py-6">Contact Us</Button>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between">
          <p>&copy; {new Date().getFullYear()} Antz Brands. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
