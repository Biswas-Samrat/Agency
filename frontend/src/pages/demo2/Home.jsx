import { restaurantData } from '../../data/restaurantData';
import { motion } from 'framer-motion';
import { ArrowRight, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

// Import Assets
import img1 from './assets/hero_img/img (1).png';
import img2 from './assets/hero_img/img (2).png';
import img3 from './assets/hero_img/img (3).png';

// Goals & History Images
import goalsLargeImg from './assets/goals_and_History/Large_image.png';
import goalsSmallImg from './assets/goals_and_History/Small_image.png';

// Finest Food Images
import fineImg1 from './assets/finest_food/img.png';
import fineImg2 from './assets/finest_food/img2.png';
import fineImg3 from './assets/finest_food/img3.png';

// Video
import demoVideo from './assets/Video.mp4';

const DemoHome = () => {
    const demo = restaurantData[2];

    const [activeImg, setActiveImg] = useState(0);
    const images = [img1, img2, img3];

    return (
        <div>
            {/* Hero */}
            <section className="relative min-h-screen flex items-center bg-[#0d1b2a] overflow-hidden pt-20">
                {/* Background decorative elements if needed */}

                <div className="max-w-[1400px] mx-auto w-full px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

                    {/* Left Content */}
                    <div className="lg:col-span-4 text-white z-10">
                        {/* Logo/Brand placeholder if not in navbar - styled as text for now based on image layout */}
                        {/* The image shows 'Fidalgo' top left, which is likely the navbar. We are doing the Hero content 'OUR BEST SPECIALTIES' */}

                        <motion.h1
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-5xl md:text-6xl lg:text-7xl font-light tracking-widest uppercase mb-12 leading-tight"
                        >
                            Always Fresh <br />
                            <span className="font-bold">And Ready</span>
                        </motion.h1>

                        <motion.button
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="border border-white/30 text-white px-10 py-4 uppercase tracking-[0.2em] text-sm hover:bg-white hover:text-[#0d1b2a] transition-all duration-300"
                        >
                            View More
                        </motion.button>
                    </div>

                    {/* Center Large Image */}
                    <div className="lg:col-span-5 flex justify-center z-10 relative">
                        <motion.div
                            key={activeImg}
                            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px] lg:w-[500px] lg:h-[500px] rounded-full border-4 border-white/5 shadow-2xl overflow-hidden"
                        >
                            <img
                                src={images[activeImg]}
                                alt="Specialty Dish"
                                className="w-full h-full object-cover"
                            />
                        </motion.div>
                    </div>

                    {/* Right Side Thumbnails */}
                    <div className="lg:col-span-3 flex lg:flex-col gap-6 justify-center items-center z-10 mt-8 lg:mt-0">
                        {images.map((img, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveImg(index)}
                                className={`relative w-24 h-24 rounded-full border-2 overflow-hidden transition-all duration-300 ${activeImg === index ? 'border-amber-400 scale-110' : 'border-white/20 opacity-60 hover:opacity-100'}`}
                            >
                                <img src={img} alt={`Dish ${index + 1}`} className="w-full h-full object-cover" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Social Icons (Bottom Right decorative) */}
                <div className="absolute bottom-10 right-10 text-white text-xs tracking-[0.3em] font-light hidden lg:flex gap-8">
                    <span>FB</span>
                    <span className="text-amber-500">◊</span>
                    <span>IN</span>
                    <span className="text-amber-500">◊</span>
                    <span>PIN</span>
                </div>

            </section>

            {/* Goals & History Section */}
            <section className="bg-[#0d1b2a] py-24 px-8 relative overflow-hidden">
                <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

                    {/* Left Side - Large Arched Image */}
                    <div className="relative">
                        <div className="rounded-tl-[150px] overflow-hidden shadow-2xl h-[600px] w-full relative z-10">
                            <img
                                src={goalsLargeImg}
                                alt="Restaurant Interior"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        {/* Decorative element behind if needed */}
                    </div>

                    {/* Right Side - Content */}
                    <div className="relative pt-12">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-white mb-16 max-w-lg"
                        >
                            <h2 className="text-3xl tracking-[0.2em] font-light uppercase mb-8">
                                Our Goals <span className="text-amber-500">&</span> History
                            </h2>
                            <p className="text-gray-400 text-sm leading-7 mb-8 font-sans font-light">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                            </p>
                            <button className="border border-amber-500 text-white text-[10px] px-8 py-3 uppercase tracking-[0.2em] hover:bg-amber-500 hover:text-[#0d1b2a] transition-all duration-300">
                                Read More
                            </button>
                        </motion.div>

                        {/* Bottom Small Image & Opening Hours offset layout */}
                        <div className="flex flex-col md:flex-row gap-8 items-end relative">
                            {/* Small Image */}
                            <div className="w-64 h-64 overflow-hidden relative shadow-xl border-4 border-[#0d1b2a]">
                                <img
                                    src={goalsSmallImg}
                                    alt="Plated Dish"
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Opening Hours Text */}
                            <div className="text-white pb-4">
                                <h3 className="text-xs font-bold uppercase tracking-widest mb-4 text-amber-500">Opening Hours</h3>
                                <div className="text-[10px] tracking-wider space-y-2 text-gray-400 font-sans">
                                    <p><span className="w-20 inline-block text-white">Mon - Thu:</span> 10 am - 01 am</p>
                                    <p><span className="w-20 inline-block text-white">Fri - Sun:</span> 10 am - 02 am</p>
                                </div>
                            </div>
                        </div>


                    </div>
                </div>
            </section>

            {/* Finest Food Section */}
            <section className="bg-[#102133] py-24 px-4 overflow-hidden">
                <div className="max-w-[1400px] mx-auto">
                    <div className="mb-16">
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-white text-3xl md:text-5xl tracking-[0.15em] font-light uppercase leading-tight"
                        >
                            Only The Finest Food & <br />
                            Great Service
                        </motion.h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Image 1 */}
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="h-[500px] overflow-hidden group"
                        >
                            <img src={fineImg1} alt="Fine Dining 1" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        </motion.div>

                        {/* Image 2 (Center with Content) */}
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="h-[500px] flex flex-col"
                        >
                            <div className="h-[400px] overflow-hidden group mb-6 relative">
                                <img src={fineImg2} alt="Fine Dining 2" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300"></div>
                            </div>
                            <div className="border-t border-white/20 pt-6">
                                <p className="text-amber-500 text-[10px] tracking-[0.2em] font-bold uppercase mb-2">November 2, 2023 <span className="mx-2">◊</span> Cuisine</p>
                                <h3 className="text-white text-xl tracking-[0.15em] uppercase hover:text-amber-500 cursor-pointer transition-colors">Explore Fine Dining</h3>
                            </div>
                        </motion.div>

                        {/* Image 3 */}
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="h-[500px] overflow-hidden group"
                        >
                            <img src={fineImg3} alt="Fine Dining 3" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Video Section */}
            <section className="bg-[#0d1b2a] pb-24 overflow-hidden relative">
                <div className="w-full h-[400px] relative">
                    <video
                        className="w-full h-full object-cover"
                        autoPlay
                        loop
                        muted
                        playsInline
                    >
                        <source src={demoVideo} type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                    <div className="absolute inset-0 bg-black/10"></div>
                </div>
            </section>
        </div >
    );
};

export default DemoHome;
