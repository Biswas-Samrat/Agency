import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// Gallery images
import galleryImg1 from './asssets/gallary/imgi_3_22.png';
import galleryImg2 from './asssets/gallary/imgi_4_23.png';
import galleryImg3 from './asssets/gallary/imgi_5_24.png';
import galleryImg4 from './asssets/gallary/imgi_6_18.png';
import galleryImg5 from './asssets/gallary/imgi_7_21.png';
import galleryImg6 from './asssets/gallary/imgi_8_17.png';
import galleryImg7 from './asssets/gallary/imgi_9_20.png';
import galleryImg8 from './asssets/gallary/imgi_10_19.png';

const DemoGallery = () => {
    const images = [
        { src: galleryImg1, title: "Fresh Feast", span: "col-span-2 row-span-2" },
        { src: galleryImg2, title: "Seafood Delight", span: "col-span-1 row-span-1" },
        { src: galleryImg3, title: "Couple Dining", span: "col-span-1 row-span-1" },
        { src: galleryImg4, title: "BBQ Special", span: "col-span-1 row-span-2" },
        { src: galleryImg5, title: "Brunch Time", span: "col-span-1 row-span-1" },
        { src: galleryImg6, title: "Coffee & Pastry", span: "col-span-1 row-span-1" },
        { src: galleryImg7, title: "Fresh Juice", span: "col-span-1 row-span-1" },
        { src: galleryImg8, title: "Grill Master", span: "col-span-2 row-span-1" },
    ];

    return (
        <div className="bg-[#FFF8F0] min-h-screen font-sans">
            {/* Hero Section */}
            <div className="relative h-[200px] md:h-[250px] bg-[#1a1a2e] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a2e] to-[#2d2d44]"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-5xl font-bold mb-2"
                    >
                        Our Gallery
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-sm opacity-80"
                    >
                        <Link to="/demo/8" className="hover:text-[#F5A623]">Home</Link> / Gallery
                    </motion.p>
                </div>
            </div>

            {/* Gallery Section */}
            <section className="py-16 md:py-24 px-4 md:px-8 lg:px-16">
                <div className="max-w-7xl mx-auto">
                    {/* Section Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <span className="text-[#F5A623] font-handwriting text-xl md:text-2xl italic mb-4 block">
                            Photo Gallery
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1a1a2e]">
                            Explore Our Kitchen
                        </h2>
                    </motion.div>

                    {/* Masonry Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[250px]">
                        {images.map((img, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                className={`${img.span} overflow-hidden rounded-xl group cursor-pointer relative`}
                            >
                                <img
                                    src={img.src}
                                    alt={img.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                {/* Hover Overlay */}
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <div className="text-center text-white">
                                        <h3 className="text-lg md:text-xl font-bold">{img.title}</h3>
                                        <p className="text-sm opacity-80 mt-1">View Image</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default DemoGallery;
