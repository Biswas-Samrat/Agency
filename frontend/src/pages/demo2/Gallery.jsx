import { restaurantData } from '../../data/restaurantData';
import { motion } from 'framer-motion';

// Import local assets
import img1 from './assets/Gallery/imgi_120_h5-img2-768x768 - Copy (2).png';
import img2 from './assets/Gallery/imgi_159_h5-blog-img2-806x1024 - Copy (2).png';
import img3 from './assets/Gallery/imgi_128_h5-img1-600x600 - Copy (2).png';
import img4 from './assets/Gallery/imgi_157_h5-blog-img1-600x446 - Copy (2).png';
import img5 from './assets/Gallery/imgi_147_h5-blog-img4-600x762 - Copy (2).png';
import img6 from './assets/Gallery/imgi_165_h5-gallery-img5-210x300 - Copy (2).png';
import img7 from './assets/Gallery/imgi_172_h5-gallery-img1-210x300 - Copy.png';
import img8 from './assets/Gallery/imgi_24_h5-blog-img1 - Copy - Copy (2).png';
import img9 from './assets/Gallery/imgi_167_h5-gallery-img3-209x300 - Copy (2).png';

const DemoGallery = () => {
    const demo = restaurantData[2];

    const galleryImages = [
        { src: img1, className: "md:col-span-2 md:row-span-2" }, // Large Square
        { src: img2, className: "md:col-span-1 md:row-span-2" }, // Tall Portrait
        { src: img3, className: "md:col-span-1 md:row-span-1" },
        { src: img4, className: "md:col-span-1 md:row-span-1" },
        { src: img8, className: "md:col-span-2 md:row-span-1" }, // Wide Landscape
        { src: img5, className: "md:col-span-1 md:row-span-2" },
        { src: img6, className: "md:col-span-1 md:row-span-1" },
        { src: img7, className: "md:col-span-1 md:row-span-1" },
        { src: img9, className: "md:col-span-1 md:row-span-1" },
    ];

    return (
        <div className="bg-[#0d1b2a] min-h-screen py-24 px-4 font-luxury text-white">
            <div className="max-w-[1400px] mx-auto">
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-4"
                    >
                        <span className="text-amber-500 uppercase tracking-[0.3em] text-sm">Visual Journey</span>
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-7xl font-bold mb-6 text-white tracking-wide"
                    >
                        Our <span className="text-amber-500 font-handwriting" style={{ fontFamily: 'cursive' }}>Gallery</span>
                    </motion.h1>
                    <p className="text-slate-400 tracking-[0.2em] uppercase text-sm">Experience the Art of Dining</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[300px]">
                    {galleryImages.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                            whileHover={{ scale: 1.02, zIndex: 10 }}
                            className={`relative group overflow-hidden border border-white/5 cursor-pointer ${item.className}`}
                        >
                            <img
                                src={item.src}
                                alt={`Gallery Image ${idx + 1}`}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <div className="border border-white/50 p-4">
                                    <span className="text-white text-2xl font-light tracking-widest uppercase">View</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DemoGallery;
