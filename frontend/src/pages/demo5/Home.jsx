
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, CheckCircle, Salad, Users, ChefHat, Heart } from 'lucide-react';

import heroPizza from './assets/homepage/hero-pizza.png';
import heroTomatos from './assets/homepage/Hero-tomatos.png';
import heroGreenLeps from './assets/homepage/hero-green-leps.png';
import mexicanPizza from './assets/products/maxican_pitzza.png';
import softDrinks from './assets/products/soft-drinks.png';
import frenchFries from './assets/products/france _frai.png';

// Best Food Section Imports
import bbqPizzaTwice from './assets/all_product/BBQ Pizza TinTin.png';
import burgerKingo from './assets/all_product/Burger Kingo.png';
import chickenSandwich from './assets/all_product/Chicken Sandwich.png';
import chocolateDonuts from './assets/all_product/Chocolate Donuts.png';
import frenchFriesProduct from './assets/all_product/French Fries.png';
import lemonJuice from './assets/all_product/Lemon Juice.png';
import pizzaBbqTintin from './assets/all_product/Pizza BBQ TinTin.png';

import promoBg from './assets/other/bg.png';
import promoPizza from './assets/other/pizza.png';

import parsel from './assets/Panpie/parsel.png';

import chickenBurger from './assets/Chicken/Chicken.png';
import chickenBg from './assets/Chicken/bg (2).png';

import happyBg from './assets/happy/imgi_68_counter_bg.png';

import bbChicken from './assets/bb/imgi_35_burger.png';
import bbDrinks from './assets/bb/imgi_34_drinks.png';
import bbPizza from './assets/bb/imgi_33_pizza.png';

import reviewImg from './assets/review/review.png';

// Logo is available but usually handled by layout. If needed we can use it.
// import logo from './assets/homepage/logo.png';

const Home = () => {
    const [activeCategory, setActiveCategory] = useState('ALL');

    const allProducts = [
        {
            id: 1,
            name: "Burger Kingo",
            desc: "Gorgonzola, mozzarella, taleggio Red onions, capers, olives",
            price: "25.00",
            category: ["PIZZA", "DONUTS"], // Based on screenshots appearing in Pizza and Donuts
            img: burgerKingo
        },
        {
            id: 2,
            name: "French Fries",
            desc: "Gorgonzola, mozzarella, taleggio Red onions, capers, olives",
            price: "25.00",
            category: ["DONUTS"], // Based on Screenshot
            img: frenchFriesProduct
        },
        {
            id: 3,
            name: "Pizza BBQ TinTin",
            desc: "Gorgonzola, mozzarella, taleggio Red onions, capers, olives",
            price: "18.00",
            category: ["PIZZA"],
            img: pizzaBbqTintin
        },
        {
            id: 4,
            name: "BBQ Pizza TinTin",
            desc: "Gorgonzola, mozzarella, taleggio Red onions, capers, olives",
            price: "20.00",
            category: ["PIZZA"],
            img: bbqPizzaTwice
        },
        {
            id: 5,
            name: "Lemon Juice",
            desc: "Gorgonzola, mozzarella, taleggio Red onions, capers, olives",
            price: "27.00",
            category: ["DRINKS"],
            img: lemonJuice
        },
        {
            id: 6,
            name: "Chocolate Donuts",
            desc: "Gorgonzola, mozzarella, taleggio Red onions, capers, olives",
            price: "28.00",
            category: ["DONUTS", "SANDWICH"], // Based on simplified categorization
            img: chocolateDonuts
        },
        {
            id: 7,
            name: "Chicken Sandwich",
            desc: "Gorgonzola, mozzarella, taleggio Red onions, capers, olives",
            price: "28.00",
            category: ["SANDWICH"],
            img: chickenSandwich
        },
        {
            id: 8,
            name: "Burger Kingo", // Duplicate name variant
            desc: "Gorgonzola, mozzarella, taleggio Red onions, capers, olives",
            price: "27.00",
            category: ["SANDWICH", "PIZZA"], // Appearing in Sandwich tab with sandwich img (reusing chicken sandwich for now as I lack a dedicated 2nd burger kingo sandwich img)
            img: chickenSandwich
        }
    ];

    const filteredProducts = activeCategory === 'ALL'
        ? allProducts
        : allProducts.filter(p => p.category.includes(activeCategory));

    return (
        <div className="bg-[#FDF8F5] min-h-screen overflow-hidden relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="space-y-8"
                    >
                        {/* Ribbon Badge */}
                        <div className="inline-block relative">
                            <div className="bg-[#EF233C] text-white px-6 py-2 transform -skew-x-12 relative z-10 shadow-lg">
                                <span className="block transform skew-x-12 font-bold tracking-wide uppercase text-sm">
                                    Free Home Delivery 24 Hours
                                </span>
                            </div>
                            {/* Ribbon Tail Effect (Simplified with CSS borders if needed, or just the skew) */}
                            <div className="absolute top-0 right-[-10px] h-full w-4 bg-[#D90429] transform -skew-x-12 -z-0"></div>
                        </div>

                        {/* Main Headline */}
                        <h1 className="text-5xl md:text-7xl font-extrabold text-[#1A1A1A] leading-tight uppercase tracking-tight">
                            Enjoy Your <br />
                            <span className="">Pizza In Town!</span>
                        </h1>

                        {/* Features List */}
                        <div className="space-y-3 text-lg text-gray-700 font-medium">
                            {[
                                "Down aorem ipsum dolor",
                                "Sit amet consectetur adipiscing",
                                "Eliteytellus luctus nec"
                            ].map((item, index) => (
                                <div key={index} className="flex items-center gap-3">
                                    <div className="bg-[#EF233C] rounded-full p-1">
                                        <CheckCircle size={14} className="text-white" />
                                    </div>
                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>

                        {/* CTA Button */}
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-[#FFB703] hover:bg-[#FFA200] text-white px-8 py-4 rounded-full font-bold text-lg flex items-center gap-3 shadow-lg transition-all"
                        >
                            <ShoppingCart size={24} />
                            ORDER NOW
                        </motion.button>
                    </motion.div>

                    {/* Right Content - Images */}
                    <div className="relative h-[500px] md:h-[600px] w-full flex items-center justify-center">

                        {/* Floating Tomatoes */}
                        <img
                            src={heroTomatos}
                            alt="Fresh Tomatoes"
                            className="absolute top-0 right-0 w-32 md:w-48 z-20 pointer-events-none"
                        />

                        {/* Main Pizza */}
                        <div
                            className="relative z-10 w-full max-w-xl"
                        >
                            <img
                                src={heroPizza}
                                alt="Delicious Pizza"
                                className="w-full h-auto drop-shadow-2xl"
                            />
                        </div>

                        {/* Floating Green Leaves */}
                        <img
                            src={heroGreenLeps}
                            alt="Basil Leaves"
                            className="absolute bottom-0 md:-bottom-12 left-0 md:left-20 w-32 md:w-48 z-20 pointer-events-none"
                        />

                    </div>
                </div>
            </div>

            {/* Products Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { name: "Maxican Pizza", img: mexicanPizza },
                        { name: "Soft Drinks", img: softDrinks },
                        { name: "French Fry", img: frenchFries },
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden relative group"
                        >
                            {/* Red Top Section with Curve */}
                            <div className="bg-[#EF233C] h-48 relative flex flex-col items-center pt-8 z-0">
                                <h3 className="text-white text-3xl font-bold mb-4">{item.name}</h3>
                                <button className="bg-[#FFB703] hover:bg-[#ffa200] text-white px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wide flex items-center gap-2 transition-transform transform hover:scale-105 shadow-md">
                                    See Menu
                                    <span className="text-xs">→</span>
                                </button>

                                {/* Curved Bottom Edge for the Red Background using a large circle */}
                                <div className="absolute -bottom-12 left-1/2 w-[140%] h-24 bg-[#EF233C] rounded-[50%] -translate-x-1/2"></div>
                            </div>

                            {/* Image Container */}
                            <div className="relative z-10 flex justify-center -mt-16 pb-8 px-4">
                                <img
                                    src={item.img}
                                    alt={item.name}
                                    className="w-full max-w-[200px] h-auto object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* "We Offer People Best Way To Eat Best Food" Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <h4 className="text-[#EF233C] font-bold tracking-widest uppercase mb-4 text-sm md:text-base">Fresh From Panpie</h4>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-[#1A1A1A] leading-tight">
                        We Offer People Best Way <br /> To Eat Best Food
                    </h2>
                </motion.div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap justify-center gap-4 mb-16">
                    {['ALL', 'DONUTS', 'PIZZA', 'DRINKS', 'SANDWICH'].map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-8 py-3 rounded-full font-bold text-sm tracking-wide transition-all shadow-sm border ${activeCategory === category
                                ? 'bg-[#FFB703] text-white border-[#FFB703] shadow-lg scale-105'
                                : 'bg-white text-gray-600 border-gray-200 hover:border-[#FFB703] hover:text-[#FFB703]'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Filtered Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    {filteredProducts.map((product) => (
                        <motion.div
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                            key={product.id}
                            className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100 hover:shadow-2xl transition-shadow text-left group"
                        >
                            <div className="flex justify-center mb-6 h-48 items-center">
                                <img
                                    src={product.img}
                                    alt={product.name}
                                    className="max-h-full max-w-full object-contain drop-shadow-lg group-hover:scale-110 transition-transform duration-500"
                                />
                            </div>

                            <h3 className="text-xl font-bold text-[#1A1A1A] mb-2 group-hover:text-[#EF233C] transition-colors">{product.name}</h3>
                            <p className="text-gray-500 text-xs mb-6 leading-relaxed line-clamp-3">
                                {product.desc}
                            </p>

                            <div className="flex items-center justify-between mt-auto">
                                <div className="border border-gray-200 rounded-lg px-3 py-1 flex items-center">
                                    <span className="text-xs font-medium text-gray-600 mr-2">Size:</span>
                                    <span className="text-xs font-bold text-[#1A1A1A]">Large</span>
                                </div>

                                <span className="text-lg font-extrabold text-[#EF233C] bg-[#FFB703] text-white px-3 py-1 rounded-lg">
                                    ${product.price}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* Promo Section */}
            <div className="relative w-full py-2 bg-[#101010] overflow-hidden">
                {/* Background Image */}
                <div
                    className="absolute inset-0 z-0 opacity-20 pointer-events-none "
                    style={{
                        backgroundImage: `url(${promoBg})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat'

                    }}
                ></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-12">

                        {/* Left Content */}
                        <div className="md:w-1/2 space-y-4 text-center md:text-left">
                            <h2 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
                                We Have <span className="text-[#FFB703]">Excellent</span> <br />
                                Of <span className="text-[#FFB703]">Quality</span> Pizza
                            </h2>

                            <button className="bg-[#EF233C] hover:bg-[#D90429] text-white px-8 py-4 rounded-full font-bold uppercase tracking-wide flex items-center gap-2 transition-all transform hover:scale-105 shadow-lg mx-auto md:mx-0">
                                See all menu <span className="text-xl">→</span>
                            </button>
                        </div>

                        {/* Right Content - Pizza & Bubble */}
                        <div className="md:w-1/2 relative flex justify-center md:justify-end">
                            {/* Thought Bubble - Pure CSS */}
                            <motion.div
                                initial={{ scale: 0, rotate: 10 }}
                                whileInView={{ scale: 1, rotate: 0 }}
                                transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
                                className="absolute top-0 right-[60%] md:right-[70%] z-20"
                            >
                                <div className="bg-white text-black font-extrabold text-center rounded-[50%] p-6 w-32 h-24 flex flex-col items-center justify-center transform -rotate-12 shadow-xl border-4 border-gray-100 relative">
                                    <span className="text-[#EF233C] text-2xl leading-none block">40%</span>
                                    <span className="text-black text-xl leading-none block uppercase">off</span>

                                    {/* Bubble Tail */}
                                    <div className="absolute bottom-0 right-2 w-6 h-6 bg-white border-r-4 border-b-4 border-gray-100 transform rotate-45 translate-y-1/2 rounded-br-full"></div>
                                    <div className="absolute -bottom-6 right-0 w-3 h-3 bg-white rounded-full border-2 border-gray-100"></div>
                                    <div className="absolute -bottom-10 right-2 w-2 h-2 bg-white rounded-full border border-gray-100 border-none"></div>
                                </div>
                            </motion.div>

                            <motion.img
                                src={promoPizza}
                                alt="Quality Pizza"
                                className="w-full max-w-sm md:max-w-md object-contain drop-shadow-2xl relative z-10"
                                initial={{ rotate: 180, scale: 0.8, opacity: 0 }}
                                whileInView={{ rotate: 0, scale: 1, opacity: 1 }}
                                transition={{ duration: 1, ease: "easeOut" }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Panpie Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Left - Image & Decorations */}
                    <div className="relative">
                        {/* Yellow Blob Background */}
                        <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#FFB703] rounded-blob z-0 transform rotate-12"></div>
                        <svg className="absolute -top-12 -left-12 w-48 h-48 text-[#FFB703] z-0" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                            <path fill="currentColor" d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,79.6,-46.3C87.4,-33.5,90.1,-17.9,89,-2.4C87.9,13.1,83.1,28.5,74.5,41.4C65.9,54.3,53.5,64.7,40.1,72.3C26.7,79.9,12.3,84.7,-1.4,87.1C-15.1,89.5,-31.8,89.5,-45.5,82.4C-59.2,75.3,-69.9,61.1,-77.2,46.1C-84.5,31.1,-88.4,15.3,-84.9,1.5C-81.4,-12.3,-70.5,-24.1,-60.6,-34.5C-50.7,-45,-41.8,-54.1,-31.2,-63.9C-20.6,-73.7,-8.3,-84.2,3.3,-90C14.9,-95.8,29.8,-96.9,40.7,-93.6L44.7,-76.4Z" transform="translate(100 100)" />
                        </svg>

                        {/* Main Image */}
                        <img
                            src={parsel}
                            alt="Panpie Dishes"
                            className="relative z-10 w-full rounded-3xl shadow-2xl"
                        />


                    </div>

                    {/* Right - Content */}
                    <div className="space-y-6">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-[#1A1A1A] leading-tight">
                            Panpie, Burgers, And <br /> Best Pizzas in Town
                        </h2>

                        <h3 className="text-[#FFB703] font-bold text-lg md:text-xl">
                            We put 100% of love and dedication into our dishes
                        </h3>

                        <p className="text-gray-500 leading-relaxed">
                            Piorem ipsum dolor sit amet consectetur adipiscing eliturabitur venenatis, nisl in bib endum commodo, sapien justo cursus are urna, quis porta mauris elit finibus nulla.
                        </p>

                        <button className="bg-[#EF233C] hover:bg-[#D90429] text-white px-8 py-4 rounded-full font-bold uppercase tracking-wide flex items-center gap-2 transition-all transform hover:scale-105 shadow-lg mt-4">
                            KNOW MORE <span className="text-lg">→</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Chicken King Burger Section */}
            <div className="relative w-full py-20 md:py-32 overflow-hidden bg-[#FDF8F5]">
                {/* Background Image / Texture */}
                <div
                    className="absolute inset-0 z-0 opacity-100 pointer-events-none"
                    style={{
                        backgroundImage: `url(${chickenBg})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat'
                    }}
                ></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-12">

                        {/* Left Content */}
                        <div className="lg:w-1/3 space-y-6 text-center lg:text-left">
                            <h2 className="text-4xl md:text-6xl font-extrabold text-[#1A1A1A] leading-tight">
                                Chicken <br /> King Burger
                            </h2>
                            <p className="text-gray-500 leading-relaxed font-medium">
                                Piorem ipsum dolor sit amet consecte eliturabitur venenatis, nisl in bib endum commodo, sapien eusto cursus are urnainibus.
                            </p>
                            <button className="bg-[#FFB703] hover:bg-[#FFA200] text-white px-8 py-4 rounded-full font-bold uppercase tracking-wide flex items-center gap-2 transition-all transform hover:scale-105 shadow-lg mx-auto lg:mx-0">
                                Order Now <span className="text-lg">→</span>
                            </button>
                        </div>


                        {/* Right Image */}
                        <div className="lg:w-1/2 relative flex justify-center lg:justify-end">
                            {/* Accent Lines SVG */}
                            <svg className="absolute -top-12 right-12 w-24 h-24 text-[#FFB703] z-0 animate-pulse" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
                                <path d="M50 20 L50 40 M20 50 L40 50 M80 50 L60 50 M70 30 L60 40 M30 30 L40 40" />
                            </svg>

                            <img
                                src={chickenBurger}
                                alt="Chicken King Burger"
                                className="w-full max-w-2xl object-contain drop-shadow-2xl relative z-10 transform scale-110 lg:translate-x-12"
                            />
                        </div>

                    </div>
                </div>
            </div>

            {/* Statistics Section */}
            <div className="relative w-full py-24 bg-fixed bg-cover bg-center overflow-hidden"
                style={{ backgroundImage: `url(${happyBg})` }}>

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/60 z-0"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center text-white">

                        {/* Stat 1 */}
                        <div className="flex flex-col items-center space-y-4 group">
                            <div className="text-[#FFB703] transform group-hover:scale-110 transition-transform duration-300">
                                <Salad size={56} strokeWidth={1.5} />
                            </div>
                            <h3 className="text-6xl font-extrabold">105</h3>
                            <p className="text-lg font-bold tracking-wider uppercase opacity-90">Ingredients</p>
                        </div>

                        {/* Stat 2 */}
                        <div className="flex flex-col items-center space-y-4 group">
                            <div className="text-[#FFB703] transform group-hover:scale-110 transition-transform duration-300">
                                <Users size={56} strokeWidth={1.5} />
                            </div>
                            <h3 className="text-6xl font-extrabold">600</h3>
                            <p className="text-lg font-bold tracking-wider uppercase opacity-90">Clients Daily</p>
                        </div>

                        {/* Stat 3 */}
                        <div className="flex flex-col items-center space-y-4 group">
                            <div className="text-[#FFB703] transform group-hover:scale-110 transition-transform duration-300">
                                <ChefHat size={56} strokeWidth={1.5} />
                            </div>
                            <h3 className="text-6xl font-extrabold">50</h3>
                            <p className="text-lg font-bold tracking-wider uppercase opacity-90">Years of Experience</p>
                        </div>

                        {/* Stat 4 */}
                        <div className="flex flex-col items-center space-y-4 group">
                            <div className="text-[#FFB703] transform group-hover:scale-110 transition-transform duration-300">
                                <Heart size={56} strokeWidth={1.5} />
                            </div>
                            <h3 className="text-6xl font-extrabold">100</h3>
                            <p className="text-lg font-bold tracking-wider uppercase opacity-90">Fresh & Halal</p>
                        </div>

                    </div>
                </div>
            </div>

            {/* Testimonials Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Left - Image Collage */}
                    <div className="relative flex justify-center">
                        <img
                            src={reviewImg}
                            alt="Testimonial Collage"
                            className="w-full max-w-lg object-contain"
                        />
                    </div>

                    {/* Right - Content */}
                    <div className="space-y-8">
                        <div>
                            <h4 className="text-[#EF233C] font-bold tracking-widest uppercase mb-2 text-sm">Testimonials</h4>
                            <h2 className="text-4xl md:text-5xl font-extrabold text-[#1A1A1A] leading-tight">
                                What Our Client Says
                            </h2>
                        </div>

                        <blockquote className="text-gray-600 text-lg leading-relaxed italic">
                            “ Make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining esmake a type specimen ”
                        </blockquote>

                        <div>
                            <h4 className="text-xl font-bold text-[#1A1A1A]">Jenifar Jenny</h4>
                            <p className="text-gray-500 text-sm italic">CEO, PsdBoss</p>
                        </div>

                        {/* Navigation Dots */}
                        <div className="flex gap-2">
                            <div className="w-8 h-2 bg-[#EF233C] rounded-full"></div>
                            <div className="w-3 h-2 bg-gray-300 rounded-full hover:bg-[#EF233C] transition-colors cursor-pointer"></div>
                            <div className="w-3 h-2 bg-gray-300 rounded-full hover:bg-[#EF233C] transition-colors cursor-pointer"></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* BB Section (Category Showcase) */}
            <div className="w-full grid grid-cols-1 md:grid-cols-3">
                {[
                    { name: 'Pizza', img: bbPizza },
                    { name: 'Drinks', img: bbDrinks },
                    { name: 'Chicken', img: bbChicken }
                ].map((item, index) => (
                    <div key={index} className="relative h-80 md:h-96 group overflow-hidden cursor-pointer">
                        {/* Background Image */}
                        <img
                            src={item.img}
                            alt={item.name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300"></div>

                        {/* Ribbon & Text */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="relative w-64 h-24 flex items-center justify-center">
                                {/* SVG Ribbon Path */}
                                <svg className="absolute inset-0 w-full h-full text-white drop-shadow-lg" viewBox="0 0 200 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M10 40C30 20 50 10 100 20C150 30 170 60 190 40M10 40C15 50 20 60 30 65C60 75 140 75 170 65C180 60 185 50 190 40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                    <path d="M5 45L15 35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="opacity-80" />
                                    <path d="M195 45L185 35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="opacity-80" />
                                    <path d="M25 45 L 35 30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                    {/* Additional playful strokes */}
                                    <path d="M10 30 Q 5 20 15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                    <path d="M190 30 Q 195 20 185 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                </svg>

                                <span className="relative z-10 font-bold text-3xl italic text-white tracking-wider" style={{ fontFamily: 'cursive' }}>
                                    {item.name}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Background Decorative Elements (Subtle patterns) */}
            <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none z-0"
                style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
            </div>
        </div>
    );
};

export default Home;
