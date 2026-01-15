import { restaurantData } from '../../data/restaurantData';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const DemoLocation = () => {
    const demo = restaurantData[8];

    return (
        <div className="min-h-screen py-24 px-4 bg-slate-50">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`text-5xl font-serif font-bold mb-4 ${demo.colors.text}`}
                    >
                        Visit Us
                    </motion.h1>
                    <p className="text-gray-500">We can't wait to serve you.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
                    {/* Info Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-white p-10 rounded-2xl shadow-lg"
                    >
                        <h2 className="text-2xl font-bold mb-8">Contact Info</h2>

                        <div className="space-y-8">
                            <div className="flex items-start gap-4">
                                <div className={`p-4 rounded-full ${demo.colors.secondary} bg-opacity-20 ${demo.colors.accent}`}>
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Our Location</h3>
                                    <p className="text-gray-600">{demo.contact.address}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className={`p-4 rounded-full ${demo.colors.secondary} bg-opacity-20 ${demo.colors.accent}`}>
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Phone Number</h3>
                                    <p className="text-gray-600">{demo.contact.phone}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className={`p-4 rounded-full ${demo.colors.secondary} bg-opacity-20 ${demo.colors.accent}`}>
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Email Address</h3>
                                    <p className="text-gray-600">{demo.contact.email}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className={`p-4 rounded-full ${demo.colors.secondary} bg-opacity-20 ${demo.colors.accent}`}>
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Opening Hours</h3>
                                    <p className="text-gray-600">Mon-Fri: 11:00 AM - 10:00 PM</p>
                                    <p className="text-gray-600">Sat-Sun: 10:00 AM - 11:00 PM</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Map Placeholder */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="h-full min-h-[400px] bg-slate-200 rounded-2xl overflow-hidden relative shadow-lg"
                    >
                        <div className="absolute inset-0 flex items-center justify-center text-slate-400 font-bold text-lg">
                            Interactive Map Placeholder
                        </div>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937950147!2d-73.98731968482413!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes+Square!5e0!3m2!1sen!2sus!4v1510579767645"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            className="absolute inset-0 grayscale opacity-80 hover:grayscale-0 transition-all duration-700"
                        ></iframe>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default DemoLocation;
