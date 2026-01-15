import { restaurantData } from '../../data/restaurantData';
import { motion } from 'framer-motion';
import Hero3 from './assets/homepage/Hero (3).png';

const DemoOrder = () => {
    const demo = restaurantData[3];

    return (
        <div className="min-h-screen bg-[#0B1315] text-white font-sans">
            {/* Page Header */}
            <div className="relative h-[40vh] min-h-[300px] flex items-center justify-center bg-stone-900 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-60"
                    style={{ backgroundImage: `url('${Hero3}')` }}
                ></div>
                <div className="absolute inset-0 bg-black/50"></div>
                <div className="relative z-10 text-center text-white">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-bold font-serif mb-4 font-cormorant"
                    >
                        Order Online
                    </motion.h1>
                    <p className="text-lg uppercase tracking-widest opacity-90 text-[#D48D55]">Fresh flavors delivered to your door</p>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-4 py-24">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-[#121E21] p-12 shadow-2xl border border-white/5 rounded-sm group hover:border-[#D48D55]/30 transition-all duration-300"
                    >
                        <h2 className="text-4xl font-bold font-serif mb-6 text-white font-cormorant group-hover:text-[#D48D55] transition-colors">Delivery</h2>
                        <p className="text-gray-400 mb-10 leading-relaxed font-light">
                            Get your favorite coffee and pastries delivered straight to your home or office. We partner with major delivery services to ensure your order arrives fresh and fast.
                        </p>
                        <div className="space-y-6">
                            <button className="w-full py-4 bg-[#D48D55] text-white font-bold uppercase tracking-widest hover:bg-[#c07840] transition-colors rounded-sm text-sm">
                                Order via UberEats
                            </button>
                            <button className="w-full py-4 bg-transparent border border-white/20 text-white font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors rounded-sm text-sm">
                                Order via DoorDash
                            </button>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="bg-[#121E21] p-12 shadow-2xl border border-white/5 rounded-sm group hover:border-[#D48D55]/30 transition-all duration-300"
                    >
                        <h2 className="text-4xl font-bold font-serif mb-6 text-white font-cormorant group-hover:text-[#D48D55] transition-colors">Pickup</h2>
                        <p className="text-gray-400 mb-10 leading-relaxed font-light">
                            Skip the line! Order ahead through our exclusive app or website portal and we'll have your order ready and waiting when you arrive.
                        </p>
                        <div className="space-y-6">
                            <button className="w-full py-4 bg-[#D48D55] text-white font-bold uppercase tracking-widest hover:bg-[#c07840] transition-colors rounded-sm text-sm">
                                Start Pickup Order
                            </button>
                            <button className="w-full py-4 bg-transparent border border-white/20 text-white font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors rounded-sm text-sm">
                                Download App
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default DemoOrder;
