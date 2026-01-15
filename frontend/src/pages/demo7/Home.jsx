import { restaurantData } from '../../data/restaurantData';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Assets
import logoImg from './assets/logo.png';
import hero1 from './assets/home/hero photo/imgi_8_anima-visual-XaLh3Nakkz4-unsplash.png';
import hero2 from './assets/home/hero photo/imgi_9_paul-einerhand-D3O4wRPbIyE-unsplash.png';
import hero3 from './assets/home/hero photo/imgi_10_katie-musial-TbgRGRSwlNo-unsplash.png';
import hero4 from './assets/home/hero photo/imgi_11_mike-bergmann-tHjXXy1kk_Q-unsplash.png';
import storyImg from './assets/jj/imgi_13_img-21-2.png';
import menuImg from './assets/jj/imgi_14_img-24.png';
import recoBg from './assets/bh/lllllllll.png';
import eventImg from './assets/gg/aaaa (2).png';
import expImg from './assets/gg/aaaa (1).png';

const DemoHome = () => {
    const demo = restaurantData[7];
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [hero1, hero2, hero3, hero4];

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    useEffect(() => {
        const timer = setInterval(() => {
            nextSlide();
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="font-sans">
            {/* Hero Section */}
            <section className="relative h-screen w-full overflow-hidden bg-black">
                <AnimatePresence initial={false}>
                    <motion.div
                        key={currentSlide}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 2.0, ease: "easeInOut" }}
                        className="absolute inset-0 z-0"
                    >
                        {/* Background Image */}
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{ backgroundImage: `url(${slides[currentSlide]})` }}
                        >
                            {/* Dark Overlay */}
                            <div className="absolute inset-0 bg-black/40"></div>
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-20">
                    {/* Logo/Brand Area */}
                    <motion.div
                        initial={{ y: -50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="mb-8 md:mb-12 flex flex-col items-center"
                    >
                        <img src={logoImg} alt="Patio Time" className="h-16 md:h-24 w-auto mb-2 opacity-90" />

                        {/* If logo image contains the text, we might not need this text, but adding it just in case or for accessibility/SEO if the image is icon only. 
                            Looking at the design, the logo seems to be the cursive 'Patio Time'. 
                            I'll assume the logo image has the text. 
                            But I'll add the subtitle text below it.
                        */}
                    </motion.div>

                    {/* Main Headline */}
                    <motion.h1
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-white text-3xl md:text-5xl lg:text-6xl font-serif tracking-wide leading-tight mb-12 drop-shadow-lg max-w-5xl mx-auto"
                    >
                        {/* Reduced from 4xl/7xl/8xl to 3xl/5xl/6xl */}
                        FRESH FROM THE SEA <br /> TO YOUR TABLE
                    </motion.h1>

                    {/* Buttons */}
                    <motion.div
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-col md:flex-row gap-6"
                    >
                        <Link
                            to="menu"
                            className="bg-white text-gray-900 px-10 py-4 font-bold uppercase tracking-widest text-sm hover:bg-gray-200 transition-colors border border-white"
                        >
                            View Menus
                        </Link>
                        <Link
                            to="book"
                            className="bg-transparent text-white border border-white px-10 py-4 font-bold uppercase tracking-widest text-sm hover:bg-white hover:text-gray-900 transition-colors"
                        >
                            Find A Table
                        </Link>
                    </motion.div>
                </div>

                {/* Find A Table Top Right Button */}
                <div className="absolute top-8 right-8 z-30 hidden md:block">
                    <Link
                        to="book"
                        className="bg-transparent text-white border border-white px-8 py-3 font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-gray-900 transition-colors"
                    >
                        Find A Table
                    </Link>
                </div>
            </section>

            {/* Philosophy Section */}
            <section className="bg-white py-24 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.h4
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-[#1B365D] uppercase tracking-[0.2em] font-bold text-sm md:text-base mb-6"
                    >
                        Patio Time Seafood Philosophy
                    </motion.h4>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-[#0A2239] text-5xl md:text-7xl font-serif mb-10"
                    >
                        FRESH & LOCAL
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-slate-600 text-lg md:text-xl leading-relaxed mb-12 max-w-2xl mx-auto"
                    >
                        We serve only the freshest catches from waters. Seafood is our passion, freshness is our mission, and quality is our commitment.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        <Link
                            to="about"
                            className="inline-block border border-[#1B365D] text-[#1B365D] px-10 py-4 font-bold uppercase tracking-widest text-sm hover:bg-[#1B365D] hover:text-white transition-all duration-300"
                        >
                            Discover More
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Our Story Section */}
            <section className="bg-white">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="h-[600px] md:h-auto overflow-hidden"
                    >
                        <img src={storyImg} alt="Fresh Fish" className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
                    </motion.div>

                    {/* Content Side */}
                    <div className="flex items-center p-12 md:p-24 bg-white">
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h4 className="text-[#1B365D] uppercase tracking-[0.2em] font-bold text-xs mb-4">About Patiotime Seafood</h4>
                            <h2 className="text-[#0A2239] text-5xl font-serif mb-8">OUR STORY</h2>

                            <p className="text-slate-600 leading-relaxed mb-6">
                                Food is the foundation of true happiness. Lorem ipsum dolor sit amet, consectetuer adipiscing elit aenean commodo.
                            </p>
                            <p className="text-slate-600 leading-relaxed mb-10">
                                We see our customers as invited guests to a party, and we are the hosts. It's our job every day to make every important aspect of the customer experience a little bit better. Donec quam felis, ultricies nec, pellentesque eu.
                            </p>

                            <Link
                                to="about"
                                className="inline-block border border-[#1B365D] text-[#1B365D] px-8 py-3 font-bold uppercase tracking-widest text-xs hover:bg-[#1B365D] hover:text-white transition-all duration-300"
                            >
                                Discover More
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Our Menu Section */}
            <section className="bg-white">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    {/* Content Side (Left on Desktop) */}
                    <div className="flex items-center p-12 md:p-24 bg-white order-2 md:order-1">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="w-full"
                        >
                            <h4 className="text-[#1B365D] uppercase tracking-[0.2em] font-bold text-xs mb-4">We Serve Freshest Catches</h4>
                            <h2 className="text-[#0A2239] text-5xl font-serif mb-8">OUR MENU</h2>

                            <p className="text-slate-600 leading-relaxed mb-12">
                                The best of local produce, fish and seafood caught off the South West coast. Our menus change twice daily depending on what the fishermen have brought in to us.
                            </p>

                            <div className="space-y-6">
                                <Link to="menu" className="group flex items-center justify-between border-b border-gray-200 pb-4">
                                    <div className="flex items-center gap-4">
                                        <span className="text-xs text-slate-400 font-serif">I.</span>
                                        <span className="text-2xl font-serif text-[#0A2239] group-hover:text-[#1B365D] transition-colors">À la Carte Menu</span>
                                    </div>
                                </Link>
                                <Link to="tasting-menu" className="group flex items-center justify-between border-b border-gray-200 pb-4">
                                    <div className="flex items-center gap-4">
                                        <span className="text-xs text-slate-400 font-serif">II.</span>
                                        <span className="text-2xl font-serif text-[#0A2239] group-hover:text-[#1B365D] transition-colors">Tasting Menu</span>
                                    </div>
                                </Link>
                                <Link to="wine-list" className="group flex items-center justify-between border-b border-gray-200 pb-4">
                                    <div className="flex items-center gap-4">
                                        <span className="text-xs text-slate-400 font-serif">III.</span>
                                        <span className="text-2xl font-serif text-[#0A2239] group-hover:text-[#1B365D] transition-colors">Wine List</span>
                                    </div>
                                </Link>
                            </div>
                        </motion.div>
                    </div>

                    {/* Image Side (Right on Desktop) */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="h-[600px] md:h-auto overflow-hidden order-1 md:order-2"
                    >
                        <img src={menuImg} alt="Seafood Dish" className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
                    </motion.div>
                </div>
            </section>

            {/* Recommendations Section */}
            <section className="relative py-24 md:py-32 px-4 bg-fixed bg-cover bg-center" style={{ backgroundImage: `url(${recoBg})` }}>
                <div className="max-w-7xl mx-auto flex justify-end">
                    <div className="bg-white p-12 md:p-16 w-full max-w-xl shadow-2xl relative">
                        {/* Decorative subtle background detail if needed, simple white for now */}

                        <div className="text-center mb-12">
                            <h4 className="text-[#1B365D] uppercase tracking-[0.2em] font-bold text-xs mb-4">Recommendations</h4>
                            <h2 className="text-[#0A2239] text-3xl md:text-4xl font-serif">SELECTED MENUS</h2>
                        </div>

                        <div className="space-y-8">
                            {/* Item 1 */}
                            <div className="group">
                                <div className="flex justify-between items-baseline mb-2">
                                    <h3 className="text-xl font-serif text-[#0A2239]">Seafood Curry</h3>
                                    <div className="flex-grow mx-4 border-b border-gray-200"></div>
                                    <span className="text-xl font-serif text-[#0A2239]">$39</span>
                                </div>
                                <p className="text-sm text-slate-500">Mixed prawns, Mussels, Calamari and Fish</p>
                            </div>

                            {/* Item 2 */}
                            <div className="group">
                                <div className="flex justify-between items-baseline mb-2">
                                    <h3 className="text-xl font-serif text-[#0A2239]">Grilled Barramundi</h3>
                                    <div className="flex-grow mx-4 border-b border-gray-200"></div>
                                    <span className="text-xl font-serif text-[#0A2239]">$39</span>
                                </div>
                                <p className="text-sm text-slate-500">Potato, Rocket, Garnished with Picked Ginger</p>
                            </div>

                            {/* Item 3 */}
                            <div className="group">
                                <div className="flex justify-between items-baseline mb-2">
                                    <h3 className="text-xl font-serif text-[#0A2239]">Lobster</h3>
                                    <div className="flex-grow mx-4 border-b border-gray-200"></div>
                                    <span className="text-xl font-serif text-[#0A2239]">$58</span>
                                </div>
                                <p className="text-sm text-slate-500">Whole Fresh Western Australia Lobster</p>
                            </div>

                            {/* Item 4 */}
                            <div className="group">
                                <div className="flex justify-between items-baseline mb-2">
                                    <h3 className="text-xl font-serif text-[#0A2239]">Seafood Platter</h3>
                                    <div className="flex-grow mx-4 border-b border-gray-200"></div>
                                    <span className="text-xl font-serif text-[#0A2239]">$99</span>
                                </div>
                                <p className="text-sm text-slate-500">Crab, Mussels, Prawns, Served Chilled</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Events & Functions Section */}
            <section className="bg-white">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    {/* Content Side (Left on Desktop) */}
                    <div className="flex items-center p-12 md:p-24 bg-white order-2 md:order-1">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="w-full"
                        >
                            <h4 className="text-[#1B365D] uppercase tracking-[0.2em] font-bold text-xs mb-4">An Ideal Private Event Venue</h4>
                            <h2 className="text-[#0A2239] text-5xl font-serif mb-8">EVENTS & <br />FUNCTIONS</h2>

                            <p className="text-slate-600 leading-relaxed mb-12">
                                Patio Time is the perfect place for your next event or function. Celebrate at one of Australia's most awarded restaurants. Whether it's a cocktail party, intimate wedding, corporate event, sit down lunch or dinner we can accommodate all your function needs.
                            </p>

                            <div className="space-y-6">
                                <div className="group flex items-center gap-4 border-b border-gray-200 pb-4 cursor-pointer">
                                    <span className="text-xs text-slate-400 font-serif">I.</span>
                                    <span className="text-2xl font-serif text-[#0A2239] group-hover:text-[#1B365D] transition-colors">Private Dining Room</span>
                                </div>
                                <div className="group flex items-center gap-4 border-b border-gray-200 pb-4 cursor-pointer">
                                    <span className="text-xs text-slate-400 font-serif">II.</span>
                                    <span className="text-2xl font-serif text-[#0A2239] group-hover:text-[#1B365D] transition-colors">Functions Package</span>
                                </div>
                                <div className="group flex items-center gap-4 border-b border-gray-200 pb-4 cursor-pointer">
                                    <span className="text-xs text-slate-400 font-serif">III.</span>
                                    <span className="text-2xl font-serif text-[#0A2239] group-hover:text-[#1B365D] transition-colors">Beverage Package</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Image Side (Right on Desktop) */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="h-[600px] md:h-auto overflow-hidden order-1 md:order-2"
                    >
                        <img src={eventImg} alt="Events and Functions" className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
                    </motion.div>
                </div>
            </section>

            {/* Experience Section */}
            <section className="bg-white">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    {/* Image Side (Left on Desktop) */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="h-[600px] md:h-auto overflow-hidden"
                    >
                        <img src={expImg} alt="Dining Experience" className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
                    </motion.div>

                    {/* Content Side (Right on Desktop) */}
                    <div className="flex items-center p-12 md:p-24 bg-white">
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h4 className="text-[#1B365D] uppercase tracking-[0.2em] font-bold text-xs mb-4">Fabulous Taste Journey</h4>
                            <h2 className="text-[#0A2239] text-5xl font-serif mb-8">EXPERIENCE</h2>

                            <p className="text-slate-600 leading-relaxed mb-6">
                                Simple and balanced. Alexander Petillo brings together flavors and specialties from Italy and beyond to create his own culinary world, full of surprising artistry.
                            </p>
                            <p className="text-slate-600 leading-relaxed mb-10 italic">
                                "I traveled all over the world, feeling and learning the authenticity of each local speciality food. I benefit a lot from working with other chefs and restaurants."
                            </p>

                            <Link
                                to="about"
                                className="inline-block border border-[#1B365D] text-[#1B365D] px-8 py-3 font-bold uppercase tracking-widest text-xs hover:bg-[#1B365D] hover:text-white transition-all duration-300"
                            >
                                Discover More
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default DemoHome;
