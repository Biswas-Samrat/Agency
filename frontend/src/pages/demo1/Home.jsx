import { restaurantData } from '../../data/restaurantData';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Clock, Award, Truck, Smile } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

// Import Hero Images
import hero1 from './assets/Home page/hero.png';
import hero2 from './assets/Home page/hero2.png';
import hero3 from './assets/Home page/hero3.png';

// Import Food Images for What Eats Today
import burger from './assets/Home page/eattoday/burgrt.png';
import friedChicken from './assets/Home page/eattoday/Fried chicken.png';
import drinks from './assets/Home page/eattoday/drinks.png';
import salad from './assets/Home page/eattoday/salad.png';
import sandwich from './assets/Home page/eattoday/sandwitch.png';
import appetizer from './assets/Home page/eattoday/apatizer.png';

// Import Combo Images
import burgerCombo from './assets/Home page/combo/Big Burger combo.png';
import chickenCombo from './assets/Home page/combo/Friead chicken and cake combo.png';

const DemoHome = () => {
    const demo = restaurantData[1];
    const heroImages = [hero1, hero2, hero3];
    const [page, setPage] = useState([0, 0]);
    const [currentImageIndex, direction] = page;
    const [reviewIndex, setReviewIndex] = useState(0);

    const reviews = [
        { name: "Sarah Johnson", role: "Food Critic", text: "The best Italian food I've had in years! The atmosphere is stunning and the service is impeccable." },
        { name: "Michael Chen", role: "Regular Customer", text: "I come here every week for the pasta. It never disappoints. Highly recommended for date nights!" },
        { name: "Emily Davis", role: "Chef", text: "You can taste the quality in every bite. Authentic flavors and beautiful presentation." },
        { name: "David Wilson", role: "Food Blogger", text: "A hidden gem! The special combos are amazing value for money. 5 stars!" }
    ];

    // Auto-rotate reviews
    useEffect(() => {
        const interval = setInterval(() => {
            setReviewIndex((prev) => (prev + 1) % reviews.length);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    const paginate = (newDirection) => {
        const nextIndex = (currentImageIndex + newDirection + heroImages.length) % heroImages.length;
        setPage([nextIndex, newDirection]);
    };

    // Auto-advance slider
    // Auto-advance slider (DISABLED AS PER REQUEST)
    /*
    useEffect(() => {
        const timer = setInterval(() => paginate(1), 5000);
        return () => clearInterval(timer);
    }, [currentImageIndex]);
    */

    const variants = {
        enter: (direction) => {
            return {
                x: direction > 0 ? '100%' : '-100%',
                opacity: 1
            };
        },
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1
        },
        exit: (direction) => {
            return {
                zIndex: 0,
                x: direction < 0 ? '100%' : '-100%',
                opacity: 1
            };
        }
    };

    const features = [
        {
            icon: <Clock size={32} />,
            title: "Fast Order",
            desc: "Order in seconds with our optimized digital menu."
        },
        {
            icon: <Award size={32} />,
            title: "Quality Food",
            desc: "We use only the finest fresh ingredients daily."
        },
        {
            icon: <Truck size={32} />,
            title: "Fast Delivery",
            desc: "Hot and fresh food delivered right to your doorstep."
        },
        {
            icon: <Smile size={32} />,
            title: "Friendly Service",
            desc: "Our staff is dedicated to your complete satisfaction."
        }
    ];

    return (
        <div>
            {/* Hero */}
            <section className="relative h-[80vh] flex items-center overflow-hidden m-4 rounded-3xl ">
                {/* Image Background & Slider */}
                <div className="absolute inset-0 bg-black">
                    <AnimatePresence initial={false} custom={direction} mode="popLayout">
                        <motion.div
                            key={currentImageIndex}
                            custom={direction}
                            variants={variants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{
                                x: { duration: 2, ease: "easeInOut" }
                            }}
                            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                            style={{ backgroundImage: `url(${heroImages[currentImageIndex]})` }}
                        >
                            <div className="absolute inset-0 "></div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Navigation Arrows */}
                <button
                    onClick={() => paginate(-1)}
                    className="absolute left-4 z-20 text-white p-3 hover:bg-white/20 rounded-full transition-colors hidden md:block border-2 border-white/30 backdrop-blur-sm"
                    aria-label="Previous Image"
                >
                    <ChevronLeft size={32} />
                </button>
                <button
                    onClick={() => paginate(1)}
                    className="absolute right-4 z-20 text-white p-3 hover:bg-white/20 rounded-full transition-colors hidden md:block border-2 border-white/30 backdrop-blur-sm"
                    aria-label="Next Image"
                >
                    <ChevronRight size={32} />
                </button>

                {/* Content */}
                <div className="relative z-10 px-4 max-w-7xl mx-auto w-full">
                    <div className="max-w-2xl text-left">
                        <motion.span
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`${demo.colors.textLight} uppercase tracking-[0.3em] text-sm md:text-base mb-4 block font-semibold`}
                        >
                            Welcome to
                        </motion.span>
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className={`${demo.colors.textLight} text-5xl md:text-8xl font-serif font-bold mb-8 leading-tight`}
                        >
                            {demo.name}
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className={`${demo.colors.textLight} text-lg md:text-2xl opacity-90 mb-10 font-light`}
                        >
                            {demo.tagline}
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.6 }}
                        >
                            {/* Order Now Button */}
                            <Link
                                to="#"
                                className="inline-flex items-center gap-2 px-10 py-5 bg-yellow-400 text-black rounded-full font-bold uppercase tracking-wider hover:bg-black hover:text-yellow-400 transition-colors duration-300 shadow-lg"
                            >
                                Order Now <ArrowRight size={20} />
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Accessibility / Features Section */}
            {/* Accessibility / Features Section */}
            <section className="bg-[#212121] py-16 px-4 mx-4 mb-4 rounded-3xl">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="flex flex-col items-center text-center group">
                            <div className={`p-4 rounded-full ${demo.colors.primary} text-white mb-6 transform transition-transform group-hover:scale-110 shadow-lg`}>
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3 uppercase tracking-wide">{feature.title}</h3>
                            <p className="text-gray-400 leading-relaxed font-light">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* What Eats Today? Section */}
            <section className="py-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className={`text-4xl md:text-5xl font-serif font-bold mb-4 ${demo.colors.text}`}>What Eats Today?</h2>
                        <p className="text-gray-500 text-lg max-w-2xl mx-auto">Discover our daily selection of mouth-watering dishes prepared just for you.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { name: "Delicious Burger", img: burger, bg: "#e27906", desc: "Juicy flame-grilled beef patty." },
                            { name: "Crispy Fried Chicken", img: friedChicken, bg: "#c81415", desc: "Golden perfection with secret spices." },
                            { name: "Refreshing Drinks", img: drinks, bg: "#1e44b2", desc: "Cool down with our signature blends." },
                            { name: "Fresh Salad", img: salad, bg: "#699a0b", desc: "Garden fresh veggies and dressing." },
                            { name: "Tasty Sandwich", img: sandwich, bg: "#d94a09", desc: "Stacked high with premium fillings." },
                            { name: "Appetizers", img: appetizer, bg: "#6e3ac2", desc: "Perfect bites to start your meal." }
                        ].map((item, index) => (
                            <div key={index} className="rounded-3xl p-8 flex flex-col items-center text-center text-white transition-transform hover:-translate-y-2 duration-300 shadow-xl" style={{ backgroundColor: item.bg }}>
                                <div className="h-48 w-full flex items-center justify-center mb-6">
                                    <img src={item.img} alt={item.name} className="max-h-full max-w-full object-contain drop-shadow-lg transform group-hover:scale-110 transition-transform duration-500" />
                                </div>
                                <h3 className="text-2xl font-bold mb-2">{item.name}</h3>
                                <p className="opacity-90 mb-8 flex-grow">{item.desc}</p>
                                <Link
                                    to="#"
                                    className="bg-yellow-400 text-black px-8 py-3 rounded-full font-bold uppercase tracking-wider hover:bg-black hover:text-yellow-400 transition-colors shadow-md w-full max-w-[200px]"
                                >
                                    Order Now
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Special Combo Section */}
            <section className="py-24 px-4 bg-[#fdf6e7] relative overflow-hidden">
                {/* Decorative Background Elements */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-yellow-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-red-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 translate-x-1/2 translate-y-1/2"></div>

                <div className="max-w-6xl mx-auto relative z-10">
                    <div className="text-center mb-16">
                        <span className="text-red-600 font-bold tracking-wider uppercase mb-2 block">Don't Miss Out</span>
                        <h2 className={`text-4xl md:text-5xl font-serif font-bold ${demo.colors.text}`}>Special Combo Offers</h2>
                    </div>

                    <div className="flex flex-col gap-16">
                        {/* Combo 1 */}
                        <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden relative min-h-[500px] flex flex-col md:flex-row group">
                            {/* Red Shape Background */}
                            <div className="absolute top-0 right-0 w-full md:w-[45%] h-full bg-[#b91c1c] md:rounded-l-[10rem] z-0 transition-transform duration-500 group-hover:scale-105 origin-right"></div>

                            {/* Price Tag */}
                            <div className="absolute top-8 right-8 z-20 bg-[#1f1f1f] text-white px-8 py-3 rounded-full text-2xl font-bold shadow-lg">
                                $18.99
                            </div>

                            {/* Content Side */}
                            <div className="w-full md:w-[55%] p-12 flex flex-col justify-center relative z-10">
                                <h3 className="text-4xl font-extrabold text-gray-900 mb-4">Beef Burger Big Combo</h3>
                                <div className="w-24 h-2 bg-yellow-400 rounded-full mb-6"></div>
                                <p className="text-gray-500 text-lg leading-relaxed mb-8">
                                    Double patty giant burger with crispy fries and a large soda. The ultimate hunger buster for meat lovers.
                                </p>
                                <ul className="space-y-3 mb-10">
                                    {[
                                        "A Large Size Beef Burger",
                                        "A Portion Of French Fries",
                                        "A Cup Of Cold Pepsi"
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-center text-lg font-bold text-gray-800">
                                            <span className="w-2 h-2 bg-yellow-400 rounded-full mr-4"></span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                                <Link
                                    to="#"
                                    className="bg-yellow-500 text-white px-10 py-4 rounded-full font-bold uppercase tracking-wider text-lg hover:bg-yellow-400 transition-colors shadow-lg self-start"
                                >
                                    Add To Cart Combo
                                </Link>
                            </div>

                            {/* Image Side */}
                            <div className="w-full md:w-[45%] relative z-10 flex items-center justify-center p-8">
                                <img
                                    src={burgerCombo}
                                    alt="Big Burger Combo"
                                    className="w-full max-w-md object-contain drop-shadow-2xl hover:scale-110 transition-transform duration-500 hover:rotate-2"
                                />
                            </div>
                        </div>

                        {/* Combo 2 */}
                        <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden relative min-h-[500px] flex flex-col md:flex-row group">
                            {/* Red Shape Background */}
                            <div className="absolute top-0 right-0 w-full md:w-[45%] h-full bg-[#b91c1c] md:rounded-l-[10rem] z-0 transition-transform duration-500 group-hover:scale-105 origin-right"></div>

                            {/* Price Tag */}
                            <div className="absolute top-8 right-8 z-20 bg-[#1f1f1f] text-white px-8 py-3 rounded-full text-2xl font-bold shadow-lg">
                                $22.99
                            </div>

                            {/* Content Side */}
                            <div className="w-full md:w-[55%] p-12 flex flex-col justify-center relative z-10">
                                <h3 className="text-4xl font-extrabold text-gray-900 mb-4">Chicken & Sweet Treat</h3>
                                <div className="w-24 h-2 bg-yellow-400 rounded-full mb-6"></div>
                                <p className="text-gray-500 text-lg leading-relaxed mb-8">
                                    Crispy fried chicken bucket matched with a delightful dessert cake slice. Perfect for sharing.
                                </p>
                                <ul className="space-y-3 mb-10">
                                    {[
                                        "6 Pcs Crispy Fried Chicken",
                                        "2 Slices of Chocolate Cake",
                                        "2 Large Soft Drinks"
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-center text-lg font-bold text-gray-800">
                                            <span className="w-2 h-2 bg-yellow-400 rounded-full mr-4"></span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                                <Link
                                    to="#"
                                    className="bg-yellow-500 text-white px-10 py-4 rounded-full font-bold uppercase tracking-wider text-lg hover:bg-yellow-400 transition-colors shadow-lg self-start"
                                >
                                    Add To Cart Combo
                                </Link>
                            </div>

                            {/* Image Side */}
                            <div className="w-full md:w-[45%] relative z-10 flex items-center justify-center p-8">
                                <img
                                    src={chickenCombo}
                                    alt="Chicken Combo"
                                    className="w-full max-w-md object-contain drop-shadow-2xl hover:scale-110 transition-transform duration-500 hover:-rotate-2"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Statistics / Fun Facts Section */}
            <section className="bg-[#151515] py-16 px-4 mx-4 mb-4 rounded-3xl mt-5">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        { number: "250+", label: "Orders Every Day" },
                        { number: "4783", label: "Happy customer" },
                        { number: "84", label: "The Event Is Held" },
                        { number: "48", label: "Culinary Award" }
                    ].map((stat, index) => (
                        <div key={index} className="flex flex-col items-center text-center">
                            <h3 className="text-5xl font-extrabold text-yellow-400 mb-2">{stat.number}</h3>
                            <p className="text-white text-lg font-medium tracking-wide">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Customer Reviews Section */}
            <section className="py-24 px-4 bg-white/50">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className={`text-4xl md:text-5xl font-serif font-bold mb-12 ${demo.colors.text}`}>What People Say</h2>

                    <div className="relative h-64 flex items-center justify-center">
                        <AnimatePresence mode='wait'>
                            <motion.div
                                key={reviewIndex}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.5 }}
                                className="absolute w-full px-4"
                            >
                                <div className="text-yellow-400 text-4xl mb-6">★★★★★</div>
                                <p className="text-xl md:text-3xl font-light italic text-gray-800 mb-8 leading-relaxed">"{reviews[reviewIndex].text}"</p>
                                <div>
                                    <h4 className="text-xl font-bold text-gray-900">{reviews[reviewIndex].name}</h4>
                                    <span className="text-red-500 font-medium uppercase tracking-wider text-sm">{reviews[reviewIndex].role}</span>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Dots indicators */}
                    <div className="flex justify-center gap-2 mt-8">
                        {reviews.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setReviewIndex(idx)}
                                className={`w-3 h-3 rounded-full transition-all duration-300 ${idx === reviewIndex ? 'bg-red-600 w-8' : 'bg-gray-300'}`}
                                aria-label={`Go to review ${idx + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default DemoHome;
