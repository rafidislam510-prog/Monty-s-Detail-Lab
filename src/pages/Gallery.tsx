import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Gallery() {
  const transition = { duration: 0.8, ease: [0.22, 1, 0.36, 1] };

  const galleryItems = [
    {
      id: 1,
      type: 'exterior',
      image: 'https://instagram.fdac3-1.fna.fbcdn.net/v/t51.82787-15/638893331_17857760550664255_370783834032706689_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=108&ig_cache_key=Mzg0MTg3MTY4OTk5MTE3Nzk5NTE3ODU3NzYwNTQ3NjY0MjU1.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwODB4MTkyMC5zZHIuQzMifQ%3D%3D&_nc_ohc=UN0BB9nlz0UQ7kNvwEVb-Fc&_nc_oc=Adr6J8B5mKmTXPgDq2lT-VBoqSB8SXVSltatFx_mhUn67ZF-RNiIP-6ykoE4nc0pcYY&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=P0GQHS6FPVHSExnNWbUUJw&_nc_ss=7a32e&oh=00_Af1kLWvu1campZEkFeMjoAeUuGzGRHjPOmFP8kbHBFsFyw&oe=69D5C80A',
      title: 'Paint Correction & Ceramic Coating',
      span: 'col-span-1 md:col-span-2 row-span-2'
    },
    {
      id: 2,
      type: 'interior',
      image: 'https://instagram.fdac3-2.fna.fbcdn.net/v/t51.82787-15/640550350_17857334361664255_1777308436290411809_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=101&ig_cache_key=Mzg0MDQxNTYzOTY3MzYzMTg1ODE3ODU3MzM0MzU1NjY0MjU1.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjU3NngxMDI0LnNkci5DMyJ9&_nc_ohc=WjPzeKt-hyEQ7kNvwEmAlTW&_nc_oc=Adpn5M0f_dqEXi6PjuBIkHWIo7DBDEbLaR-gAEbQdq1inXZ-oPEg_xib5HIalz-Cad8&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-2.fna&_nc_gid=P0GQHS6FPVHSExnNWbUUJw&_nc_ss=7a32e&oh=00_Af20ZHwWPSg9ud0IHMa4to5dmYrRAZxj33MJbOrM2bg4lg&oe=69D5AE8E',
      title: 'Deep Interior Cleaning',
      span: 'col-span-1'
    },
    {
      id: 3,
      type: 'exterior',
      image: 'https://instagram.fdac3-2.fna.fbcdn.net/v/t51.71878-15/632643085_1564209534691743_7636844684398597758_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=103&ig_cache_key=MzgzNzE0NTkyMjQ2ODE3NDQ0OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjY0MHgxMTM2LnNkci5DMyJ9&_nc_ohc=mdJNeGHZVBUQ7kNvwGWQnJY&_nc_oc=Ado7xUduOAAMRXE6PsEcwpWjsSPzgAIdlW8SQqluLCLDVvTigNqx3_d8kQZUaQMsDPM&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-2.fna&_nc_gid=P0GQHS6FPVHSExnNWbUUJw&_nc_ss=7a32e&oh=00_Af3OBVsryy6d0tT88htt7bsxYTgZ6GR7WrovpNILUI52vw&oe=69D5C9C3',
      title: 'Foam Wash & Sealant',
      span: 'col-span-1'
    },
    {
      id: 4,
      type: 'exterior',
      image: 'https://instagram.fdac3-1.fna.fbcdn.net/v/t51.82787-15/640434845_17856616239664255_7234868751528022067_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=111&ig_cache_key=MzgzNzU5NjUwODM4NTAyNDI1OA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwODB4MTQ0MC5zZHIuQzMifQ%3D%3D&_nc_ohc=tixMwY_9i00Q7kNvwGBwBeG&_nc_oc=Adp522O_nSve84WA6BKI1aO0MRbFYHg4Nzh1GfGacR3X5QxE2m0Zk-rEvcvjawAtxrg&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=P0GQHS6FPVHSExnNWbUUJw&_nc_ss=7a32e&oh=00_Af03ofJ2YkaGQbqBfagJnsmwrcLvOUPouMEWd2UOH7beJw&oe=69D5A592',
      title: 'Premium Exterior Detail',
      span: 'col-span-1 md:col-span-3'
    }
  ];

  const [filter, setFilter] = useState('all');

  const filteredItems = filter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.type === filter);

  return (
    <div className="bg-[#FAFAFA] min-h-screen">
      {/* Header */}
      <div className="pt-24 md:pt-32 pb-12 md:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transition}
        >
          <h1 className="text-sm font-bold uppercase tracking-[0.2em] text-[#0E5296] mb-4">Portfolio</h1>
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-gray-900 mb-6 md:mb-8 tracking-tight">Our Work.</h2>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-500 font-light max-w-2xl mx-auto">
            Real results from our mobile detailing services in Murfreesboro.
          </p>
        </motion.div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 md:mb-16">
        <div className="flex flex-wrap justify-center gap-2 md:gap-4">
          {['all', 'exterior', 'interior'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-2 md:px-8 md:py-3 rounded-full font-semibold text-xs md:text-sm tracking-wide uppercase transition-all duration-300 ${
                filter === f 
                  ? 'bg-gray-900 text-white shadow-lg' 
                  : 'bg-white text-gray-500 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {f === 'all' ? 'All Work' : f}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 md:pb-32">
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                key={item.id}
                className={`group relative rounded-3xl overflow-hidden bg-gray-100 ${item.span}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <h3 className="text-white font-bold text-2xl translate-y-4 group-hover:translate-y-0 transition-transform duration-500 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-gray-300 text-sm uppercase tracking-widest mt-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                    {item.type} Detail
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={transition}
          className="mt-20 md:mt-32 text-center bg-white rounded-3xl md:rounded-[3rem] p-8 sm:p-12 md:p-24 shadow-[0_8px_40px_rgb(0,0,0,0.03)] border border-gray-100"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6 tracking-tight">Want these results for your vehicle?</h2>
          <p className="text-lg md:text-xl text-gray-500 mb-8 md:mb-10 max-w-2xl mx-auto font-light">
            Book an appointment today and let us bring our detail lab to your driveway.
          </p>
          <a
            href="/contact"
            className="inline-block w-full sm:w-auto bg-[#0E5296] text-white px-8 md:px-10 py-4 md:py-5 rounded-full font-bold text-base md:text-lg hover:bg-[#0c4682] transition-all hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Book Your Detail
          </a>
        </motion.div>
      </div>
    </div>
  );
}
