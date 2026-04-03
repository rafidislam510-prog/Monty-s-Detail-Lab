import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function Testimonials() {
  const transition = { duration: 0.8, ease: [0.22, 1, 0.36, 1] };

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Jenkins',
      role: 'Local Resident',
      content: 'Monty\'s Detail Lab completely transformed my SUV. With two kids and a dog, the interior was a disaster. They made it look and smell brand new again. The convenience of them coming to my house was unbeatable.',
      rating: 5,
      date: 'October 2023'
    },
    {
      id: 2,
      name: 'David Chen',
      role: 'Business Professional',
      content: 'I booked the Premium Detail package before selling my car. The attention to detail was incredible. They managed to get out scratches I thought were permanent. Highly recommend their services.',
      rating: 5,
      date: 'August 2023'
    },
    {
      id: 3,
      name: 'Amanda Martinez',
      role: 'Daily Commuter',
      content: 'Very professional and punctual. I appreciated that it was appointment-based so I knew exactly when they would arrive. The ceramic sealant they applied makes washing my car so much easier now.',
      rating: 5,
      date: 'November 2023'
    },
    {
      id: 4,
      name: 'Michael Thompson',
      role: 'Car Enthusiast',
      content: 'As someone who is very particular about their vehicle\'s paint, I was hesitant to try a new detailer. Monty\'s exceeded my expectations. They used proper wash techniques and the finish is flawless.',
      rating: 5,
      date: 'January 2024'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="bg-[#0A0A0A] min-h-screen py-24 md:py-32 text-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[#0E5296]/20 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={transition}
            className="text-sm font-bold uppercase tracking-[0.2em] text-[#0E5296] mb-4"
          >
            Client Stories
          </motion.h1>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...transition, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-6 md:mb-8 tracking-tight"
          >
            Don't just take our word for it.
          </motion.h2>
        </div>

        {/* Carousel */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...transition, delay: 0.2 }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="absolute top-1/2 -left-2 sm:-left-6 md:-left-12 transform -translate-y-1/2 z-20">
            <button
              onClick={prevTestimonial}
              className="w-10 h-10 md:w-14 md:h-14 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all focus:outline-none hover:scale-110"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
            </button>
          </div>

          <div className="absolute top-1/2 -right-2 sm:-right-6 md:-right-12 transform -translate-y-1/2 z-20">
            <button
              onClick={nextTestimonial}
              className="w-10 h-10 md:w-14 md:h-14 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all focus:outline-none hover:scale-110"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
            </button>
          </div>

          <div className="bg-white/5 backdrop-blur-2xl rounded-3xl md:rounded-[3rem] border border-white/10 overflow-hidden relative min-h-[400px] md:min-h-[500px] flex items-center justify-center p-8 sm:p-10 md:p-20 shadow-2xl">
            <Quote className="absolute top-8 left-8 md:top-12 md:left-12 w-20 h-20 md:w-32 md:h-32 text-white/5 -z-0" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 text-center w-full px-4 sm:px-8"
              >
                <div className="flex justify-center mb-6 md:mb-10">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 md:w-6 md:h-6 text-[#0E5296] fill-current mx-1" />
                  ))}
                </div>
                
                <p className="text-xl sm:text-2xl md:text-4xl font-light text-white mb-8 md:mb-12 leading-relaxed tracking-tight">
                  "{testimonials[currentIndex].content}"
                </p>
                
                <div className="inline-block text-left">
                  <h3 className="text-xl font-bold text-white mb-1">{testimonials[currentIndex].name}</h3>
                  <p className="text-[#0E5296] font-medium tracking-wide uppercase text-sm mb-2">{testimonials[currentIndex].role}</p>
                  <p className="text-sm text-gray-500">{testimonials[currentIndex].date}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots */}
          <div className="flex justify-center mt-12 space-x-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all duration-500 ${
                  index === currentIndex ? 'w-12 bg-[#0E5296]' : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={transition}
          className="mt-20 md:mt-32 text-center"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 md:mb-8 tracking-tight">Experience the Difference</h2>
          <a
            href="/contact"
            className="inline-block w-full sm:w-auto bg-white text-gray-900 px-8 md:px-10 py-4 md:py-5 rounded-full font-bold text-base md:text-lg hover:bg-gray-200 transition-all hover:scale-105 shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]"
          >
            Book Your Appointment
          </a>
        </motion.div>
      </div>
    </div>
  );
}
