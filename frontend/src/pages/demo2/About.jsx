import { restaurantData } from '../../data/restaurantData';
import { motion } from 'framer-motion';

const DemoAbout = () => {
    const demo = restaurantData[2];

    return (
        <div className="min-h-screen bg-[#0d1b2a] text-white font-luxury">
            {/* Header */}
            <div className="py-24 px-4 bg-[#0d1b2a]">
                <div className="max-w-5xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-6"
                    >
                        <span className="text-amber-500 uppercase tracking-[0.3em] text-sm">Our Story</span>
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-7xl font-bold mb-8 text-white tracking-wide"
                    >
                        The Tradition of <br /> <span className="text-amber-500 font-handwriting" style={{ fontFamily: 'cursive' }}>Excellence</span>
                    </motion.h1>
                    <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed font-sans font-light tracking-wide">
                        {demo.about}
                    </p>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="absolute top-4 -left-4 w-full h-full border border-amber-500/30 z-0"></div>
                        <img
                            src="https://plus.unsplash.com/premium_photo-1670984939096-f3cfd48c7408?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cmVzdGF1cmFudCUyMGludGVyaW9yfGVufDB8fDB8fHww"
                            alt="Restaurant Interior"
                            className="relative z-10 w-full h-[500px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-4xl text-amber-500 mb-8 uppercase tracking-widest">Why We Cook</h2>
                        <p className="text-slate-400 mb-6 leading-8 font-sans font-light">
                            Food is more than just sustenance; it is a language that speaks of heritage, passion, and creativity.
                            At <b className="text-white">{demo.name}</b>, we strive to make every meal a memorable conversation between the chef and the guest.
                        </p>
                        <p className="text-slate-400 mb-10 leading-8 font-sans font-light">
                            Whether you are celebrating a milestone or just enjoying a Tuesday night out, we are honored to have you at our table.
                        </p>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="p-6 border border-white/10 hover:border-amber-500/50 transition-colors duration-300">
                                <h3 className="font-bold text-3xl mb-2 text-white">20+</h3>
                                <p className="text-xs text-amber-500 uppercase tracking-[0.2em]">Years of Service</p>
                            </div>
                            <div className="p-6 border border-white/10 hover:border-amber-500/50 transition-colors duration-300">
                                <h3 className="font-bold text-3xl mb-2 text-white">50k+</h3>
                                <p className="text-xs text-amber-500 uppercase tracking-[0.2em]">Happy Guests</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default DemoAbout;
