import { restaurantData } from '../../data/restaurantData';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const DemoLocation = () => {
    const demo = restaurantData[2];

    return (
        <div className="min-h-screen py-24 px-4 bg-[#0d1b2a] font-luxury text-white">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-4"
                    >
                        <span className="text-amber-500 uppercase tracking-[0.3em] text-xs md:text-sm">Destination</span>
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-7xl font-bold mb-6 text-white tracking-wide"
                    >
                        Find <span className="text-amber-500 font-handwriting" style={{ fontFamily: 'cursive' }}>Us</span>
                    </motion.h1>
                    <p className="text-slate-400 tracking-widest uppercase text-sm">We await your arrival</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
                    {/* Info Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-[#102133] p-10 border border-white/5 relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 w-20 h-20 bg-amber-500/5 rounded-bl-[100px] transition-all duration-500 group-hover:bg-amber-500/10"></div>

                        <h2 className="text-3xl font-light text-amber-500 mb-10 tracking-[0.1em] border-b border-amber-500/20 pb-4 inline-block">Contact Info</h2>

                        <div className="space-y-10">
                            <div className="flex items-start gap-6 group/item">
                                <div className="p-4 border border-white/10 rounded-full group-hover/item:border-amber-500/50 transition-colors">
                                    <MapPin size={24} className="text-amber-500" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-2 uppercase tracking-wider text-white">Location</h3>
                                    <p className="text-slate-400 font-light font-sans">{demo.contact.address}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 group/item">
                                <div className="p-4 border border-white/10 rounded-full group-hover/item:border-amber-500/50 transition-colors">
                                    <Phone size={24} className="text-amber-500" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-2 uppercase tracking-wider text-white">Phone</h3>
                                    <p className="text-slate-400 font-light font-sans">{demo.contact.phone}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 group/item">
                                <div className="p-4 border border-white/10 rounded-full group-hover/item:border-amber-500/50 transition-colors">
                                    <Mail size={24} className="text-amber-500" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-2 uppercase tracking-wider text-white">Email</h3>
                                    <p className="text-slate-400 font-light font-sans">{demo.contact.email}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 group/item">
                                <div className="p-4 border border-white/10 rounded-full group-hover/item:border-amber-500/50 transition-colors">
                                    <Clock size={24} className="text-amber-500" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-2 uppercase tracking-wider text-white">Hours</h3>
                                    <div className="text-slate-400 font-light font-sans space-y-1">
                                        <p>Mon-Fri: 11:00 AM - 10:00 PM</p>
                                        <p>Sat-Sun: 10:00 AM - 11:00 PM</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Map Placeholder */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="h-full min-h-[500px] bg-[#102133] relative overflow-hidden border border-white/5"
                    >
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937950147!2d-73.98731968482413!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes+Square!5e0!3m2!1sen!2sus!4v1510579767645"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            className="absolute inset-0 grayscale contrast-125 opacity-70 hover:opacity-100 hover:grayscale-0 transition-all duration-700"
                        ></iframe>

                        {/* Map Overlay Border */}
                        <div className="absolute inset-4 border border-white/10 pointer-events-none"></div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default DemoLocation;
