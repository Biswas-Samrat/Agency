import { useState, useEffect } from 'react';
import { restaurantData } from '../../data/restaurantData';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

// Import Hero Images
import Hero1 from './assets/home/hero (1).png';
import Hero2 from './assets/home/hero (2).png';
import Hero3 from './assets/home/hero (3).png';

const heroSlides = [
    { id: 1, image: Hero1 },
    { id: 2, image: Hero2 },
    { id: 3, image: Hero3 },
];

// Starters Data
const starters = [
    { name: "Mussels Soup", price: "$23.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: true, image: "https://plus.unsplash.com/premium_photo-1663846768575-07fd75bcad72?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI1fHx8ZW58MHx8fHx8" },
    { name: "Sicilian Meatballs", price: "$25.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: false, image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?q=80&w=200&auto=format&fit=crop" },
    { name: "Italian Spaghetti", price: "$12.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: false, image: "https://images.unsplash.com/photo-1595295333158-4742f28fbd85?q=80&w=200&auto=format&fit=crop" },
    { name: "Seafood Salad", price: "$17.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: false, image: "https://images.unsplash.com/photo-1551248429-40975aa4de74?q=80&w=200&auto=format&fit=crop" },
    { name: "Beef Burger", price: "$10.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: true, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=200&auto=format&fit=crop" },
    { name: "Roast Chicken", price: "$22.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: false, image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?q=80&w=200&auto=format&fit=crop" },
    { name: "Stuffed Strawberry", price: "$15.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: false, image: "https://images.unsplash.com/photo-1587393855524-087f83d95bc9?q=80&w=200&auto=format&fit=crop" },
    { name: "Grilled Fish", price: "$36.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: true, image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=200&auto=format&fit=crop" },
];

// Main Meals Data
const mainMeals = [
    { name: "Mussels Soup", price: "$23.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: false, image: "https://plus.unsplash.com/premium_photo-1663846768575-07fd75bcad72?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI1fHx8ZW58MHx8fHx8" },
    { name: "Sicilian Meatballs", price: "$25.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: true, image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?q=80&w=200&auto=format&fit=crop" },
    { name: "Italian Spaghetti", price: "$12.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: true, image: "https://images.unsplash.com/photo-1595295333158-4742f28fbd85?q=80&w=200&auto=format&fit=crop" },
    { name: "Seafood Salad", price: "$17.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: true, image: "https://images.unsplash.com/photo-1551248429-40975aa4de74?q=80&w=200&auto=format&fit=crop" },
    { name: "Beef Burger", price: "$10.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: false, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=200&auto=format&fit=crop" },
    { name: "Roast Chicken", price: "$22.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: false, image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?q=80&w=200&auto=format&fit=crop" },
    { name: "Stuffed Strawberry", price: "$15.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: true, image: "https://images.unsplash.com/photo-1587393855524-087f83d95bc9?q=80&w=200&auto=format&fit=crop" },
    { name: "Grilled Fish", price: "$36.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: true, image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=200&auto=format&fit=crop" },
];

// Testimonials Data
const testimonials = [
    { name: "Sofia Mayer", role: "Founder", quote: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque lauatium.", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop" },
    { name: "Marta Williams", role: "Founder", quote: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque lauatium.", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop" },
    { name: "Marco Williams", role: "Founder", quote: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque lauatium.", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop" },
];

// Desserts Data
const desserts = [
    { name: "Mussels Soup", price: "$23.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: false, image: "https://plus.unsplash.com/premium_photo-1663846768575-07fd75bcad72?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI1fHx8ZW58MHx8fHx8" },
    { name: "Sicilian Meatballs", price: "$25.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: false, image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?q=80&w=200&auto=format&fit=crop" },
    { name: "Italian Spaghetti", price: "$12.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: true, image: "https://images.unsplash.com/photo-1595295333158-4742f28fbd85?q=80&w=200&auto=format&fit=crop" },
    { name: "Seafood Salad", price: "$17.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: true, image: "https://images.unsplash.com/photo-1551248429-40975aa4de74?q=80&w=200&auto=format&fit=crop" },
    { name: "Beef Burger", price: "$10.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: false, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=200&auto=format&fit=crop" },
    { name: "Roast Chicken", price: "$22.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: false, image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?q=80&w=200&auto=format&fit=crop" },
    { name: "Stuffed Strawberry", price: "$15.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: true, image: "https://images.unsplash.com/photo-1587393855524-087f83d95bc9?q=80&w=200&auto=format&fit=crop" },
    { name: "Grilled Fish", price: "$36.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: false, image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=200&auto=format&fit=crop" },
];

const DemoHome = () => {
    const demo = restaurantData[4];
    const [currentSlide, setCurrentSlide] = useState(0);

    // Auto-advance slides
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
        }, 5000); // Change slide every 5 seconds
        return () => clearInterval(timer);
    }, []);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
    };

    return (
        <div>
            {/* Hero Section with Slider */}
            <section className="h-screen bg-white p-4 md:p-8 flex flex-col">
                <div className="relative flex-grow rounded-[2rem] overflow-hidden">
                    <AnimatePresence>
                        <motion.div
                            key={currentSlide}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.5 }}
                            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                            style={{ backgroundImage: `url('${heroSlides[currentSlide].image}')` }}
                        >
                            {/* Light Overlay for Dark Text */}
                            <div className="absolute inset-0 bg-white/10"></div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Logo in Corner */}
                    <div className="absolute top-8 left-8 z-30">
                        {/* Simulated Signature Logo */}
                        <span className="font-serif italic text-4xl md:text-5xl text-white drop-shadow-sm font-handwriting" style={{ fontFamily: 'cursive' }}>Rincón</span>
                    </div>

                    {/* Navigation Arrows */}
                    <button
                        onClick={prevSlide}
                        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 text-white hover:text-stone-900 transition-colors p-2 drop-shadow-lg"
                    >
                        <ChevronLeft size={48} strokeWidth={1} />
                    </button>
                    <button
                        onClick={nextSlide}
                        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 text-white hover:text-stone-900 transition-colors p-2 drop-shadow-lg"
                    >
                        <ChevronRight size={48} strokeWidth={1} />
                    </button>

                    {/* Content */}
                    <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 max-w-6xl mx-auto text-stone-900">

                        <motion.h1
                            key={`h1-${currentSlide}`}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.6 }}
                            className="text-5xl md:text-7xl lg:text-8xl  font-serif font-bold mb-8 md:mb-12 leading-tight tracking-tight drop-shadow-sm whitespace-nowrap"
                        >
                            Authentic Dishes
                        </motion.h1>

                        <motion.p
                            key={`p-${currentSlide}`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6, duration: 0.6 }}
                            className="text-lg md:text-xl font-light opacity-80 mb-10 max-w-2xl mx-auto leading-relaxed"
                        >
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ullamco laboris nisi.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                        >
                            <Link
                                to="menu"
                                className="inline-block bg-white text-stone-900 px-10 py-4 font-bold uppercase tracking-widest text-sm hover:bg-stone-100 transition-colors rounded-sm shadow-xl"
                            >
                                View Our Menu
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Our Starters Section */}
            <section className="py-24 px-4 bg-white">
                <div className="max-w-6xl mx-auto">
                    {/* Section Header */}
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-stone-900">Our Starters</h2>
                        <p className="text-gray-500 leading-relaxed font-light text-lg">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sedolorm reminusto doeiusmod tempor
                            incidition ulla mco laboris nisi ut aliquip ex ea commo condorico consectetur adipiscing elitut aliquip.
                        </p>
                    </div>

                    {/* Menu Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12">
                        {starters.map((item, index) => (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                key={index}
                                className="flex items-start gap-6"
                            >
                                {/* Image */}
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-20 h-20 rounded-full object-cover shadow-md shrink-0 border border-gray-100"
                                />

                                {/* Content */}
                                <div className="flex-grow">
                                    <div className="flex items-baseline justify-between w-full border-b-2 border-dotted border-gray-300 pb-1 mb-2">
                                        <div className="flex items-center gap-2">
                                            <h3 className="text-xl font-bold uppercase tracking-wider text-stone-800">{item.name}</h3>
                                            {item.starred && <span className="text-xs">★</span>}
                                        </div>
                                        <span className="text-xl font-bold text-stone-800">{item.price}</span>
                                    </div>
                                    <p className="text-gray-500 font-light text-sm italic">{item.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Book a Table Section */}
            <section className="relative py-20 flex items-center justify-center bg-fixed bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2074')" }}>
                <div className="absolute inset-0 bg-white/50"></div>
                <div className="relative z-10 text-center max-w-4xl mx-auto px-8 md:px-16">
                    <span className="text-xs md:text-sm font-bold tracking-[0.3em] text-stone-500 uppercase mb-4 block">Tasty and Crunchy</span>
                    <h2 className="text-5xl md:text-7xl font-serif font-bold text-stone-900 mb-8">Book a Table</h2>
                    <p className="text-lg text-stone mb-12 leading-relaxed font-light max-w-2xl mx-auto">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sedolorm reminusto
                        doeiusmod tempor incidition ulla mco laboris nisi ut aliquip ex ea commo
                        condorico consectetur adipiscing elitut aliquip.
                    </p>
                    <Link
                        to="book"
                        className="inline-block bg-white text-stone-900 px-10 py-5 font-bold uppercase tracking-widest text-xs md:text-sm hover:bg-stone-100 transition-colors shadow-xl"
                    >
                        Book Now
                    </Link>
                </div>
            </section>

            {/* Our Main Meals Section */}
            <section className="py-24 px-4 bg-white">
                <div className="max-w-6xl mx-auto">
                    {/* Section Header */}
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-stone-900">Our Main Meals</h2>
                        <p className="text-gray-500 leading-relaxed font-light text-lg">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sedolorm reminusto doeiusmod tempor
                            incidition ulla mco laboris nisi ut aliquip ex ea commo condorico consectetur adipiscing elitut aliquip.
                        </p>
                    </div>

                    {/* Menu Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12">
                        {mainMeals.map((item, index) => (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                key={index}
                                className="flex items-start gap-6"
                            >
                                {/* Image */}
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-20 h-20 rounded-full object-cover shadow-md shrink-0 border border-gray-100"
                                />

                                {/* Content */}
                                <div className="flex-grow">
                                    <div className="flex items-baseline justify-between w-full border-b-2 border-dotted border-gray-300 pb-1 mb-2">
                                        <div className="flex items-center gap-2">
                                            <h3 className="text-xl font-bold uppercase tracking-wider text-stone-800">{item.name}</h3>
                                            {item.starred && <span className="text-xs">★</span>}
                                        </div>
                                        <span className="text-xl font-bold text-stone-800">{item.price}</span>
                                    </div>
                                    <p className="text-gray-500 font-light text-sm italic">{item.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="relative py-20 bg-fixed bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053')" }}>
                {/* Overlay */}
                <div className="absolute inset-0 bg-white/70"></div>

                <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-16">
                    {/* Header */}
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-stone-900">What People Say</h2>
                        <p className="text-stone-700 leading-relaxed font-light text-lg">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sedolorm reminusto doeiusmod tempor
                            incidition ulla mco laboris nisi ut aliquip ex ea commo condorico consectetur adipiscing elitut aliquip.
                        </p>
                    </div>

                    {/* Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((item, index) => (
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                key={index}
                                className="bg-white p-12 text-center shadow-lg rounded-sm"
                            >
                                <p className="text-gray-500 italic mb-8 leading-relaxed">"{item.quote}"</p>
                                <div className="w-12 h-px bg-gray-200 mx-auto mb-8"></div>
                                <div className="flex flex-col items-center">
                                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded-full object-cover mb-4" />
                                    <h4 className="font-bold text-sm uppercase tracking-widest text-stone-900">{item.name}</h4>
                                    <span className="text-xs text-stone-400 uppercase tracking-widest mt-1">{item.role}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Dots */}
                    <div className="flex justify-center gap-3 mt-16">
                        <div className="w-3 h-3 rounded-full bg-stone-800 cursor-pointer hover:scale-110 transition-transform"></div>
                        <div className="w-3 h-3 rounded-full border border-stone-800 cursor-pointer hover:bg-stone-200 transition-colors"></div>
                        <div className="w-3 h-3 rounded-full border border-stone-800 cursor-pointer hover:bg-stone-200 transition-colors"></div>
                    </div>
                </div>
            </section>

            {/* Our Desserts Section */}
            <section className="py-24 px-4 bg-white">
                <div className="max-w-6xl mx-auto">
                    {/* Section Header */}
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-stone-900">Our Desserts</h2>
                        <p className="text-gray-500 leading-relaxed font-light text-lg">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sedolorm reminusto doeiusmod tempor
                            incidition ulla mco laboris nisi ut aliquip ex ea commo condorico consectetur adipiscing elitut aliquip.
                        </p>
                    </div>

                    {/* Menu Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12">
                        {desserts.map((item, index) => (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                key={index}
                                className="flex items-start gap-6"
                            >
                                {/* Image */}
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-20 h-20 rounded-full object-cover shadow-md shrink-0 border border-gray-100"
                                />

                                {/* Content */}
                                <div className="flex-grow">
                                    <div className="flex items-baseline justify-between w-full border-b-2 border-dotted border-gray-300 pb-1 mb-2">
                                        <div className="flex items-center gap-2">
                                            <h3 className="text-xl font-bold uppercase tracking-wider text-stone-800">{item.name}</h3>
                                            {item.starred && <span className="text-xs">★</span>}
                                        </div>
                                        <span className="text-xl font-bold text-stone-800">{item.price}</span>
                                    </div>
                                    <p className="text-gray-500 font-light text-sm italic">{item.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mini About Preview */}
            <section className="py-24 px-4">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className={`text-4xl font-serif font-bold mb-6 ${demo.colors.text}`}>Our Story</h2>
                    <p className="text-lg leading-relaxed text-gray-600 mb-8">{demo.about}</p>
                    <Link to="about" className={`inline-block border-b-2 ${demo.colors.accent.replace('text-', 'border-')} pb-1 font-bold uppercase tracking-wide hover:opacity-75`}>Meet the Team</Link>
                </div>
            </section>
        </div>
    );
};

export default DemoHome;
