import { restaurantData } from '../../data/restaurantData';
import { motion } from 'framer-motion';
import Hero2 from './assets/homepage/Hero (2).png';

const DemoAbout = () => {
    const demo = restaurantData[3];

    return (
        <div className="min-h-screen bg-[#0B1315] text-white font-sans">
            {/* Header */}
            <div className="relative h-[50vh] min-h-[400px] flex items-center justify-center bg-stone-900 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-60"
                    style={{ backgroundImage: `url('${Hero2}')` }}
                ></div>
                <div className="absolute inset-0 bg-black/50"></div>
                <div className="relative z-10 text-center text-white max-w-4xl px-4">
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-5xl md:text-7xl font-serif font-bold mb-6 font-cormorant"
                    >
                        Our Tradition
                    </motion.h1>
                    <p className="text-xl opacity-90 leading-relaxed uppercase tracking-widest text-[#D48D55]">
                        Crafting coffee with passion since 2010
                    </p>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-4 py-24">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <motion.img
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        src={Hero2}
                        alt="Restaurant Interior"
                        className="rounded-sm shadow-2xl skew-x-1 border border-white/10 opacity-90 hover:opacity-100 transition-opacity duration-500"
                    />
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-[#D48D55] uppercase tracking-[0.2em] font-bold text-sm mb-4 block">Our Story</span>
                        <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white font-cormorant leading-tight">Why We Brew For You</h2>
                        <p className="text-gray-400 mb-6 leading-relaxed text-lg font-light">
                            Coffee is more than just caffeine; it is a ritual that starts the day with promise and potential.
                            At <b>{demo.name}</b>, we source the finest beans to ensure every cup tells a story of origin, roasting, and preparation.
                        </p>
                        <p className="text-gray-400 mb-10 leading-relaxed text-lg font-light">
                            Whether you need a quiet corner to work or a place to catch up with friends, our doors are open. We believe in community and connection over a shared cup.
                        </p>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="p-8 bg-[#121E21] border border-white/5 rounded-sm hover:border-[#D48D55]/30 transition-colors">
                                <h3 className="font-bold text-4xl mb-2 text-[#D48D55] font-cormorant">15+</h3>
                                <p className="text-xs uppercase tracking-widest text-gray-400 font-bold">Years of Brewing</p>
                            </div>
                            <div className="p-8 bg-[#121E21] border border-white/5 rounded-sm hover:border-[#D48D55]/30 transition-colors">
                                <h3 className="font-bold text-4xl mb-2 text-[#D48D55] font-cormorant">1M+</h3>
                                <p className="text-xs uppercase tracking-widest text-gray-400 font-bold">Cups Served</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default DemoAbout;
