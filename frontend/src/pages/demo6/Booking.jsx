import { restaurantData } from '../../data/restaurantData';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom'; // Import Link
import heroBg from './assets/Rejarvation/hero.png'; // Import Hero Image
import chafeImg from './assets/Rejarvation/Chafe.png'; // Import Chef Image
import reviewBg from './assets/Rejarvation/bg.png'; // Import Background Image

const DemoBooking = () => {
    const demo = restaurantData[6];

    return (
        <div className="bg-white font-sans">
            {/* Hero Section */}
            <section
                className="relative h-[400px] flex items-center justify-start bg-cover bg-center"
                style={{ backgroundImage: `url(${heroBg})` }}
            >
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/70"></div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-5xl md:text-6xl font-extrabold text-white uppercase tracking-tighter mb-4"
                    >
                        Reservation Form
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="flex items-center gap-2 text-lg font-bold"
                    >
                        <Link to={`/demo/${demo.id}`} className="text-red-600 hover:text-white transition-colors">Home</Link>
                        <span className="text-white">-</span>
                        <span className="text-white">/ Reservation</span>
                    </motion.div>
                </div>
            </section>

            {/* Form Section */}
            <div className="py-24 px-4 bg-white">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 items-center">
                    {/* Left: Red Form Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="w-full md:w-5/12 bg-[#E31E24] p-8 md:p-12 relative overflow-hidden rounded-sm"
                    >
                        {/* Background Pattern */}
                        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '15px 15px' }}></div>

                        <div className="relative z-10 text-white">
                            <h3 className="text-2xl font-serif italic mb-1">Take A</h3>
                            <h2 className="text-4xl md:text-5xl font-extrabold uppercase mb-8">Reservation</h2>

                            <form className="space-y-4">
                                <div>
                                    <div className="relative">
                                        <input type="text" placeholder="Name" className="w-full bg-transparent border border-white/50 text-white placeholder-white p-3 outline-none focus:border-white transition-colors" />
                                        <span className="absolute right-3 top-1/2 -translate-y-1/2 opacity-50">•••</span>
                                    </div>
                                </div>
                                <div>
                                    <input type="email" placeholder="E-mail" className="w-full bg-transparent border border-white/50 text-white placeholder-white p-3 outline-none focus:border-white transition-colors" />
                                </div>
                                <div>
                                    <input type="tel" placeholder="Phone" className="w-full bg-transparent border border-white/50 text-white placeholder-white p-3 outline-none focus:border-white transition-colors" />
                                </div>
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="Date"
                                        onFocus={(e) => e.target.type = 'date'}
                                        onBlur={(e) => e.target.type = 'text'}
                                        className="w-full bg-transparent border border-white/50 text-white placeholder-white p-3 outline-none focus:border-white transition-colors"
                                    />
                                    <span className="absolute right-3 top-1/2 -translate-y-1/2">📅</span>
                                </div>
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="Time"
                                        onFocus={(e) => e.target.type = 'time'}
                                        onBlur={(e) => e.target.type = 'text'}
                                        className="w-full bg-transparent border border-white/50 text-white placeholder-white p-3 outline-none focus:border-white transition-colors"
                                    />
                                    <span className="absolute right-3 top-1/2 -translate-y-1/2">⏰</span>
                                </div>
                                <div>
                                    <textarea rows="3" placeholder="Message" className="w-full bg-transparent border border-white/50 text-white placeholder-white p-3 outline-none focus:border-white transition-colors resize-none"></textarea>
                                </div>

                                <button className="w-full bg-white text-black font-extrabold uppercase py-4 tracking-widest mt-4 hover:bg-black hover:text-white transition-all duration-300">
                                    Book A Table
                                </button>
                            </form>
                        </div>
                    </motion.div>

                    {/* Right: Chef Image */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="w-full md:w-7/12 flex justify-center md:justify-end"
                    >
                        <img src={chafeImg} alt="Chef" className="max-h-[600px] w-auto object-contain" />
                    </motion.div>
                </div>
            </div>

            {/* Testimonial Section */}
            <section
                className="relative py-24 px-4 bg-cover bg-center bg-fixed"
                style={{ backgroundImage: `url(${reviewBg})` }}
            >
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/60"></div>

                <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
                    {/* Avatar */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="w-24 h-24 mx-auto mb-6 rounded-full border-4 border-white overflow-hidden bg-gray-300"
                    >
                        {/* Placeholder for user avatar since specific file provided */}
                        <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=60" alt="Daina Rose" className="w-full h-full object-cover" />
                    </motion.div>

                    {/* Stars */}
                    <div className="flex justify-center gap-1 text-yellow-500 mb-6">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <span key={star} className="text-xl">★</span>
                        ))}
                    </div>

                    {/* Quote */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-lg md:text-xl font-serif italic opacity-90 leading-relaxed mb-8"
                    >
                        "Atetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua make a type specimen boonot only five centuries."
                    </motion.p>

                    {/* Name */}
                    <h3 className="text-2xl font-extrabold uppercase mb-4">Daina Rose</h3>

                    {/* Divider */}
                    <div className="w-12 h-1 bg-red-600 mx-auto mb-12"></div>

                    {/* Dots */}
                    <div className="flex justify-center gap-3">
                        <button className="w-3 h-3 rounded-full bg-red-600"></button>
                        <button className="w-3 h-3 rounded-full bg-white opacity-50 hover:opacity-100 transition-opacity"></button>
                        <button className="w-3 h-3 rounded-full bg-white opacity-50 hover:opacity-100 transition-opacity"></button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default DemoBooking;
