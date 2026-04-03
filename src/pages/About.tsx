import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { MapPin, Calendar, Shield, Award, ArrowRight } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <div className="relative pt-24 md:pt-32 pb-12 md:pb-20 bg-[#0A0A0A] text-white">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1605810730811-4da87f11c08e?auto=format&fit=crop&q=80&w=2000"
            alt="Detailing"
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6"
          >
            About Me
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto"
          >
            A mobile detailing service focused on quality, consistency, and care.
          </motion.p>
        </div>
      </div>

      {/* Content */}
      <div className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center mb-16 md:mb-20">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4 md:space-y-6"
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Hi, I’m Peyton Monty</h2>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                I'm a 23-year-old college student at MTSU majoring in finance. Detailing has always been a passion of mine—growing up, I spent countless hours helping my parents wash and care for their cars.
              </p>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                What started as a hobby has grown into a business built on attention to detail, hard work, and a genuine love for making vehicles look their best. I take pride in providing professional, reliable, and personalized detailing services to every client, treating each car as if it were my own.
              </p>
              <div className="pt-4 md:pt-6">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center w-full sm:w-auto bg-[#0E5296] text-white px-8 py-3.5 rounded-md font-semibold hover:bg-[#0c4682] transition-colors shadow-md"
                >
                  Schedule Your Detail
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative mt-8 lg:mt-0"
            >
              <div className="absolute inset-0 bg-[#0E5296] rounded-2xl transform translate-x-4 translate-y-4 opacity-10"></div>
              <img
                src="https://i.imgur.com/tPcpWZ0.jpg"
                alt="Peyton Monty"
                className="relative rounded-2xl shadow-xl w-full object-cover h-[400px] md:h-[500px] object-top"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>

          {/* Values */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-100 text-center">
              <div className="w-14 h-14 bg-[#0E5296]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-7 h-7 text-[#0E5296]" />
              </div>
              <h3 className="font-bold text-gray-900 mb-3 text-lg">Local Service</h3>
              <p className="text-gray-600">Proudly serving Murfreesboro and surrounding communities.</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-100 text-center">
              <div className="w-14 h-14 bg-[#0E5296]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Calendar className="w-7 h-7 text-[#0E5296]" />
              </div>
              <h3 className="font-bold text-gray-900 mb-3 text-lg">By Appointment</h3>
              <p className="text-gray-600">Dedicated time slots for uncompromised quality.</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-100 text-center">
              <div className="w-14 h-14 bg-[#0E5296]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-7 h-7 text-[#0E5296]" />
              </div>
              <h3 className="font-bold text-gray-900 mb-3 text-lg">Fully Insured</h3>
              <p className="text-gray-600">Peace of mind while we work on your vehicle.</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-100 text-center">
              <div className="w-14 h-14 bg-[#0E5296]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-7 h-7 text-[#0E5296]" />
              </div>
              <h3 className="font-bold text-gray-900 mb-3 text-lg">Premium Care</h3>
              <p className="text-gray-600">Using only high-quality products and proven techniques.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
