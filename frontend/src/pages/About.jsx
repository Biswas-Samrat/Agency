import { motion } from 'framer-motion';

const About = () => {
    return (
        <div className="min-h-screen pt-20 pb-20 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-3xl mx-auto text-center mb-16"
                >
                    <h1 className="text-4xl md:text-5xl font-bold text-brand-deep mb-6">About Our Agency</h1>
                    <p className="text-xl text-gray-600 leading-relaxed">
                        We are dedicated to revolutionizing the restaurant industry through superior digital craftsmanship.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl"
                    >
                        <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" alt="Team" className="w-full h-full object-cover" />
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <h2 className="text-3xl font-bold text-brand-deep mb-6">Our Mission</h2>
                        <p className="text-gray-600 mb-6 text-lg">
                            Founded by foodies and tech enthusiasts, we bridge the gap between culinary art and digital interaction. We believe every restaurant has a unique story, and our job is to tell it to the world through pixels and code.
                        </p>
                        <p className="text-gray-600 text-lg">
                            Our team works exclusively with restaurants, giving us deep insight into what diners are looking for and what owners need.
                        </p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default About;
