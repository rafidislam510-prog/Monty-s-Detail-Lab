import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle2, Calendar, MapPin, Star, ArrowRight, ShieldCheck, Phone, Check } from 'lucide-react';

export default function Home() {
  const transition = { duration: 0.8, ease: [0.22, 1, 0.36, 1] };

  return (
    <div className="bg-[#FAFAFA]">
      {/* Hero Section - Ultra Premium */}
      <section className="relative min-h-screen flex items-center bg-[#0A0A0A] text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.8 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://images.squarespace-cdn.com/content/v1/63751c2e61815c389de03e4d/af9b211b-626e-4147-905d-64b485938837/C0159.00_15_19_16.Still002.jpg"
            alt="Car detailing"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/90 via-[#0A0A0A]/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transition, delay: 0.1 }}
              className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-300 text-sm font-medium mb-8 backdrop-blur-md"
            >
              <MapPin className="w-4 h-4 mr-2 text-[#0E5296]" />
              Serving Murfreesboro, TN
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transition, delay: 0.2 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter mb-6 md:mb-8 leading-[1.05]"
            >
              Your Car,<br />
              <span className="text-white">Our Passion.</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transition, delay: 0.3 }}
              className="text-lg sm:text-xl md:text-2xl text-gray-400 mb-10 md:mb-12 max-w-2xl leading-relaxed font-light"
            >
              Monty Detail Co. provides high-quality mobile auto detailing with a focus on precision, protection, and convenience.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transition, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 sm:gap-6"
            >
              <Link
                to="/contact"
                className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-[#0E5296] rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(14,82,150,0.5)] w-full sm:w-auto"
              >
                <span className="relative z-10 flex items-center">
                  Book an Appointment
                  <ArrowRight className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
              <Link
                to="/services"
                className="group inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all backdrop-blur-sm w-full sm:w-auto"
              >
                View Services
              </Link>
            </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* About Me Section - Editorial Style */}
      <section className="py-20 md:py-32 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={transition}
              className="lg:col-span-5 relative"
            >
              <div className="aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden relative z-10">
                <img
                  src="https://i.imgur.com/tPcpWZ0.jpg"
                  alt="Peyton Monty"
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-[#0E5296]/5 rounded-full blur-3xl -z-10"></div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={transition}
              className="lg:col-span-7 lg:pl-12"
            >
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#0E5296] mb-4">The Founder</h2>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6 md:mb-8 tracking-tight">Meet Peyton Monty</h3>
              
              <div className="space-y-6 text-lg md:text-xl text-gray-600 font-light leading-relaxed">
                <p>
                  Hi, I’m Peyton, a 23-year-old college student at MTSU majoring in finance. Detailing has always been a passion of mine—growing up, I spent countless hours helping my parents wash and care for their cars.
                </p>
                <p>
                  What started as a hobby has grown into a business built on attention to detail, hard work, and a genuine love for making vehicles look their best. I take pride in providing professional, reliable, and personalized detailing services to every client, treating each car as if it were my own.
                </p>
              </div>
              
              <div className="mt-12">
                <Link
                  to="/about"
                  className="inline-flex items-center text-gray-900 font-semibold hover:text-[#0E5296] transition-colors text-lg group border-b-2 border-transparent hover:border-[#0E5296] pb-1"
                >
                  Read the full story <ArrowRight className="w-5 h-5 ml-2 transform group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Services - Bento/Card Style */}
      <section className="py-20 md:py-32 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6 md:gap-8">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#0E5296] mb-4">Service Menu</h2>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">Signature Packages</h3>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-gray-200 hover:border-gray-900 hover:bg-gray-900 hover:text-white transition-all font-medium w-full md:w-auto"
            >
              View All Services
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Interior Detail */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={transition}
              className="group bg-white rounded-3xl p-6 sm:p-8 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 hover:shadow-[0_8px_40px_rgb(0,0,0,0.08)] transition-all duration-500 flex flex-col"
            >
              <div className="mb-6 md:mb-8 overflow-hidden rounded-2xl aspect-[16/9]">
                <img
                  src="https://img.freepik.com/premium-photo/worker-wipes-steering-wheel-car-dry-cleaning-interior-washing-detailing-studio_199620-12955.jpg"
                  alt="Interior Detailing"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">Interior Detail</h4>
                <div className="text-right">
                  <p className="text-lg font-semibold text-[#0E5296]">From $100</p>
                  <p className="text-sm text-gray-500">2 hrs+</p>
                </div>
              </div>
              
              <p className="text-lg md:text-xl text-gray-600 font-light mb-6 md:mb-8">Deep interior reset - clean, fresh, and comfortable.</p>
              
              <ul className="space-y-4 mb-10 flex-grow">
                {[
                  'Thorough deep vacuum of carpets, seats & crevices',
                  'Full wipe down and sanitization of all interior surfaces',
                  'Light stain treatment to improve appearance',
                  'Crystal-clear interior windows & mirrors'
                ].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <Check className="w-5 h-5 text-[#0E5296] mr-4 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
              
              <Link
                to="/services"
                className="w-full py-4 text-center rounded-xl bg-gray-50 text-gray-900 font-semibold hover:bg-gray-100 transition-colors"
              >
                View Options
              </Link>
            </motion.div>

            {/* Full Detail */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ ...transition, delay: 0.1 }}
              className="group bg-[#0A0A0A] rounded-3xl p-6 sm:p-8 md:p-12 shadow-2xl border border-gray-800 hover:border-gray-700 transition-all duration-500 flex flex-col relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#0E5296]/20 rounded-full blur-[80px] -z-10 pointer-events-none"></div>
              
              <div className="mb-6 md:mb-8 overflow-hidden rounded-2xl aspect-[16/9] relative">
                <div className="absolute top-4 left-4 bg-white text-gray-900 text-xs font-bold px-4 py-1.5 rounded-full z-10 tracking-wider">
                  MOST POPULAR
                </div>
                <img
                  src="https://detailxperts.com/wp-content/uploads/2014/01/Full-Car-Detailing.jpg"
                  alt="Full Detailing"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-90"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Full Detail</h4>
                <div className="text-right">
                  <p className="text-lg font-semibold text-white">From $150</p>
                  <p className="text-sm text-gray-400">4 hrs+</p>
                </div>
              </div>
              
              <p className="text-lg md:text-xl text-gray-400 font-light mb-6 md:mb-8">Complete inside & out transformation.</p>
              
              <ul className="space-y-4 mb-10 flex-grow">
                {[
                  'Everything included in Interior Detail',
                  'Full exterior hand wash & detailed cleaning',
                  'Wheels and tires professionally cleaned',
                  'Protective spray wax/sealant for shine & protection'
                ].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <Check className="w-5 h-5 text-[#0E5296] mr-4 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
              
              <Link
                to="/services"
                className="w-full py-4 text-center rounded-xl bg-[#0E5296] text-white font-semibold hover:bg-[#0c4682] transition-colors"
              >
                View Options
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Work Section */}
      <section className="py-20 md:py-32 bg-[#0A0A0A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6 md:gap-8">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#0E5296] mb-4">Portfolio</h2>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">Our Work.</h3>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-white/20 hover:border-white hover:bg-white hover:text-gray-900 transition-all font-medium w-full md:w-auto"
            >
              View Full Gallery
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.82787-15/638893331_17857760550664255_370783834032706689_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=108&ig_cache_key=Mzg0MTg3MTY4OTk5MTE3Nzk5NTE3ODU3NzYwNTQ3NjY0MjU1.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwODB4MTkyMC5zZHIuQzMifQ%3D%3D&_nc_ohc=UN0BB9nlz0UQ7kNvwEVb-Fc&_nc_oc=Adr6J8B5mKmTXPgDq2lT-VBoqSB8SXVSltatFx_mhUn67ZF-RNiIP-6ykoE4nc0pcYY&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=P0GQHS6FPVHSExnNWbUUJw&_nc_ss=7a32e&oh=00_Af1kLWvu1campZEkFeMjoAeUuGzGRHjPOmFP8kbHBFsFyw&oe=69D5C80A",
              "https://instagram.fdac3-2.fna.fbcdn.net/v/t51.82787-15/640550350_17857334361664255_1777308436290411809_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=101&ig_cache_key=Mzg0MDQxNTYzOTY3MzYzMTg1ODE3ODU3MzM0MzU1NjY0MjU1.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjU3NngxMDI0LnNkci5DMyJ9&_nc_ohc=WjPzeKt-hyEQ7kNvwEmAlTW&_nc_oc=Adpn5M0f_dqEXi6PjuBIkHWIo7DBDEbLaR-gAEbQdq1inXZ-oPEg_xib5HIalz-Cad8&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-2.fna&_nc_gid=P0GQHS6FPVHSExnNWbUUJw&_nc_ss=7a32e&oh=00_Af20ZHwWPSg9ud0IHMa4to5dmYrRAZxj33MJbOrM2bg4lg&oe=69D5AE8E",
              "https://instagram.fdac3-2.fna.fbcdn.net/v/t51.71878-15/632643085_1564209534691743_7636844684398597758_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=103&ig_cache_key=MzgzNzE0NTkyMjQ2ODE3NDQ0OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjY0MHgxMTM2LnNkci5DMyJ9&_nc_ohc=mdJNeGHZVBUQ7kNvwGWQnJY&_nc_oc=Ado7xUduOAAMRXE6PsEcwpWjsSPzgAIdlW8SQqluLCLDVvTigNqx3_d8kQZUaQMsDPM&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-2.fna&_nc_gid=P0GQHS6FPVHSExnNWbUUJw&_nc_ss=7a32e&oh=00_Af3OBVsryy6d0tT88htt7bsxYTgZ6GR7WrovpNILUI52vw&oe=69D5C9C3",
              "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.82787-15/640434845_17856616239664255_7234868751528022067_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=111&ig_cache_key=MzgzNzU5NjUwODM4NTAyNDI1OA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwODB4MTQ0MC5zZHIuQzMifQ%3D%3D&_nc_ohc=tixMwY_9i00Q7kNvwGBwBeG&_nc_oc=Adp522O_nSve84WA6BKI1aO0MRbFYHg4Nzh1GfGacR3X5QxE2m0Zk-rEvcvjawAtxrg&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=P0GQHS6FPVHSExnNWbUUJw&_nc_ss=7a32e&oh=00_Af03ofJ2YkaGQbqBfagJnsmwrcLvOUPouMEWd2UOH7beJw&oe=69D5A592"
            ].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...transition, delay: i * 0.1 }}
                className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-gray-800"
              >
                <img
                  src={img}
                  alt={`Detailing work ${i + 1}`}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us - Minimalist */}
      <section className="py-20 md:py-32 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#0E5296] mb-4">The Monty Difference</h2>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">Precision. Protection. Convenience.</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: MapPin,
                title: "Mobile Convenience",
                desc: "We bring the detail lab to your home or office in Murfreesboro. Save time while we work."
              },
              {
                icon: CheckCircle2,
                title: "Unmatched Precision",
                desc: "No rushed jobs. We take the time necessary to ensure every crevice is clean and protected."
              },
              {
                icon: Calendar,
                title: "Flexible Scheduling",
                desc: "Appointment-based service ensures you get our undivided attention exactly when you need it."
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...transition, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto bg-gray-50 rounded-2xl flex items-center justify-center mb-6 border border-gray-100">
                  <feature.icon className="w-8 h-8 text-[#0E5296]" />
                </div>
                <h4 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h4>
                <p className="text-gray-600 font-light leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - High Impact */}
      <section className="relative py-20 md:py-32 bg-[#0A0A0A] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://primary.jwwb.nl/pexels/20/20051461.jpeg?enable-io=true&enable=upscale&crop=1.3333%3A1&width=800"
            alt="Detailing background"
            className="w-full h-full object-cover opacity-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 md:mb-8 tracking-tight">Ready to refresh your ride?</h2>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-400 mb-10 md:mb-12 font-light">
            Book your mobile detailing appointment today and experience the difference of true care.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
            <Link
              to="/contact"
              className="px-8 sm:px-10 py-4 sm:py-5 rounded-full font-bold text-lg bg-white text-gray-900 hover:bg-gray-100 transition-all hover:scale-105 w-full sm:w-auto"
            >
              Schedule Appointment
            </Link>
            <a
              href="tel:4237740722"
              className="px-8 sm:px-10 py-4 sm:py-5 rounded-full font-bold text-lg bg-transparent border border-white/20 text-white hover:bg-white/10 transition-all flex items-center justify-center backdrop-blur-sm w-full sm:w-auto"
            >
              <Phone className="w-5 h-5 mr-3" />
              (423) 774-0722
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
