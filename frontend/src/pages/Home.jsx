import { motion } from 'framer-motion';
import { ArrowRight, UtensilsCrossed, Monitor, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
};

const Home = () => {
    return (
        <div className="w-full">
            {/* Hero Section */}
            <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-brand-deep via-brand-medium to-brand-light text-white overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight"
                    >
                        We Build Digital <br /> <span className="text-brand-pale">Experiences</span> for Restaurants
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-xl md:text-2xl text-brand-pale/80 mb-10 max-w-2xl"
                    >
                        Transform your culinary vision into a stunning online reality. Specialized web development for valid gastronomy.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <Link to="/restaurant" className="px-8 py-4 bg-white text-brand-deep rounded-full font-semibold text-lg hover:bg-brand-pale transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
                            View Demos
                        </Link>
                        <Link to="/work-with-us" className="px-8 py-4 bg-brand-medium/20 backdrop-blur-sm border border-white/20 text-white rounded-full font-semibold text-lg hover:bg-white/10 transition-all duration-300">
                            Work With Us
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Services/Features */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-brand-deep mb-4">Why Choose Us?</h2>
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto">We understand that a restaurant's website is the digital front door to your establishment.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={<Monitor className="w-8 h-8 text-brand-light" />}
                            title="Stunning Design"
                            desc="Captivate your guests before they even arrive with immersive, appetite-inducing visuals."
                        />
                        <FeatureCard
                            icon={<UtensilsCrossed className="w-8 h-8 text-brand-light" />}
                            title="Menu Optimization"
                            desc="Interactive and easily updateable menus that look great on every device."
                        />
                        <FeatureCard
                            icon={<Rocket className="w-8 h-8 text-brand-light" />}
                            title="High Performance"
                            desc="Blazing fast load times ensuring your customers get to their table reservation quickly."
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, desc }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="p-8 rounded-2xl bg-slate-50 border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300"
    >
        <div className="w-14 h-14 bg-brand-pale/30 rounded-xl flex items-center justify-center mb-6 text-brand-medium">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-brand-deep mb-3">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{desc}</p>
    </motion.div>
);

export default Home;
