import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { restaurantData } from '../../data/restaurantData';

// Import Assets
import pizzaImg from './assets/homepage/pizza.png';
import rollImg from './assets/homepage/roll.png';
import grillImg from './assets/homepage/grill.png';
import chafImg from './assets/homepage/hom/chaf.png';
import llogoImg from './assets/homepage/hom/llogo.png';
import itemImg from './assets/next/item.png';
import bgImg from './assets/next/bg.png';
import foodImg from './assets/next/food.png';
import recipeImg from './assets/next/g.png';
import bookBgImg from './assets/next/bbgg.png';
import photosImg from './assets/next/photos.png';

const DemoHome = () => {
    const demo = restaurantData[6];
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        {
            id: 1,
            image: pizzaImg,
            title: "Delicious Beef Shawarma",
            subtitle: "Dorem Ipsum is simply dummy of the printing and typesetting 's standard dummy when."
        },
        {
            id: 2,
            image: rollImg,
            title: "Grilled Beef Shawarma",
            subtitle: "Dorem Ipsum is simply dummy of the printing and typesetting 's standard dummy when."
        },
        {
            id: 3,
            image: grillImg,
            title: "Leeds Red Chilli Restaurant",
            subtitle: "Dorem Ipsum is simply dummy of the printing and typesetting 's standard dummy when."
        }
    ];

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    useEffect(() => {
        const timer = setInterval(() => {
            nextSlide();
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="font-sans">
            {/* Hero Section */}
            <section className="relative h-screen w-full overflow-hidden bg-black">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentSlide}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1 }}
                        className="absolute inset-0"
                    >
                        {/* Background Image */}
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{ backgroundImage: `url(${slides[currentSlide].image})` }}
                        >
                            {/* Dark Overlay */}
                            <div className="absolute inset-0 bg-black/60"></div>
                        </div>

                        {/* Content */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 max-w-7xl mx-auto">
                            <motion.h2
                                initial={{ y: 50, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
                                className="text-white text-3xl md:text-5xl lg:text-6xl font-extrabold uppercase tracking-widest mb-6 drop-shadow-2xl leading-none"
                            >
                                {slides[currentSlide].title}
                            </motion.h2>

                            <motion.p
                                initial={{ y: 30, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.5, duration: 0.8 }}
                                className="text-gray-200 text-lg md:text-2xl max-w-3xl font-serif mb-12 drop-shadow-md"
                            >
                                {slides[currentSlide].subtitle}
                            </motion.p>

                            <motion.div
                                initial={{ y: 30, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.7 }}
                            >
                                <Link
                                    to="menu"
                                    className="inline-block px-10 py-4 border-2 border-white text-white font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105"
                                >
                                    Order Now
                                </Link>
                            </motion.div>
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Navigation Arrows */}
                <button
                    onClick={prevSlide}
                    className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 p-4 rounded-full bg-black/20 text-white hover:bg-black/50 backdrop-blur-sm border border-white/10 transition-all z-20 hidden md:block hover:scale-110"
                >
                    <ChevronLeft size={32} />
                </button>
                <button
                    onClick={nextSlide}
                    className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 p-4 rounded-full bg-black/20 text-white hover:bg-black/50 backdrop-blur-sm border border-white/10 transition-all z-20 hidden md:block hover:scale-110"
                >
                    <ChevronRight size={32} />
                </button>

                {/* Dots Indicators */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
                    {slides.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => setCurrentSlide(idx)}
                            className={`w-3 h-3 rounded-full transition-all duration-300 ${currentSlide === idx ? 'bg-white scale-125' : 'bg-white/40 hover:bg-white/60'
                                }`}
                        />
                    ))}
                </div>
            </section>

            {/* Chef Section */}
            <section className="py-24 px-4 bg-white relative overflow-hidden">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {/* Left: Chef Image */}
                    <div className="relative">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="bg-white p-4 shadow-xl rotate-3 inline-block border-[10px] border-white"
                        >
                            <img
                                src={chafImg}
                                alt="Our Chef"
                                className="w-full max-w-md h-auto object-cover"
                            />
                        </motion.div>
                    </div>

                    {/* Right: Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <h2 className="text-4xl md:text-5xl font-extrabold text-[#1a1a1a] mb-2 leading-tight">
                            Red <span className="text-red-600">Chili</span>
                        </h2>
                        <h3 className="text-3xl md:text-4xl font-extrabold text-[#1a1a1a] mb-6 leading-tight">
                            For Getting Real Taste
                        </h3>

                        <p className="tracking-[0.4em] text-gray-400 uppercase text-sm font-bold mb-6">
                            Discover Our Food
                        </p>

                        <div className="w-12 h-1 bg-red-600 mb-8"></div>

                        <p className="text-gray-500 font-serif leading-8 mb-10 text-lg">
                            Morbi ut sapien scelerisque, fermentum ex ultrices, bibendum lacus. Aliquam id consequat ex. Integer luctus tellus at rutrum maximus. Quisque lacinia blandit quam rhoncus vulputate vulputate fermentum.
                        </p>

                        <Link
                            to="about"
                            className="inline-flex items-center gap-2 border-2 border-red-600 text-red-600 px-8 py-3 font-bold uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all duration-300"
                        >
                            Read More <ArrowRight size={18} />
                        </Link>

                        {/* Floating Icon Background */}
                        <div className="absolute -bottom-10 right-0 opacity-100 pointer-events-none">
                            <img src={llogoImg} alt="Watermark" className="w-48 h-auto" />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Special Dishes Section */}
            <section className="relative py-24 px-4 bg-fixed bg-cover bg-center" style={{ backgroundImage: `url(${bgImg})` }}>
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/60"></div>

                <div className="relative z-10 max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <motion.h2
                            initial={{ opacity: 0, y: -20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-extrabold text-white uppercase mb-4 tracking-tighter"
                        >
                            Special Dishes Today
                        </motion.h2>
                        <div className="flex items-center justify-center gap-4">
                            <div className="h-px bg-gray-500 w-12 md:w-24"></div>
                            <span className="text-red-600 font-bold tracking-[0.2em] uppercase text-sm md:text-base">Let's Discover Food</span>
                            <div className="h-px bg-gray-500 w-12 md:w-24"></div>
                        </div>
                    </div>

                    {/* Carousel/Grid (Visual Only) */}
                    <div className="relative px-0 md:px-12">
                        {/* Nav Buttons (Visual) */}
                        <button className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 border border-red-600 items-center justify-center text-red-600 hover:bg-red-600 hover:text-white transition-colors">
                            <ChevronLeft size={20} />
                        </button>
                        <button className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 border border-red-600 items-center justify-center text-red-600 hover:bg-red-600 hover:text-white transition-colors">
                            <ChevronRight size={20} />
                        </button>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {[1, 2, 3, 4].map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="text-center group"
                                >
                                    {/* Image with Price */}
                                    <div className="relative mb-6 inline-block">
                                        <div className="w-48 h-48 md:w-56 md:h-56 bg-white rounded-full flex items-center justify-center mx-auto relative z-10 p-2">
                                            <img src={itemImg} alt="Menu Item" className="w-full h-full object-contain rounded-full" />
                                        </div>
                                        {/* Price Tag */}
                                        <div className="absolute top-0 right-0 bg-red-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm shadow-lg z-20 border-2 border-white">
                                            $20
                                        </div>
                                    </div>

                                    <h3 className="text-white font-bold text-xl uppercase mb-3 group-hover:text-red-600 transition-colors">Menu Title Here</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed mb-6 px-4">
                                        A cup of tea brings to you serene beauty stant plantations.
                                    </p>

                                    <button className="inline-block border border-red-600 text-white px-8 py-2 text-sm font-bold uppercase tracking-wider hover:bg-red-600 transition-all">
                                        Details
                                    </button>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Tasty Menu Section */}
            <section className="py-24 px-4 bg-[#E31E24] relative overflow-hidden">
                {/* Background Pattern (CSS Pattern for simplicity if no image) */}
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

                <div className="max-w-6xl mx-auto relative z-10">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <motion.h2
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-6xl font-extrabold text-white uppercase mb-4 tracking-tight drop-shadow-md"
                        >
                            Tasty Menu Today
                        </motion.h2>
                        <div className="flex items-center justify-center gap-4">
                            <div className="h-0.5 bg-white w-16 opacity-50"></div>
                            <span className="text-white font-bold tracking-[0.3em] uppercase text-sm">Chef Selection</span>
                            <div className="h-0.5 bg-white w-16 opacity-50"></div>
                        </div>
                    </div>

                    {/* Menu Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-white p-6 md:p-12 rounded-sm shadow-2xl"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 relative">
                            {/* Vertical Divider for Desktop */}
                            <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-px bg-gray-200 -translate-x-1/2"></div>

                            {/* Lunch Menu */}
                            <div>
                                <h3 className="text-center text-3xl font-extrabold text-gray-800 uppercase mb-4">Lunch Menu</h3>
                                <div className="w-24 h-1 bg-red-600 mx-auto mb-10"></div>

                                <div className="space-y-8">
                                    {[1, 2, 3, 4, 5].map((item) => (
                                        <div key={item} className="flex items-center gap-4 group cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
                                            {/* Image */}
                                            <div className="w-20 h-20 rounded-full border-2 border-gray-100 p-1 shrink-0 bg-white">
                                                <img src={foodImg} alt="Food Item" className="w-full h-full object-cover rounded-full" />
                                            </div>
                                            {/* Content */}
                                            <div className="flex-grow">
                                                <div className="flex justify-between items-baseline border-b border-dashed border-gray-300 pb-1 mb-1">
                                                    <h4 className="font-bold text-gray-800 text-lg group-hover:text-red-600 transition-colors">Menu Title Here</h4>
                                                    <span className="font-bold text-red-600 text-lg">$12</span>
                                                </div>
                                                <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">
                                                    We create, make and serve fresho
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Dinner Menu */}
                            <div>
                                <h3 className="text-center text-3xl font-extrabold text-gray-800 uppercase mb-4">Dinner Menu</h3>
                                <div className="w-24 h-1 bg-red-600 mx-auto mb-10"></div>

                                <div className="space-y-8">
                                    {[1, 2, 3, 4, 5].map((item) => (
                                        <div key={item} className="flex items-center gap-4 group cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
                                            {/* Image */}
                                            <div className="w-20 h-20 rounded-full border-2 border-gray-100 p-1 shrink-0 bg-white">
                                                <img src={foodImg} alt="Food Item" className="w-full h-full object-cover rounded-full" />
                                            </div>
                                            {/* Content */}
                                            <div className="flex-grow">
                                                <div className="flex justify-between items-baseline border-b border-dashed border-gray-300 pb-1 mb-1">
                                                    <h4 className="font-bold text-gray-800 text-lg group-hover:text-red-600 transition-colors">Menu Title Here</h4>
                                                    <span className="font-bold text-red-600 text-lg">$20</span>
                                                </div>
                                                <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">
                                                    We create, make and serve fresho
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
            {/* Recipe of the Day Section */}
            <section className="py-24 px-4 bg-white relative">
                <div className="max-w-6xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <motion.h2
                            initial={{ opacity: 0, y: -20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-extrabold text-[#1a1a1a] uppercase mb-4 tracking-tighter"
                        >
                            Recipe of the Day
                        </motion.h2>
                        <div className="flex items-center justify-center gap-4">
                            <div className="h-px bg-gray-500 w-12 md:w-24"></div>
                            <span className="text-red-600 font-bold tracking-[0.2em] uppercase text-sm md:text-base">Chef Unique Recipes</span>
                            <div className="h-px bg-gray-500 w-12 md:w-24"></div>
                        </div>
                    </div>

                    {/* Book Layout */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col md:flex-row gap-8 relative items-stretch"
                    >
                        {/* Book Rings (Visual for Desktop) */}
                        <div className="hidden md:flex flex-col justify-center gap-12 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 h-3/4">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="w-16 h-4 bg-gray-300 rounded-full shadow-inner border border-gray-400"></div>
                            ))}
                        </div>

                        {/* Left Page (Text) */}
                        <div className="flex-1 bg-white border-4 border-red-600 p-2 md:p-4 shadow-xl relative z-10">
                            <div className="h-full bg-slate-50 p-8 md:p-12 flex flex-col items-center text-center justify-center border border-gray-100">
                                <h3 className="text-3xl font-extrabold text-[#1a1a1a] mb-6">Soft Chicken Kabab</h3>
                                <div className="w-12 h-1 bg-red-600 mb-8"></div>

                                <p className="text-gray-500 leading-relaxed mb-10 font-serif">
                                    A wonderful serenity has taken possession of my entire soul, like these sweet mornings of spring which I enjoy with my whole heart. A wonderful serenity has taken possession of my entire soul, like these sweet mornings.
                                </p>

                                <div className="flex justify-center gap-6 mb-12">
                                    <div className="w-24 h-24 bg-white rounded-full shadow-lg flex flex-col items-center justify-center border border-gray-100 p-2">
                                        <div className="text-red-600 text-xl mb-1">⏰</div>
                                        <span className="text-[10px] text-gray-500 uppercase font-bold">Preparation</span>
                                        <span className="text-xs font-bold text-gray-800">15 Mins</span>
                                    </div>
                                    <div className="w-24 h-24 bg-white rounded-full shadow-lg flex flex-col items-center justify-center border border-gray-100 p-2">
                                        <div className="text-red-600 text-xl mb-1">🍳</div>
                                        <span className="text-[10px] text-gray-500 uppercase font-bold">Cooking</span>
                                        <span className="text-xs font-bold text-gray-800">15 Mins</span>
                                    </div>
                                    <div className="w-24 h-24 bg-white rounded-full shadow-lg flex flex-col items-center justify-center border border-gray-100 p-2">
                                        <div className="text-red-600 text-xl mb-1">🍽️</div>
                                        <span className="text-[10px] text-gray-500 uppercase font-bold">Serving</span>
                                        <span className="text-xs font-bold text-gray-800">15 Mins</span>
                                    </div>
                                </div>

                                <div className="flex justify-center gap-8 text-sm font-bold text-gray-600">
                                    <span className="flex items-center gap-2"><span className="text-red-600 text-lg">👥</span> Serving: 20</span>
                                    <span className="flex items-center gap-2"><span className="text-red-600 text-lg">👍</span> Happy Customer: 150</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Page (Image) */}
                        <div className="flex-1 bg-white border-4 border-red-600 p-2 md:p-4 shadow-xl relative z-10">
                            <div className="h-full w-full relative">
                                <img src={recipeImg} alt="Recipe" className="w-full h-full object-cover border border-gray-200" />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
            {/* Book A Table Section */}
            <section className="relative py-24 px-4 bg-cover bg-center bg-fixed" style={{ backgroundImage: `url(${bookBgImg})` }}>
                <div className="absolute inset-0 bg-black/70"></div>
                <div className="relative z-10 max-w-6xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <motion.h2
                            initial={{ opacity: 0, y: -20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-6xl font-extrabold text-white uppercase mb-4 tracking-tighter"
                        >
                            Book A Table
                        </motion.h2>
                        <div className="flex items-center justify-center gap-4 mb-6">
                            <div className="h-px bg-gray-500 w-12 md:w-24"></div>
                            <span className="text-red-600 font-bold tracking-[0.2em] uppercase text-sm md:text-base">Reserved Your Table</span>
                            <div className="h-px bg-gray-500 w-12 md:w-24"></div>
                        </div>
                        <p className="text-white font-bold uppercase tracking-widest text-sm md:text-base">
                            Opening Hour 8:00 AM - 10:00 PM Every Day On Week.
                        </p>
                    </div>

                    {/* Form */}
                    <motion.form
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-transparent"
                    >
                        {/* Top Row */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                            <input
                                type="text"
                                placeholder="Name"
                                className="w-full bg-transparent border border-gray-500 text-white p-4 placeholder-gray-400 focus:border-white outline-none transition-colors"
                            />
                            <input
                                type="email"
                                placeholder="E-mail"
                                className="w-full bg-transparent border border-gray-500 text-white p-4 placeholder-gray-400 focus:border-white outline-none transition-colors"
                            />
                            <input
                                type="tel"
                                placeholder="Phone"
                                className="w-full bg-transparent border border-gray-500 text-white p-4 placeholder-gray-400 focus:border-white outline-none transition-colors"
                            />
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Date"
                                    onFocus={(e) => e.target.type = 'date'}
                                    onBlur={(e) => e.target.type = 'text'}
                                    className="w-full bg-transparent border border-gray-500 text-white p-4 placeholder-gray-400 focus:border-white outline-none transition-colors"
                                />
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-red-600 pointer-events-none">📅</span>
                            </div>
                        </div>

                        {/* Bottom Row */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Time"
                                    onFocus={(e) => e.target.type = 'time'}
                                    onBlur={(e) => e.target.type = 'text'}
                                    className="w-full bg-transparent border border-gray-500 text-white p-4 placeholder-gray-400 focus:border-white outline-none transition-colors"
                                />
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-red-600 pointer-events-none">⏰</span>
                            </div>

                            <div className="lg:col-span-2">
                                <input
                                    type="text"
                                    placeholder="Message"
                                    className="w-full bg-transparent border border-gray-500 text-white p-4 placeholder-gray-400 focus:border-white outline-none transition-colors"
                                />
                            </div>

                            <button className="w-full bg-white text-black font-extrabold uppercase tracking-widest p-4 hover:bg-red-600 hover:text-white transition-all duration-300">
                                Book A Table
                            </button>
                        </div>
                    </motion.form>
                </div>
            </section>
            {/* Client Reviews Section */}
            <section className="mx-auto w-full relative">
                <div className="flex flex-col md:flex-row h-auto md:h-[600px]">
                    {/* Left: Image Side */}
                    <div className="w-full md:w-1/2 h-[400px] md:h-full relative">
                        <img
                            src={photosImg}
                            alt="Dining Experience"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Right: Reviews Side */}
                    <div className="w-full md:w-1/2 bg-[#E31E24] p-12 md:p-20 relative overflow-hidden flex flex-col justify-center">
                        {/* Background Pattern */}
                        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

                        <div className="relative z-10">
                            <h2 className="text-4xl md:text-5xl font-extrabold text-white uppercase mb-2 tracking-tighter">
                                Client Reviews
                            </h2>
                            <p className="text-white text-lg font-medium mb-12">What Client Say</p>

                            <div className="space-y-10">
                                {/* Review Item 1 */}
                                <div className="flex gap-6">
                                    <div className="relative shrink-0">
                                        <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white">
                                            {/* Logic to crop/show user face from a sprite or just placeholders if specific user images aren't separate. 
                                                Using a placeholder approach here as we only have one 'photos.png'. 
                                                Ideally, user avatars would be separate images. */}
                                            <div className="w-full h-full bg-gray-300"></div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between items-center mb-2">
                                            <h4 className="text-white font-bold text-xl uppercase">Daina Rose</h4>
                                            <div className="flex gap-1 text-yellow-400 text-sm">★★★★★</div>
                                        </div>
                                        <div className="w-12 h-1 bg-black/20 mb-3"></div>
                                        <p className="text-white/90 text-sm leading-relaxed">
                                            Atetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                                        </p>
                                    </div>
                                </div>

                                {/* Review Item 2 */}
                                <div className="flex gap-6">
                                    <div className="relative shrink-0">
                                        <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white">
                                            <div className="w-full h-full bg-gray-300"></div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between items-center mb-2">
                                            <h4 className="text-white font-bold text-xl uppercase">Daina Rose</h4>
                                            <div className="flex gap-1 text-yellow-400 text-sm">★★★★★</div>
                                        </div>
                                        <div className="w-12 h-1 bg-black/20 mb-3"></div>
                                        <p className="text-white/90 text-sm leading-relaxed">
                                            Atetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Dots */}
                            <div className="flex gap-3 mt-12">
                                <button className="w-3 h-3 rounded-full bg-black"></button>
                                <button className="w-3 h-3 rounded-full bg-white/50 hover:bg-white"></button>
                                <button className="w-3 h-3 rounded-full bg-white/50 hover:bg-white"></button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Footer Section */}
            <footer className="bg-[#111111] text-white py-16 px-4">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
                    {/* Column 1: About Cafe */}
                    <div>
                        <h3 className="text-2xl font-extrabold uppercase mb-2">About Cafe</h3>
                        <div className="w-8 h-1 bg-red-600 mb-8"></div>
                        <p className="text-gray-400 leading-relaxed mb-8 text-sm">
                            We aim to home-produce as much as possible for the best quality, and to reduce food mcious cakes, traditional Devon soups, sauces and accompanimentsion. We aim to home-produce as much as possible for the best quality, and to reduce food mcious cakes.
                        </p>
                        <div className="flex gap-3">
                            {['facebook', 'twitter', 'linkedin', 'pinterest', 'rss'].map((social) => (
                                <a key={social} href="#" className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center hover:bg-white hover:text-red-600 transition-colors">
                                    <i className={`fab fa-${social} text-lg`}></i> {/* Using generic icon logic or lucide if preferred, sticking to simple circles for visual match currently, assuming fontawesome or similar might be needed for specific brand icons, but will stick to lucide for safety if no FA */}
                                    {social === 'facebook' && <span className="font-bold">f</span>}
                                    {social === 'twitter' && <span className="font-bold">t</span>}
                                    {social === 'linkedin' && <span className="font-bold">in</span>}
                                    {social === 'pinterest' && <span className="font-bold">p</span>}
                                    {social === 'rss' && <span className="font-bold">r</span>}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Column 2: Blog Posts */}
                    <div>
                        <h3 className="text-2xl font-extrabold uppercase mb-2">Blog Posts</h3>
                        <div className="w-8 h-1 bg-red-600 mb-8"></div>
                        <div className="space-y-6">
                            {[1, 2, 3].map((post, idx) => (
                                <div key={idx} className="flex gap-4 group cursor-pointer">
                                    <div className="w-20 h-20 shrink-0 overflow-hidden rounded-md">
                                        <img src={foodImg} alt="Blog Post" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white leading-tight mb-2 group-hover:text-red-600 transition-colors">
                                            Beef Burger Daily Special Foods That
                                        </h4>
                                        <p className="text-red-600 text-xs font-bold">20 Aug, 2016</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Column 3: Opening Hours */}
                    <div>
                        <h3 className="text-2xl font-extrabold uppercase mb-2">Opening Hours</h3>
                        <div className="w-8 h-1 bg-red-600 mb-8"></div>
                        <div className="space-y-4 text-sm">
                            <div className="flex justify-between border-b border-gray-800 pb-2">
                                <span className="text-gray-300">Monday</span>
                                <span className="text-gray-400">5pm - 11pm</span>
                            </div>
                            <div className="flex justify-between border-b border-gray-800 pb-2">
                                <span className="text-gray-300">Tuesday</span>
                                <span className="text-gray-400">5pm - 11pm</span>
                            </div>
                            <div className="flex justify-between border-b border-gray-800 pb-2">
                                <span className="text-gray-300">Wednesday</span>
                                <span className="text-red-600 font-bold">Closed</span>
                            </div>
                            <div className="flex justify-between border-b border-gray-800 pb-2">
                                <span className="text-gray-300">Thursday</span>
                                <span className="text-gray-400">5pm - Midnight</span>
                            </div>
                            <div className="flex justify-between border-b border-gray-800 pb-2">
                                <span className="text-gray-300">Friday</span>
                                <span className="text-gray-400">4:30pm - Midnight</span>
                            </div>
                            <div className="flex justify-between border-b border-gray-800 pb-2">
                                <span className="text-gray-300">Saturday</span>
                                <span className="text-gray-400">5pm - 11pm</span>
                            </div>
                            <div className="flex justify-between border-b border-gray-800 pb-2">
                                <span className="text-gray-300">Sunday</span>
                                <span className="text-gray-400">5pm - 11pm</span>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default DemoHome;
