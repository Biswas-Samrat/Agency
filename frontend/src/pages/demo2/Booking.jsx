import { restaurantData } from '../../data/restaurantData';
import { motion } from 'framer-motion';

const DemoBooking = () => {
    const demo = restaurantData[2];

    return (
        <div className="bg-[#0d1b2a] min-h-screen py-24 px-4 font-luxury text-white">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-6xl font-bold mb-4 text-amber-500"
                    >
                        Book A Table
                    </motion.h1>
                    <p className="text-slate-300 tracking-[0.2em] uppercase">Reserve your exclusive experience</p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-[#1b263b] p-8 md:p-12 border border-amber-500/20 shadow-2xl relative"
                >
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent"></div>

                    <form className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label className="block text-amber-500 tracking-widest text-sm uppercase">Name</label>
                                <input type="text" className="w-full bg-transparent border-b border-gray-600 focus:border-amber-500 text-white py-3 px-2 outline-none transition-colors" placeholder="Your Name" />
                            </div>
                            <div className="space-y-2">
                                <label className="block text-amber-500 tracking-widest text-sm uppercase">Phone</label>
                                <input type="tel" className="w-full bg-transparent border-b border-gray-600 focus:border-amber-500 text-white py-3 px-2 outline-none transition-colors" placeholder="Phone Number" />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="space-y-2">
                                <label className="block text-amber-500 tracking-widest text-sm uppercase">Date</label>
                                <input type="date" className="w-full bg-transparent border-b border-gray-600 focus:border-amber-500 text-white py-3 px-2 outline-none transition-colors" />
                            </div>
                            <div className="space-y-2">
                                <label className="block text-amber-500 tracking-widest text-sm uppercase">Time</label>
                                <input type="time" className="w-full bg-transparent border-b border-gray-600 focus:border-amber-500 text-white py-3 px-2 outline-none transition-colors" />
                            </div>
                            <div className="space-y-2">
                                <label className="block text-amber-500 tracking-widest text-sm uppercase">Guests</label>
                                <select className="w-full bg-transparent border-b border-gray-600 focus:border-amber-500 text-white py-3 px-2 outline-none transition-colors dark-select">
                                    <option className="bg-[#0d1b2a]">2 Guests</option>
                                    <option className="bg-[#0d1b2a]">3 Guests</option>
                                    <option className="bg-[#0d1b2a]">4 Guests</option>
                                    <option className="bg-[#0d1b2a]">5 Guests</option>
                                    <option className="bg-[#0d1b2a]">6+ Guests</option>
                                </select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="block text-amber-500 tracking-widest text-sm uppercase">Special Requests</label>
                            <textarea rows="3" className="w-full bg-transparent border-b border-gray-600 focus:border-amber-500 text-white py-3 px-2 outline-none transition-colors" placeholder="Allergies, Occasions, etc."></textarea>
                        </div>

                        <div className="pt-6 text-center">
                            <button type="button" className="inline-block border border-amber-500 text-amber-500 px-12 py-4 uppercase tracking-[0.2em] hover:bg-amber-500 hover:text-[#0d1b2a] transition-all duration-300">
                                Confirm Reservation
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default DemoBooking;
