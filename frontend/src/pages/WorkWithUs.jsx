import { motion } from 'framer-motion';
import { Mail, MessageCircle } from 'lucide-react';

const WorkWithUs = () => {
    return (
        <div className="min-h-screen pt-20 pb-20 bg-slate-50 flex items-center">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100"
                >
                    <div className="p-8 md:p-12">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-bold text-brand-deep mb-4">Let's Build Something Great</h2>
                            <p className="text-gray-600">Get in touch with us to discuss your restaurant project.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Email Card */}
                            <motion.a
                                href="mailto:samrat.tx@gmail.com"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 }}
                                className="flex flex-col items-center p-8 bg-gradient-to-br from-brand-pale/30 to-brand-pale/10 rounded-2xl border border-brand-light/30 hover:shadow-lg hover:scale-105 transition-all duration-300 group"
                            >
                                <div className="w-16 h-16 bg-brand-medium rounded-full flex items-center justify-center mb-6 group-hover:bg-brand-deep transition-colors">
                                    <Mail size={28} className="text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-brand-deep mb-2">Email Us</h3>
                                <p className="text-brand-medium font-medium text-lg">samrat.tx@gmail.com</p>
                                <span className="mt-4 text-sm text-gray-500">Click to send email</span>
                            </motion.a>

                            {/* WhatsApp Card */}
                            <motion.a
                                href="https://wa.me/8801921661562"
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 }}
                                className="flex flex-col items-center p-8 bg-gradient-to-br from-green-50 to-green-100/50 rounded-2xl border border-green-200/50 hover:shadow-lg hover:scale-105 transition-all duration-300 group"
                            >
                                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-6 group-hover:bg-green-600 transition-colors">
                                    <MessageCircle size={28} className="text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-brand-deep mb-2">WhatsApp</h3>
                                <p className="text-green-600 font-medium text-lg">+880 1921 661562</p>
                                <span className="mt-4 text-sm text-gray-500">Click to chat on WhatsApp</span>
                            </motion.a>
                        </div>

                        <div className="mt-12 text-center">
                            <p className="text-gray-500 text-sm">
                                We typically respond within 24 hours. Looking forward to hearing from you!
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default WorkWithUs;
