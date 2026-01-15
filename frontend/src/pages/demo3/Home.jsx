import React, { useState, useEffect } from 'react';
import { restaurantData } from '../../data/restaurantData';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BookOpen, Coffee, UserCheck } from 'lucide-react';
import Hero1 from './assets/homepage/Hero (1).png';
import Hero2 from './assets/homepage/Hero (2).png';
import Hero3 from './assets/homepage/Hero (3).png';
import Content1 from './assets/homepage/contant (1).png';
import Content2 from './assets/homepage/contant (2).png';
import Content3 from './assets/homepage/contant (3).png';
import WorkingHoursImg from './assets/homepage/Working hours.png';
import Blog1 from './assets/others/imgi_23_blog-4.png';
import Blog2 from './assets/others/imgi_42_blog-5.jpg.png';
import Blog3 from './assets/others/imgi_12_blog-6.jpg.png';

const heroSlides = [
    {
        image: Hero1,
        heading: "Book a table",
        subheading: "Experience culinary excellence",
    },
    {
        image: Hero2,
        heading: "Order online",
        subheading: "Enjoy our flavors at home",
    },
    {
        image: Hero3,
        heading: "View our menu",
        subheading: "Discover our delicious offerings",
    },
];

const contentSections = [
    {
        id: 1,
        image: Content1,
        subheading: "About Us",
        heading: "We Invite You to Visit Our Coffee House",
        text: "Repudiandae dignissimos fugiat sit nam. Tempore aspernatur quae repudiandae dolorem, beatae dolorum, praesentium itaque et quam quaerat.",
        buttonText: "Read More",
        link: "about",
        layout: "text-left" // Image on right, Text on left
    },
    {
        id: 2,
        image: Content2,
        subheading: "Coffee Menu",
        heading: "Quality Kava Beans",
        text: "Repudiandae dignissimos fugiat sit nam. Tempore aspernatur quae repudiandae dolorem, beatae dolorum, praesentium itaque et quam quaerat.",
        buttonText: "View Menu",
        link: "menu",
        layout: "text-right" // Image on left, Text on right
    },
    {
        id: 3,
        image: Content3,
        subheading: "Our Team",
        heading: "Use the Tips & Recipes of Our Barista",
        text: "Repudiandae dignissimos fugiat sit nam. Tempore aspernatur quae repudiandae dolorem, beatae dolorum, praesentium itaque et quam quaerat.",
        buttonText: "Meet The Team",
        link: "about",
        layout: "text-left" // Image on right, Text on left
    }
];

const DemoHome = () => {
    const demo = restaurantData[3];
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
        }, 5000); // Change every 5 seconds
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="font-serif">
            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <AnimatePresence initial={false}>
                    <motion.div
                        key={currentSlide}
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '-100%' }}
                        transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                        style={{ backgroundImage: `url('${heroSlides[currentSlide].image}')`, zIndex: 0 }}
                    >
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black/40"></div>
                    </motion.div>
                </AnimatePresence>

                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto text-white">
                    <motion.h1
                        key={`h1-${currentSlide}`}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="text-6xl md:text-9xl font-bold mb-6 tracking-tighter"
                        style={{ fontFamily: 'Playfair Display, serif' }}
                    >
                        {heroSlides[currentSlide].heading}
                    </motion.h1>

                    <motion.p
                        key={`p-${currentSlide}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7, duration: 0.8 }}
                        className="text-xl md:text-2xl font-light tracking-widest uppercase mb-12 opacity-90"
                    >
                        {heroSlides[currentSlide].subheading}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1 }}
                        className="flex flex-col sm:flex-row gap-6 justify-center items-center"
                    >
                        <Link
                            to="menu"
                            className="px-10 py-4 border-2 border-white/80 text-white font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 rounded-sm min-w-[200px]"
                        >
                            Menu
                        </Link>
                        <Link
                            to="location" /* Changed to location as order might not exist */
                            className="px-10 py-4 border-2 border-white/80 text-white font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 rounded-sm min-w-[200px]"
                        >
                            Visit Us
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Alternating Content Sections */}
            <section className="bg-[#0B1315]">
                {contentSections.map((section, idx) => (
                    <div key={section.id} className="flex flex-col md:flex-row h-auto md:min-h-[600px]">
                        {/* Image Side - Order depends on layout */}
                        <div className={`w-full md:w-1/2 relative min-h-[400px] md:min-h-full ${section.layout === 'text-right' ? 'md:order-1' : 'md:order-2'}`}>
                            <div
                                className="absolute inset-0 bg-cover bg-center"
                                style={{ backgroundImage: `url('${section.image}')` }}
                            ></div>
                        </div>

                        {/* Text Side */}
                        <div className={`w-full md:w-1/2 flex items-center p-12 md:p-24 ${section.layout === 'text-right' ? 'md:order-2' : 'md:order-1'}`}>
                            <div className="max-w-xl">
                                <span className="text-[#D48D55] uppercase tracking-[0.2em] font-bold text-sm mb-6 block flex items-center gap-4">
                                    <span className="w-8 h-[2px] bg-[#D48D55]"></span>
                                    {section.subheading}
                                </span>
                                <h2 className="text-5xl md:text-6xl text-white font-serif mb-8 leading-tight font-cormorant">
                                    {section.heading}
                                </h2>
                                <p className="text-gray-400 text-lg leading-relaxed mb-10 font-light">
                                    {section.text}
                                </p>
                                <Link
                                    to={section.link}
                                    className="inline-block px-10 py-4 bg-[#D48D55] text-white font-bold uppercase tracking-widest hover:bg-[#c07840] transition-colors rounded-sm text-sm"
                                >
                                    {section.buttonText}
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </section>

            {/* Features Section */}
            <section className="bg-[#0B1315] py-24 px-4 border-t border-white/5">
                <div className="max-w-7xl mx-auto text-center">
                    <div className="flex flex-col items-center justify-center mb-8">
                        <span className="w-8 h-[2px] bg-[#D48D55] mb-4"></span>
                        <span className="text-[#D48D55] uppercase tracking-[0.2em] font-bold text-sm">Features</span>
                    </div>

                    <h2 className="text-5xl md:text-6xl text-white font-serif mb-6 font-cormorant">
                        Why people choose us?
                    </h2>
                    <p className="text-gray-400 text-lg mb-20 font-light">
                        Porro eveniet, autem ipsam vitae consequatur!
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 px-4">
                        {/* Feature 1 */}
                        <div className="flex flex-col items-center">
                            <div className="mb-8 p-4 border-2 border-white/20 rounded-lg text-white">
                                <BookOpen size={48} strokeWidth={1} />
                            </div>
                            <h3 className="text-3xl text-white font-serif mb-4 font-cormorant">Menu for every taste</h3>
                            <p className="text-gray-400 leading-relaxed font-light max-w-sm">
                                Dolor sit amet, consectetur adipisicing elit et molestias possimus
                            </p>
                        </div>

                        {/* Feature 2 */}
                        <div className="flex flex-col items-center">
                            <div className="mb-8 p-4 border-2 border-white/20 rounded-lg text-white">
                                <Coffee size={48} strokeWidth={1} />
                            </div>
                            <h3 className="text-3xl text-white font-serif mb-4 font-cormorant">Always Quality Beans</h3>
                            <p className="text-gray-400 leading-relaxed font-light max-w-sm">
                                Assumenda possimus eaque illo iste, autem. Porro eveniet autem
                            </p>
                        </div>

                        {/* Feature 3 */}
                        <div className="flex flex-col items-center">
                            <div className="mb-8 p-4 border-2 border-white/20 rounded-lg text-white">
                                <UserCheck size={48} strokeWidth={1} />
                            </div>
                            <h3 className="text-3xl text-white font-serif mb-4 font-cormorant">Experienced Barista</h3>
                            <p className="text-gray-400 leading-relaxed font-light max-w-sm">
                                Rolorem, beatae dolorum, praesentium itaque et quam quaerat
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Working Hours Section */}
            <section className="relative py-20 px-4 bg-cover bg-center" style={{ backgroundImage: `url(${WorkingHoursImg})` }}>
                <div className="absolute inset-0 bg-black/60"></div>
                <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

                    {/* Left Side */}
                    <div className="text-white">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="w-8 h-[2px] bg-[#D48D55]"></span>
                            <span className="text-[#D48D55] uppercase tracking-[0.2em] font-bold text-sm">Reservation</span>
                        </div>
                        <h2 className="text-5xl md:text-7xl font-serif mb-6 font-cormorant leading-tight">
                            WORKING HOURS
                        </h2>
                        <p className="text-gray-300 text-lg mb-10 font-light max-w-md">
                            Rolorem, beatae dolorum, praesentium itaque et quam quaerat.
                        </p>
                        <div className="flex items-center gap-8">
                            <Link
                                to="reservation"
                                className="px-10 py-4 bg-[#D48D55] text-white font-bold uppercase tracking-widest hover:bg-[#c07840] transition-colors rounded-sm text-sm"
                            >
                                Book a Table
                            </Link>
                            <Link
                                to="contact"
                                className="text-white font-bold uppercase tracking-widest hover:text-[#D48D55] transition-colors text-sm"
                            >
                                Contact Us
                            </Link>
                        </div>
                    </div>

                    {/* Right Side - Hours Box */}
                    <div className="bg-[#0B1315] p-12 md:p-16 max-w-lg md:ml-auto w-full text-center border border-white/5 shadow-2xl">

                        <div className="mb-10">
                            <h3 className="text-white text-xs font-bold uppercase tracking-[0.2em] mb-6">Sunday to Tuesday</h3>
                            <div className="font-serif text-[#D48D55] text-3xl font-cormorant flex flex-col gap-2">
                                <span>09 : 00</span>
                                <span>22 : 00</span>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-white text-xs font-bold uppercase tracking-[0.2em] mb-6">Friday to Saturday</h3>
                            <div className="font-serif text-[#D48D55] text-3xl font-cormorant flex flex-col gap-2">
                                <span>11 : 00</span>
                                <span>19 : 00</span>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="bg-[#0B1315] py-24 px-4 relative overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-20 relative z-10">
                        <h2 className="text-5xl md:text-6xl text-white font-serif mb-6 font-cormorant">
                            What Our Visitors Say
                        </h2>
                        <p className="text-gray-400 text-lg font-light max-w-2xl mx-auto">
                            Porro eveniet, autem ipsam corrupti consectetur cum. Repudiandae dignissimos fugiat sit nam.
                        </p>
                    </div>

                    {/* Testimonials Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
                        {/* Card 1 */}
                        <div className="border border-dashed border-white/20 p-10 relative bg-[#0B1315]/50 hover:bg-[#0B1315] transition-colors group">
                            <h3 className="text-2xl text-white font-serif mb-6 font-cormorant">The best restaurant!</h3>
                            <p className="text-gray-400 font-light leading-relaxed mb-8 text-sm">
                                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Similique, eligendi dolorem? Voluptates rem magnam nesciunt ullam hic error sed, minus, accusantium inventore ex reprehenderit ipsum aperiam libero ut.
                            </p>
                            <div className="flex items-center justify-between border-t border-white/10 pt-6">
                                <div className="flex items-center gap-4">
                                    <img src="https://i.pravatar.cc/150?img=33" alt="User" className="w-12 h-12 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                                    <span className="text-white text-xs font-bold uppercase tracking-widest">Oscar Oldman</span>
                                </div>
                                <span className="text-gray-500 text-xs">02.02.21</span>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="border border-dashed border-white/20 p-10 relative bg-[#0B1315]/50 hover:bg-[#0B1315] transition-colors group">


                            <h3 className="text-2xl text-white font-serif mb-6 font-cormorant relative z-10">It was very delicious!</h3>
                            <p className="text-gray-400 font-light leading-relaxed mb-8 text-sm relative z-10">
                                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Similique, eligendi dolorem? Voluptates rem magnam nesciunt ullam hic error sed, minus, accusantium inventore ex reprehenderit ipsum aperiam libero ut.
                            </p>
                            <div className="flex items-center justify-between border-t border-white/10 pt-6 relative z-10">
                                <div className="flex items-center gap-4">
                                    <img src="https://i.pravatar.cc/150?img=5" alt="User" className="w-12 h-12 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                                    <span className="text-white text-xs font-bold uppercase tracking-widest">Emma Newman</span>
                                </div>
                                <span className="text-gray-500 text-xs">02.02.21</span>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="border border-dashed border-white/20 p-10 relative bg-[#0B1315]/50 hover:bg-[#0B1315] transition-colors group">
                            <h3 className="text-2xl text-white font-serif mb-6 font-cormorant">I'm delighted!</h3>
                            <p className="text-gray-400 font-light leading-relaxed mb-8 text-sm">
                                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Similique, eligendi dolorem? Voluptates rem magnam nesciunt ullam hic error sed, minus, accusantium inventore ex reprehenderit ipsum aperiam libero ut.
                            </p>
                            <div className="flex items-center justify-between border-t border-white/10 pt-6">
                                <div className="flex items-center gap-4">
                                    <img src="https://i.pravatar.cc/150?img=9" alt="User" className="w-12 h-12 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                                    <span className="text-white text-xs font-bold uppercase tracking-widest">Viktoria Freeman</span>
                                </div>
                                <span className="text-gray-500 text-xs">02.02.21</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Blog Section */}
            <section className="bg-[#0B1315] py-24 px-4 pb-32">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-20">
                        <h2 className="text-5xl md:text-6xl text-white font-serif mb-6 font-cormorant max-w-4xl mx-auto leading-tight">
                            Use the Tips and Recipes of Our Barista
                        </h2>
                        <p className="text-gray-400 text-lg font-light max-w-2xl mx-auto">
                            Porro eveniet, autem ipsam corrupti consectetur cum. Repudiandae dignissimos fugiat sit nam.
                        </p>
                    </div>

                    {/* Blog Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">

                        {/* Blog Card 1 */}
                        <div className="group cursor-pointer">
                            <div className="relative h-64 overflow-hidden mb-0">
                                <img src={Blog1} alt="Breakfast" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute top-6 left-6 flex gap-2">
                                    <span className="bg-[#D48D55] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1">Deserts</span>
                                    <span className="bg-[#D48D55]/90 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1">Salads</span>
                                </div>
                            </div>
                            <div className="bg-[#0B1315] border border-white/10 border-t-0 p-8 hover:bg-[#121E21] transition-colors">
                                <h3 className="text-2xl text-white font-serif mb-4 font-cormorant group-hover:text-[#D48D55] transition-colors">Business Breakfast</h3>
                                <p className="text-gray-400 text-sm font-light leading-relaxed mb-6">
                                    Consectetur adipisicing elit. Soluta, impedit, saepe. Unde minima distinctio officiis amet temporibus, consequuntur dolorem dicta... <span className="text-[#D48D55] text-xs font-bold ml-2">READ MORE</span>
                                </p>
                                <div className="flex items-center justify-between border-t border-white/10 pt-6">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-gray-300"></div>
                                        <span className="text-white text-xs font-bold uppercase tracking-widest">Oleksandr</span>
                                    </div>
                                    <span className="text-gray-500 text-xs">May 1, 2021</span>
                                </div>
                            </div>
                        </div>

                        {/* Blog Card 2 */}
                        <div className="group cursor-pointer">
                            <div className="relative h-64 overflow-hidden mb-0">
                                <img src={Blog2} alt="Pancakes" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute top-6 left-6">
                                    <span className="bg-[#D48D55] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1">Deserts</span>
                                </div>
                            </div>
                            <div className="bg-[#0B1315] border border-white/10 border-t-0 p-8 hover:bg-[#121E21] transition-colors">
                                <h3 className="text-2xl text-white font-serif mb-4 font-cormorant group-hover:text-[#D48D55] transition-colors">Pancakes in Chocolate</h3>
                                <p className="text-gray-400 text-sm font-light leading-relaxed mb-6">
                                    Consectetur adipisicing elit. Soluta, impedit, saepe. Unde minima distinctio officiis amet temporibus, consequuntur dolorem dicta... <span className="text-[#D48D55] text-xs font-bold ml-2">READ MORE</span>
                                </p>
                                <div className="flex items-center justify-between border-t border-white/10 pt-6">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-gray-300"></div>
                                        <span className="text-white text-xs font-bold uppercase tracking-widest">Oleksandr</span>
                                    </div>
                                    <span className="text-gray-500 text-xs">May 1, 2021</span>
                                </div>
                            </div>
                        </div>

                        {/* Blog Card 3 */}
                        <div className="group cursor-pointer">
                            <div className="relative h-64 overflow-hidden mb-0">
                                <img src={Blog3} alt="Burger" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute top-6 left-6">
                                    <span className="bg-[#D48D55] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1">Deserts</span>
                                </div>
                            </div>
                            <div className="bg-[#0B1315] border border-white/10 border-t-0 p-8 hover:bg-[#121E21] transition-colors">
                                <h3 className="text-2xl text-white font-serif mb-4 font-cormorant group-hover:text-[#D48D55] transition-colors">Tuna & Tomatoes</h3>
                                <p className="text-gray-400 text-sm font-light leading-relaxed mb-6">
                                    Consectetur adipisicing elit. Soluta, impedit, saepe. Unde minima distinctio officiis amet temporibus, consequuntur dolorem dicta... <span className="text-[#D48D55] text-xs font-bold ml-2">READ MORE</span>
                                </p>
                                <div className="flex items-center justify-between border-t border-white/10 pt-6">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-gray-300"></div>
                                        <span className="text-white text-xs font-bold uppercase tracking-widest">Oleksandr</span>
                                    </div>
                                    <span className="text-gray-500 text-xs">May 1, 2021</span>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Section Footer */}
                    <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/10 pt-12">
                        <p className="text-gray-400 max-w-xl mb-6 md:mb-0 text-center md:text-left">
                            Read the news of our restaurant, recipes for delicious fears, tips for your home kitchen in our blog!
                        </p>
                        <Link
                            to="blog"
                            className="px-10 py-4 bg-[#D48D55] text-white font-bold uppercase tracking-widest hover:bg-[#c07840] transition-colors rounded-sm text-sm"
                        >
                            All Publications
                        </Link>
                    </div>
                </div>
            </section>
        </div >
    );
};

export default DemoHome;
