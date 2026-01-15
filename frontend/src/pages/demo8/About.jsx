import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Award, Users, Clock, Utensils } from 'lucide-react';
import burgerImg from './asssets/home/burger/Burger.png';
import heroImg from './asssets/home/hero/imgi_7_banner-7.png';

const DemoAbout = () => {
    const stats = [
        { icon: Award, value: "15+", label: "Years Experience" },
        { icon: Users, value: "50+", label: "Expert Chefs" },
        { icon: Clock, value: "24/7", label: "Fast Delivery" },
        { icon: Utensils, value: "200+", label: "Menu Items" },
    ];

    return (
        <div className="bg-[#FFF8F0] min-h-screen font-sans">
            {/* Hero Section */}
            <div className="relative h-[200px] md:h-[250px] bg-[#1a1a2e] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a2e] to-[#2d2d44]"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-5xl font-bold mb-2"
                    >
                        About Us
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-sm opacity-80"
                    >
                        <Link to="/demo/8" className="hover:text-[#F5A623]">Home</Link> / About Us
                    </motion.p>
                </div>
            </div>

            {/* About Section */}
            <section className="py-16 md:py-24 px-4 md:px-8 lg:px-16">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left - Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative flex justify-center"
                    >
                        {/* Yellow brush stroke */}
                        <div className="absolute top-1/2 left-0 md:left-10 -translate-y-1/2 w-[70%] md:w-[300px] lg:w-[350px] h-[250px] md:h-[350px] lg:h-[400px] bg-[#F5A623] opacity-70 rounded-[60%_40%_30%_70%/50%_60%_40%_50%] -z-0"></div>

                        <img
                            src={burgerImg}
                            alt="Delicious Food"
                            className="relative z-10 w-full max-w-[280px] md:max-w-[380px] lg:max-w-[450px] h-auto object-contain"
                        />
                    </motion.div>

                    {/* Right - Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-[#F5A623] font-handwriting text-xl md:text-2xl italic mb-4 block">
                            About Cafeu
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1a1a2e] leading-tight mb-6">
                            We Serve The Best<br className="hidden md:block" />
                            Food In Town
                        </h2>
                        <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                            tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
                            quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                        </p>
                        <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8">
                            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore
                            eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
                        </p>

                        <Link
                            to="/demo/8/menu"
                            className="inline-block bg-[#F5A623] hover:bg-[#e09515] text-white px-8 py-4 rounded-lg font-bold uppercase tracking-wider text-sm transition-all transform hover:-translate-y-1 shadow-lg hover:shadow-xl"
                        >
                            View Our Menu
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center"
                            >
                                <stat.icon size={40} className="mx-auto mb-4 text-[#F5A623]" />
                                <h3 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mb-2">{stat.value}</h3>
                                <p className="text-gray-500 text-sm">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Chef Section */}
            <section className="py-16 md:py-24 px-4 md:px-8 lg:px-16">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left - Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="order-2 lg:order-1"
                    >
                        <span className="text-[#F5A623] font-handwriting text-xl md:text-2xl italic mb-4 block">
                            Our Chef
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1a1a2e] leading-tight mb-6">
                            Meet Our Master Chef<br className="hidden md:block" />
                            Behind The Magic
                        </h2>
                        <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6">
                            Our head chef brings over 20 years of culinary expertise from around the world.
                            Trained in the finest kitchens of Paris, Tokyo, and New York, they bring a
                            unique fusion of flavors to every dish.
                        </p>
                        <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8">
                            Every ingredient is carefully selected, every dish is crafted with passion,
                            and every meal tells a story of dedication to the culinary arts.
                        </p>

                        <div className="flex flex-wrap gap-6">
                            <div>
                                <h4 className="text-2xl font-bold text-[#1a1a2e]">20+</h4>
                                <p className="text-gray-500 text-sm">Years Experience</p>
                            </div>
                            <div>
                                <h4 className="text-2xl font-bold text-[#1a1a2e]">5 Stars</h4>
                                <p className="text-gray-500 text-sm">Michelin Rated</p>
                            </div>
                            <div>
                                <h4 className="text-2xl font-bold text-[#1a1a2e]">15+</h4>
                                <p className="text-gray-500 text-sm">Awards Won</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right - Image */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative flex justify-center order-1 lg:order-2"
                    >
                        {/* Yellow accent */}
                        <div className="absolute top-1/2 right-0 md:right-10 -translate-y-1/2 w-[70%] md:w-[300px] lg:w-[350px] h-[250px] md:h-[350px] lg:h-[400px] bg-[#F5A623] opacity-70 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] -z-0"></div>

                        <img
                            src={heroImg}
                            alt="Master Chef"
                            className="relative z-10 w-full max-w-[280px] md:max-w-[380px] lg:max-w-[450px] h-auto object-contain"
                        />
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default DemoAbout;
