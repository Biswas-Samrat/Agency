import { restaurantData } from '../../data/restaurantData';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Hero1 from './assets/homepage/Hero (1).png';

const DemoLocation = () => {
    const demo = restaurantData[3];

    return (
        <div className="min-h-screen bg-[#0B1315] text-white font-sans">
            {/* Page Header */}
            <div className="relative h-[40vh] min-h-[300px] flex items-center justify-center bg-stone-900 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-60"
                    style={{ backgroundImage: `url('${Hero1}')` }}
                ></div>
                <div className="absolute inset-0 bg-black/50"></div>
                <div className="relative z-10 text-center text-white">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-bold font-serif mb-4 font-cormorant"
                    >
                        Visit Us
                    </motion.h1>
                    <p className="text-lg uppercase tracking-widest opacity-90 text-[#D48D55]">We look forward to welcoming you</p>
                </div>
            </div>

            <div className="max-w-6xl mx-auto py-24 px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
                    {/* Info Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-[#121E21] p-12 rounded-sm shadow-2xl border border-white/5"
                    >
                        <h2 className="text-3xl font-bold mb-10 text-white font-cormorant border-b border-white/10 pb-4">Contact Info</h2>

                        <div className="space-y-10">
                            <div className="flex items-start gap-6 group">
                                <div className="p-4 rounded-full bg-[#1A2629] text-[#D48D55] group-hover:bg-[#D48D55] group-hover:text-white transition-colors">
                                    <MapPin size={24} strokeWidth={1.5} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-xl mb-2 font-cormorant">Our Location</h3>
                                    <p className="text-gray-400 font-light">{demo.contact.address}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 group">
                                <div className="p-4 rounded-full bg-[#1A2629] text-[#D48D55] group-hover:bg-[#D48D55] group-hover:text-white transition-colors">
                                    <Phone size={24} strokeWidth={1.5} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-xl mb-2 font-cormorant">Phone Number</h3>
                                    <p className="text-gray-400 font-light">{demo.contact.phone}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 group">
                                <div className="p-4 rounded-full bg-[#1A2629] text-[#D48D55] group-hover:bg-[#D48D55] group-hover:text-white transition-colors">
                                    <Mail size={24} strokeWidth={1.5} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-xl mb-2 font-cormorant">Email Address</h3>
                                    <p className="text-gray-400 font-light">{demo.contact.email}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 group">
                                <div className="p-4 rounded-full bg-[#1A2629] text-[#D48D55] group-hover:bg-[#D48D55] group-hover:text-white transition-colors">
                                    <Clock size={24} strokeWidth={1.5} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-xl mb-2 font-cormorant">Opening Hours</h3>
                                    <p className="text-gray-400 font-light">Mon-Fri: 11:00 AM - 10:00 PM</p>
                                    <p className="text-gray-400 font-light">Sat-Sun: 10:00 AM - 11:00 PM</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Map Placeholder */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="h-full min-h-[500px] bg-[#121E21] rounded-sm overflow-hidden relative shadow-2xl border border-white/5"
                    >
                        <div className="absolute inset-0 flex items-center justify-center text-gray-600 font-bold text-lg font-cormorant">
                            Interactive Map Placeholder
                        </div>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937950147!2d-73.98731968482413!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes+Square!5e0!3m2!1sen!2sus!4v1510579767645"
                            width="100%"
                            height="100%"
                            style={{ border: 0, filter: 'grayscale(100%) invert(90%)' }}
                            allowFullScreen
                            loading="lazy"
                            className="absolute inset-0 opacity-80 hover:opacity-100 transition-all duration-700"
                        ></iframe>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default DemoLocation;
