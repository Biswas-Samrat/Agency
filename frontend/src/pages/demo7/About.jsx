import { motion } from 'framer-motion';
import heroBg from './assets/home/hero photo/imgi_8_anima-visual-XaLh3Nakkz4-unsplash.png';
import storyImg from './assets/jj/imgi_13_img-21-2.png';
import expImg from './assets/gg/aaaa (1).png';
import chefImg from './assets/home/hero photo/imgi_11_mike-bergmann-tHjXXy1kk_Q-unsplash.png'; // Using a placeholder for now

const DemoAbout = () => {
    return (
        <div className="font-sans text-[#0A2239]">
            {/* Hero Section */}
            <div className="relative h-[60vh] bg-black overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-60"
                    style={{ backgroundImage: `url(${heroBg})` }}
                />
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-white text-5xl md:text-7xl font-serif tracking-wide"
                    >
                        About Us
                    </motion.h1>
                </div>
            </div>

            {/* Our Story */}
            <section className="py-24 px-4 bg-white">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h4 className="text-[#1B365D] uppercase tracking-[0.2em] font-bold text-sm mb-6">Since 1998</h4>
                        <h2 className="text-4xl md:text-6xl font-serif mb-8">A LEGACY OF FLAVOR</h2>
                        <p className="text-slate-600 text-lg leading-relaxed mb-6">
                            Patio Time started as a humble seaside shack and has grown into one of the region's most celebrated seafood destinations.
                            Our journey has always been about one thing: respect for the ocean and the bounty it provides.
                        </p>
                        <p className="text-slate-600 text-lg leading-relaxed">
                            We believe that the best food tells a story. Ours is a story of local fishermen, sustainable practices,
                            and the simple joy of sharing a meal with loved ones by the water.
                        </p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative h-[500px] overflow-hidden"
                    >
                        <img src={storyImg} alt="Fresh Catch" className="w-full h-full object-cover" />
                    </motion.div>
                </div>
            </section>

            {/* Chef Section */}
            <section className="py-24 px-4 bg-[#f8f9fa]">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    {/* Image Left */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative h-[600px] overflow-hidden order-2 md:order-1"
                    >
                        <img src={expImg} alt="Chef Alexander Petillo" className="w-full h-full object-cover" />
                    </motion.div>

                    {/* Content Right */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="order-1 md:order-2"
                    >
                        <h4 className="text-[#1B365D] uppercase tracking-[0.2em] font-bold text-sm mb-6">Meet The Chef</h4>
                        <h2 className="text-4xl md:text-6xl font-serif mb-8">ALEXANDER PETILLO</h2>
                        <p className="text-slate-600 text-lg leading-relaxed mb-8 italic">
                            "Cooking is an art, but it's also a craft. It requires discipline, passion, and a deep understanding of your ingredients."
                        </p>
                        <p className="text-slate-600 text-lg leading-relaxed mb-6">
                            Chef Alexander Petillo brings over 20 years of culinary excellence to Patio Time.
                            His philosophy blends traditional techniques with modern innovation, resulting in dishes that are familiar yet surprising.
                        </p>
                        <div className="grid grid-cols-2 gap-8 mt-12 border-t border-slate-200 pt-8">
                            <div>
                                <span className="block text-4xl font-serif font-bold text-[#1B365D] mb-2">25+</span>
                                <span className="text-slate-500 uppercase tracking-wider text-xs">Years Experience</span>
                            </div>
                            <div>
                                <span className="block text-4xl font-serif font-bold text-[#1B365D] mb-2">18</span>
                                <span className="text-slate-500 uppercase tracking-wider text-xs">Awards Won</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default DemoAbout;
