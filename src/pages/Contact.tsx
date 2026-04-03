import { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send, ArrowRight } from 'lucide-react';

export default function Contact() {
  const location = useLocation();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const serviceParam = searchParams.get('service');
    if (serviceParam) {
      setFormData(prev => ({ ...prev, service: serviceParam }));
    }
  }, [location]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', phone: '', service: '', date: '', time: '', message: '' });
    }, 5000);
  };

  const transition = { duration: 0.8, ease: [0.22, 1, 0.36, 1] };

  return (
    <div className="bg-[#FAFAFA] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 lg:gap-24">
          
          {/* Left Column - Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={transition}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <h1 className="text-sm font-bold uppercase tracking-[0.2em] text-[#0E5296] mb-4">Get in Touch</h1>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 md:mb-8 tracking-tight">Book Your<br/>Detail.</h2>
              <p className="text-lg md:text-xl text-gray-500 font-light leading-relaxed mb-12 md:mb-16">
                Ready for a refresh? Fill out the form or give us a call to schedule your mobile service in Murfreesboro.
              </p>

              <div className="space-y-10">
                <a href="tel:4237740722" className="flex items-start group">
                  <div className="w-14 h-14 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center flex-shrink-0 group-hover:border-[#0E5296] transition-colors">
                    <Phone className="w-6 h-6 text-gray-900 group-hover:text-[#0E5296] transition-colors" />
                  </div>
                  <div className="ml-6">
                    <p className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-1">Phone</p>
                    <p className="text-2xl text-gray-900 font-medium">(423) 774-0722</p>
                  </div>
                </a>
                
                <a href="mailto:montysdetaillab@gmail.com" className="flex items-start group">
                  <div className="w-14 h-14 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center flex-shrink-0 group-hover:border-[#0E5296] transition-colors">
                    <Mail className="w-6 h-6 text-gray-900 group-hover:text-[#0E5296] transition-colors" />
                  </div>
                  <div className="ml-6">
                    <p className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-1">Email</p>
                    <p className="text-xl text-gray-900 font-medium break-all">montysdetaillab@gmail.com</p>
                  </div>
                </a>

                <div className="flex items-start">
                  <div className="w-14 h-14 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-gray-900" />
                  </div>
                  <div className="ml-6">
                    <p className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-1">Service Area</p>
                    <p className="text-xl text-gray-900 font-medium">Murfreesboro, TN<br />& Surrounding Areas</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-20 bg-[#0A0A0A] rounded-3xl p-10 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#0E5296]/20 rounded-full blur-3xl -z-10"></div>
              <h3 className="text-lg font-bold mb-8 flex items-center tracking-wide">
                <Clock className="w-5 h-5 mr-3 text-[#0E5296]" />
                Business Hours
              </h3>
              <div className="space-y-6">
                <div className="flex flex-col border-b border-white/10 pb-6">
                  <span className="text-gray-400 text-sm uppercase tracking-widest mb-2">Monday – Friday</span>
                  <span className="text-xl font-medium">1:00 PM – 6:00 PM</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-gray-400 text-sm uppercase tracking-widest mb-2">Saturday – Sunday</span>
                  <span className="text-xl font-medium">9:00 AM – 6:00 PM</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Booking Form */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...transition, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="bg-white rounded-3xl md:rounded-[2.5rem] shadow-[0_8px_40px_rgb(0,0,0,0.04)] border border-gray-100 p-6 sm:p-8 md:p-14 h-full">
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-20"
                >
                  <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-8">
                    <Send className="w-10 h-10 text-green-500" />
                  </div>
                  <h3 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">Request Sent!</h3>
                  <p className="text-xl text-gray-500 font-light max-w-md leading-relaxed">
                    Thank you for choosing Monty's Detail Lab. We've received your request and will contact you shortly to confirm.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label htmlFor="name" className="block text-sm font-bold uppercase tracking-widest text-gray-500">Full Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b-2 border-gray-200 py-3 text-lg focus:border-[#0E5296] outline-none transition-colors placeholder:text-gray-300"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="phone" className="block text-sm font-bold uppercase tracking-widest text-gray-500">Phone Number</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b-2 border-gray-200 py-3 text-lg focus:border-[#0E5296] outline-none transition-colors placeholder:text-gray-300"
                        placeholder="(423) 774-0722"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="service" className="block text-sm font-bold uppercase tracking-widest text-gray-500">Select Service</label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b-2 border-gray-200 py-3 text-lg focus:border-[#0E5296] outline-none transition-colors appearance-none cursor-pointer"
                    >
                      <option value="" disabled>Select a package or add-on...</option>
                      <optgroup label="Main Services">
                        <option value="interior">Interior Detail (From $100)</option>
                        <option value="full">Full Detail (From $150)</option>
                        <option value="express">Express Detail (From $80)</option>
                      </optgroup>
                      <optgroup label="Add-ons">
                        <option value="pet-hair">Pet Hair Removal ($75)</option>
                        <option value="bio-hazard">Bio Hazard Handling ($75)</option>
                        <option value="car-seat">Child Car Seat Cleaning ($25)</option>
                      </optgroup>
                      <option value="other">Other / Custom Quote</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label htmlFor="date" className="block text-sm font-bold uppercase tracking-widest text-gray-500">Preferred Date</label>
                      <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b-2 border-gray-200 py-3 text-lg focus:border-[#0E5296] outline-none transition-colors cursor-pointer"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="time" className="block text-sm font-bold uppercase tracking-widest text-gray-500">Preferred Time</label>
                      <select
                        id="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b-2 border-gray-200 py-3 text-lg focus:border-[#0E5296] outline-none transition-colors appearance-none cursor-pointer"
                      >
                        <option value="">Any time</option>
                        <option value="morning">Morning (9AM - 12PM)</option>
                        <option value="afternoon">Afternoon (1PM - 4PM)</option>
                        <option value="late">Late Afternoon (4PM - 6PM)</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="block text-sm font-bold uppercase tracking-widest text-gray-500">Vehicle Details & Notes</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b-2 border-gray-200 py-3 text-lg focus:border-[#0E5296] outline-none transition-colors resize-none placeholder:text-gray-300"
                      placeholder="E.g., 2020 Ford F-150. Need heavy pet hair removal."
                    ></textarea>
                  </div>

                  <div className="pt-6">
                    <button
                      type="submit"
                      className="w-full group relative inline-flex items-center justify-center px-8 py-5 text-lg font-semibold text-white bg-gray-900 rounded-full overflow-hidden transition-all hover:bg-black hover:shadow-xl"
                    >
                      <span className="relative z-10 flex items-center">
                        Submit Request
                        <ArrowRight className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" />
                      </span>
                    </button>
                    <p className="text-sm text-gray-400 text-center mt-6 font-light">
                      By submitting, you request an appointment. We will contact you to confirm the exact date, time, and final quote.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
