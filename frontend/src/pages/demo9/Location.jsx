import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const DemoLocation = () => {
    const contactInfo = [
        { icon: MapPin, title: "Address", lines: ["123 Gourmet Street", "Sydney, NSW 2000", "Australia"] },
        { icon: Phone, title: "Phone", lines: ["Reservations: +61 2 9876 5432", "General: +61 2 9876 5433", "24/7 Available"] },
        { icon: Mail, title: "Email", lines: ["reservations@wilma.com", "info@wilma.com", "events@wilma.com"] },
        { icon: Clock, title: "Hours", lines: ["Mon - Thu: 5pm - 10pm", "Fri - Sat: 5pm - 11pm", "Sunday: 5pm - 9pm"] },
    ];

    return (
        <div className="bg-[#0b1517] min-h-screen font-sans text-white">
            {/* Hero Section */}
            <div className="h-[400px] md:h-[500px] relative overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&h=800&fit=crop')" }}
                >
                    <div className="absolute inset-0 bg-black/60"></div>
                </div>
                <div className="relative z-10 h-full flex items-center justify-center">
                    <div className="text-center">
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-amber-500 uppercase tracking-[0.3em] text-xs mb-4 block"
                        >
                            Find Us
                        </motion.span>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-6xl font-serif italic mb-4"
                        >
                            Contact & Reservation
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="text-white/60 text-sm"
                        >
                            <Link to="/demo/9" className="hover:text-amber-500">Home</Link> / Contact
                        </motion.p>
                    </div>
                </div>
            </div>

            {/* Contact Info Section */}
            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {contactInfo.map((info, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="text-center p-8 border border-white/10 hover:border-amber-500/50 transition-colors"
                        >
                            <info.icon size={32} className="mx-auto mb-4 text-amber-500" />
                            <h3 className="font-serif text-lg mb-4">{info.title}</h3>
                            {info.lines.map((line, i) => (
                                <p key={i} className="text-white/50 text-sm mb-1">{line}</p>
                            ))}
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Two Column - Image & Form */}
            <section className="py-20 px-4 bg-[#0a1214]">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Left - Image & Text */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <img
                                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=400&fit=crop"
                                alt="Restaurant Interior"
                                className="w-full h-[300px] object-cover mb-8"
                            />
                            <span className="text-amber-500 uppercase tracking-[0.3em] text-xs mb-4 block">
                                Reserve Your Table
                            </span>
                            <h2 className="text-3xl md:text-4xl font-serif italic mb-6">
                                Book Your Experience
                            </h2>
                            <p className="text-white/60 leading-relaxed mb-6">
                                Whether you're celebrating a special occasion or simply craving exceptional cuisine,
                                we'd love to welcome you to Wilma. Our team is dedicated to making your dining
                                experience unforgettable.
                            </p>
                            <p className="text-white/60 leading-relaxed">
                                For private events, large parties, or special requests, please contact us directly
                                at <span className="text-amber-500">events@wilma.com</span> or call our events team.
                            </p>
                        </motion.div>

                        {/* Right - Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="bg-[#0b1517] p-8 border border-white/10">
                                <h3 className="text-2xl font-serif italic mb-8 text-center">Make a Reservation</h3>
                                <form className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <input
                                            type="text"
                                            placeholder="Your Name"
                                            className="w-full bg-transparent border border-white/20 px-5 py-4 text-white placeholder-white/40 focus:outline-none focus:border-amber-500 transition-colors"
                                        />
                                        <input
                                            type="email"
                                            placeholder="Your Email"
                                            className="w-full bg-transparent border border-white/20 px-5 py-4 text-white placeholder-white/40 focus:outline-none focus:border-amber-500 transition-colors"
                                        />
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <input
                                            type="tel"
                                            placeholder="Phone Number"
                                            className="w-full bg-transparent border border-white/20 px-5 py-4 text-white placeholder-white/40 focus:outline-none focus:border-amber-500 transition-colors"
                                        />
                                        <select
                                            className="w-full bg-[#0b1517] border border-white/20 px-5 py-4 text-white/70 focus:outline-none focus:border-amber-500 transition-colors"
                                        >
                                            <option value="">Number of Guests</option>
                                            <option value="1">1 Guest</option>
                                            <option value="2">2 Guests</option>
                                            <option value="3">3 Guests</option>
                                            <option value="4">4 Guests</option>
                                            <option value="5">5 Guests</option>
                                            <option value="6">6+ Guests</option>
                                        </select>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <input
                                            type="date"
                                            className="w-full bg-[#0b1517] border border-white/20 px-5 py-4 text-white/70 focus:outline-none focus:border-amber-500 transition-colors"
                                        />
                                        <select
                                            className="w-full bg-[#0b1517] border border-white/20 px-5 py-4 text-white/70 focus:outline-none focus:border-amber-500 transition-colors"
                                        >
                                            <option value="">Select Time</option>
                                            <option value="17:00">5:00 PM</option>
                                            <option value="17:30">5:30 PM</option>
                                            <option value="18:00">6:00 PM</option>
                                            <option value="18:30">6:30 PM</option>
                                            <option value="19:00">7:00 PM</option>
                                            <option value="19:30">7:30 PM</option>
                                            <option value="20:00">8:00 PM</option>
                                            <option value="20:30">8:30 PM</option>
                                            <option value="21:00">9:00 PM</option>
                                        </select>
                                    </div>
                                    <textarea
                                        placeholder="Special Requests (dietary requirements, occasion, etc.)"
                                        rows="4"
                                        className="w-full bg-transparent border border-white/20 px-5 py-4 text-white placeholder-white/40 focus:outline-none focus:border-amber-500 transition-colors resize-none"
                                    ></textarea>
                                    <button
                                        type="submit"
                                        className="w-full bg-amber-500 text-black py-4 uppercase tracking-wider text-sm font-medium hover:bg-amber-400 transition-colors"
                                    >
                                        Reserve Table
                                    </button>
                                </form>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="relative">
                <div className="h-[400px] bg-[#0a1214] relative overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1920&h=600&fit=crop"
                        alt="Map"
                        className="w-full h-full object-cover opacity-30"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                            <MapPin size={48} className="mx-auto mb-4 text-amber-500" />
                            <h3 className="text-2xl font-serif mb-2">Visit Us</h3>
                            <p className="text-white/60">123 Gourmet Street, Sydney, NSW 2000</p>
                            <a
                                href="https://maps.google.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block mt-6 border border-amber-500 text-amber-500 px-8 py-3 uppercase tracking-wider text-xs hover:bg-amber-500 hover:text-black transition-colors"
                            >
                                Get Directions
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Private Events */}
            <section className="py-20 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <span className="text-amber-500 uppercase tracking-[0.3em] text-xs mb-4 block">
                        Special Occasions
                    </span>
                    <h2 className="text-3xl md:text-4xl font-serif italic mb-6">
                        Private Dining & Events
                    </h2>
                    <p className="text-white/60 leading-relaxed mb-8">
                        Make your next celebration truly memorable with our private dining options.
                        From intimate dinners to grand celebrations, our events team will work with
                        you to create a bespoke experience tailored to your vision.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                        <div className="p-6 border border-white/10">
                            <h3 className="font-serif text-xl mb-2">Private Room</h3>
                            <p className="text-white/50 text-sm">Up to 20 guests</p>
                        </div>
                        <div className="p-6 border border-white/10">
                            <h3 className="font-serif text-xl mb-2">Full Venue</h3>
                            <p className="text-white/50 text-sm">Up to 80 guests</p>
                        </div>
                        <div className="p-6 border border-white/10">
                            <h3 className="font-serif text-xl mb-2">Outdoor Terrace</h3>
                            <p className="text-white/50 text-sm">Up to 40 guests</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default DemoLocation;
