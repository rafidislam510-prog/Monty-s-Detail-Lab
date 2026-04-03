import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Check, ArrowRight, Clock, Plus } from 'lucide-react';

export default function Services() {
  const transition = { duration: 0.8, ease: [0.22, 1, 0.36, 1] };

  const mainServices = [
    {
      id: 'interior',
      title: 'Interior Detail',
      time: '2 hr+',
      description: 'Deep interior reset - clean, fresh, and comfortable.',
      image: 'https://img.freepik.com/premium-photo/worker-wipes-steering-wheel-car-dry-cleaning-interior-washing-detailing-studio_199620-12955.jpg',
      features: [
        'Thorough deep vacuum of carpets, seats & crevices',
        'Full wipe down and sanitization of all interior surfaces',
        'Light stain treatment to improve appearance',
        'Crystal-clear interior windows & mirrors',
        'Trunk and cargo area fully detailed'
      ],
      options: [
        { name: 'Sedan', price: '$100.00', time: '2 hr' },
        { name: 'Truck/SUV', price: '$120.00', time: '2 hr 30 min' },
        { name: '3rd Row', price: '$140.00', time: '3 hr' }
      ]
    },
    {
      id: 'full',
      title: 'Full Detail',
      time: '4 hr+',
      description: 'Complete inside & out transformation.',
      image: 'https://detailxperts.com/wp-content/uploads/2014/01/Full-Car-Detailing.jpg',
      features: [
        'Everything included in Interior Detail',
        'Full exterior hand wash & detailed cleaning',
        'Wheels and tires professionally cleaned',
        'Tire shine for a rich finished look',
        'Protective spray wax/sealant for shine & protection'
      ],
      options: [
        { name: 'Sedan', price: '$150.00', time: '4 hr' },
        { name: 'Truck/SUV', price: '$180.00', time: '4 hr 30 min' },
        { name: '3rd Row', price: '$200.00', time: '5 hr' }
      ],
      popular: true
    },
    {
      id: 'express',
      title: 'Express Detail',
      time: '2 hr+',
      description: 'Perfect for routine maintenance & quick refresh.',
      image: 'https://cdn.prod.website-files.com/682f89a5098adf182722c1d2/6833426d4e298717708b8dee_WhatsApp%20Image%202025-05-25%20at%2012.56.45%20PM%20(1).jpeg',
      features: [
        'Professional hand wash using premium products',
        'Wheels, tires, and wheel wells cleaned & restored',
        'Interior vacuum to remove everyday dirt & debris',
        'Interior surfaces wiped and refreshed',
        'Streak-free window cleaning inside & out'
      ],
      options: [
        { name: 'Sedan', price: '$80.00', time: '2 hr' },
        { name: 'Truck/SUV', price: '$100.00', time: '2 hr 30 min' }
      ]
    }
  ];

  const addOns = [
    {
      id: 'pet-hair',
      title: 'Pet Hair Removal',
      price: '$75.00',
      time: '1 hr',
      description: 'Pet hair embeds deep into carpets and seats where a standard vacuum can’t reach. This add-on uses specialized tools to fully extract stubborn hair, restoring a clean, fresh interior and reducing allergens and odors.',
      image: 'https://cdn.prod.website-files.com/654af883f0f927f087ea0768/69aba7ddff3f70b433fdb6f4_pet-hair-removal-bergen-county.jpg'
    },
    {
      id: 'bio-hazard',
      title: 'Bio Hazard Handling',
      price: '$75.00',
      time: '1 hr',
      description: 'Biohazards like urine, vomit, blood, or feces require specialized cleaning products. This service ensures affected areas are safely disinfected, odors are eliminated at the source, and your vehicle is returned to a healthy condition.',
      image: 'https://bio-trauma.com/wp-content/uploads/2021/01/service_single1.jpg'
    },
    {
      id: 'car-seat',
      title: 'Child Car Seat Cleaning',
      price: '$25.00',
      time: '30 min',
      description: 'Child car seats trap spills, crumbs, bacteria, and odors over time. Our car seat cleaning service deeply cleans and sanitizes fabric and padding, helping protect your child’s health while extending the life of the seat.',
      image: 'https://www.storkrentals.ie/wp-content/uploads/2024/08/2.jpg'
    }
  ];

  return (
    <div className="bg-[#FAFAFA] min-h-screen">
      {/* Header */}
      <div className="pt-24 md:pt-32 pb-12 md:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transition}
          className="max-w-3xl"
        >
          <h1 className="text-sm font-bold uppercase tracking-[0.2em] text-[#0E5296] mb-4">Service Menu</h1>
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-gray-900 mb-6 md:mb-8 tracking-tight">Signature<br/>Packages.</h2>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-500 font-light leading-relaxed">
            Professional mobile detailing packages designed to restore, protect, and maintain your vehicle.
          </p>
        </motion.div>
      </div>

      {/* Main Services */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 md:pb-32">
        <div className="space-y-20 md:space-y-32">
          {mainServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={transition}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 md:gap-16 items-start`}
            >
              {/* Image */}
              <div className="w-full lg:w-5/12 relative lg:sticky lg:top-32">
                {service.popular && (
                  <div className="absolute top-6 left-6 bg-white text-gray-900 text-xs font-bold px-4 py-2 rounded-full z-10 shadow-xl tracking-wider">
                    MOST POPULAR
                  </div>
                )}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] group">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>

              {/* Content */}
              <div className="w-full lg:w-7/12 pt-4 md:pt-8">
                <div className="mb-6 md:mb-8">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">{service.title}</h2>
                  <div className="flex items-center text-gray-500 font-medium text-base md:text-lg">
                    <span>Price varies</span>
                    <span className="mx-3 text-gray-300">•</span>
                    <Clock className="w-5 h-5 mr-2" />
                    <span>{service.time}</span>
                  </div>
                </div>
                
                <p className="text-lg sm:text-xl md:text-2xl font-light text-gray-600 mb-8 md:mb-12 leading-relaxed">
                  {service.description}
                </p>

                <div className="mb-12">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6">What's Included</h3>
                  <ul className="space-y-4">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <Check className="w-6 h-6 text-[#0E5296] mr-4 flex-shrink-0" />
                        <span className="text-lg text-gray-700 font-light">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-12">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6">Pricing Options</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {service.options.map((opt, i) => (
                      <div key={i} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:border-[#0E5296]/30 transition-colors">
                        <p className="font-bold text-gray-900 mb-2 text-lg">{opt.name}</p>
                        <p className="text-[#0E5296] font-semibold text-xl mb-2">{opt.price}</p>
                        <p className="text-sm text-gray-500 flex items-center">
                          <Clock className="w-4 h-4 mr-1.5" /> {opt.time}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  to={`/contact?service=${service.id}`}
                  className="group inline-flex items-center justify-center bg-gray-900 text-white px-10 py-5 rounded-full font-semibold hover:bg-black transition-all shadow-lg hover:shadow-xl w-full sm:w-auto text-lg"
                >
                  Book {service.title}
                  <ArrowRight className="w-5 h-5 ml-3 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Add-ons Section - Dark Mode */}
      <div className="bg-[#0A0A0A] py-20 md:py-32 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#0E5296] mb-4">Enhancements</h2>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 tracking-tight">Add-on Services</h3>
            <p className="text-lg md:text-xl text-gray-400 font-light">
              Recommended based on vehicle condition for the best possible results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {addOns.map((addon, i) => (
              <motion.div
                key={addon.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...transition, delay: i * 0.1 }}
                className="group bg-white/5 rounded-3xl border border-white/10 overflow-hidden flex flex-col hover:bg-white/10 transition-colors duration-500"
              >
                <div className="h-56 overflow-hidden">
                  <img
                    src={addon.image}
                    alt={addon.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8 flex-grow flex flex-col">
                  <h3 className="text-2xl font-bold mb-4">{addon.title}</h3>
                  <div className="flex items-center text-white font-medium mb-6">
                    <span className="text-xl">{addon.price}</span>
                    <span className="mx-3 text-gray-600">•</span>
                    <Clock className="w-4 h-4 mr-2 text-gray-400" />
                    <span className="text-gray-400">{addon.time}</span>
                  </div>
                  <p className="text-gray-400 font-light leading-relaxed mb-8 flex-grow">
                    {addon.description}
                  </p>
                  <Link
                    to={`/contact?service=${addon.id}`}
                    className="w-full bg-white text-gray-900 text-center px-6 py-4 rounded-xl font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center"
                  >
                    <Plus className="w-5 h-5 mr-2" />
                    Add to Service
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
