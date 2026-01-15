import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// Import sample menu images
import pizzaImg from './assets/menu/imgi_39_pro_03.png'; // BBQ Pizza TinTin
import burgerImg from './assets/menu/imgi_44_pro_04.png'; // Burger

const DemoMenu = () => {

    // Sample Data to match the screenshot
    const categories = [
        { name: 'Chicken', count: 4 },
        { name: 'Donuts', count: 2 },
        { name: 'Drinks', count: 1 },
        { name: 'Fries', count: 2 },
        { name: 'Pizza', count: 7 },
        { name: 'Sandwich', count: 3 },
        { name: 'Uncategorized', count: 0 },
    ];

    const menuItems = [
        {
            id: 1,
            name: "BBQ Pizza TinTin",
            desc: "Gorgonzola, mozzarella, taleggio Red onions, capers, olives",
            price: 26.00,
            image: pizzaImg,
            category: "Pizza"
        },
        {
            id: 2,
            name: "Burger Kingo",
            desc: "Gorgonzola, mozzarella, taleggio Red onions, capers, olives",
            price: 20.00,
            image: burgerImg,
            category: "Burger"
        },
        {
            id: 3,
            name: "Cheese Pizza",
            desc: "Gorgonzola, mozzarella, taleggio Red onions, capers, olives",
            price: 18.00,
            image: pizzaImg,
            category: "Pizza"
        },
        {
            id: 4,
            name: "King Burger",
            desc: "Gorgonzola, mozzarella, taleggio Red onions, capers, olives",
            price: 15.00,
            image: burgerImg,
            category: "Burger"
        }
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Header / Hero Section (Same as About page styles) */}
            <div className="py-24 px-4 bg-[#F9F6F0] flex flex-col items-center justify-center mb-12">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-4xl md:text-5xl font-extrabold text-[#1A1A1A] mb-4 font-sans"
                >
                    Menu List
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="flex items-center gap-2 text-lg font-medium"
                >
                    <Link to={`/demo/5`} className="text-gray-500 hover:text-gray-800 transition-colors">
                        Home
                    </Link>
                    <span className="text-gray-400">-</span>
                    <span className="text-[#EF233C]">Menu List</span>
                </motion.div>
            </div>


            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">

                    {/* Sidebar */}
                    <div className="space-y-12">
                        {/* Categories */}
                        <div>
                            <h3 className="text-xl font-bold text-[#1A1A1A] mb-6">Categories</h3>
                            <div className="space-y-4">
                                {categories.map((cat, idx) => (
                                    <div key={idx} className="flex items-center justify-between group cursor-pointer">
                                        <div className="flex items-center gap-2 text-gray-600 group-hover:text-[#EF233C] transition-colors">
                                            <span className="text-xs">▶</span>
                                            <span className="text-base font-medium">{cat.name}</span>
                                        </div>
                                        <span className="text-gray-400 text-sm">({cat.count})</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Filter By Price */}
                        <div>
                            <h3 className="text-xl font-bold text-[#1A1A1A] mb-6">Filter By Price</h3>
                            <div className="relative h-1 bg-gray-200 rounded-full mb-6">
                                <div className="absolute left-0 top-0 h-full w-2/3 bg-[#EF233C] rounded-full"></div>
                                <div className="absolute left-2/3 top-1/2 -translate-y-1/2 w-4 h-4 bg-[#EF233C] rounded-full shadow cursor-pointer"></div>
                            </div>
                            <div className="flex justify-between text-sm font-bold text-gray-700">
                                <span>$10</span>
                                <span>$180</span>
                            </div>
                            <button className="mt-4 text-gray-500 text-sm uppercase font-bold tracking-wider hover:text-[#EF233C]">Filter</button>
                        </div>

                        {/* Filter By Size */}
                        <div>
                            <h3 className="text-xl font-bold text-[#1A1A1A] mb-6">Filter By Size</h3>
                            <div className="flex flex-wrap gap-2">
                                {['L', 'M', 'S', 'XS'].map(size => (
                                    <span key={size} className="w-10 h-10 flex items-center justify-center border border-gray-200 rounded text-gray-600 font-bold text-sm hover:bg-[#EF233C] hover:text-white hover:border-[#EF233C] transition-colors cursor-pointer">
                                        {size}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Product Tags */}
                        <div>
                            <h3 className="text-xl font-bold text-[#1A1A1A] mb-6">Product Tags</h3>
                            <div className="flex flex-wrap gap-3">
                                {['Chicken', 'Healthy', 'Food', 'Pizza', 'Burger'].map(tag => (
                                    <span key={tag} className="px-4 py-2 border border-gray-200 rounded-full text-gray-500 text-xs font-bold uppercase hover:text-[#EF233C] hover:border-[#EF233C] transition-colors cursor-pointer">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Main Content - Menu List */}
                    <div className="lg:col-span-3 space-y-6">
                        {menuItems.map((item) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="bg-white rounded-lg border border-gray-100 p-6 flex flex-col md:flex-row items-center gap-8 shadow-sm hover:shadow-lg transition-shadow"
                            >
                                {/* Image */}
                                <div className="shrink-0">
                                    <img src={item.image} alt={item.name} className="w-48 h-48 object-contain" />
                                </div>

                                {/* Content */}
                                <div className="flex-1 space-y-4 text-center md:text-left">
                                    <h2 className="text-2xl font-bold text-[#1A1A1A]">{item.name}</h2>
                                    <p className="text-gray-500 text-sm leading-relaxed">
                                        {item.desc}
                                    </p>

                                    <div className="flex items-center justify-center md:justify-start gap-4 pt-2">
                                        {/* Size Dropdown */}
                                        <div className="relative">
                                            <div className="border border-gray-200 rounded-full pl-4 pr-10 py-2 text-sm font-bold text-gray-600 cursor-pointer flex items-center gap-2">
                                                Large
                                                <div className="absolute right-0 top-0 h-full w-10 bg-[#FFB703] rounded-r-full flex items-center justify-center text-white">
                                                    <svg width="10" height="6" viewBox="0 0 10 6" fill="currentColor">
                                                        <path d="M5 6L0 0H10L5 6Z" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Price */}
                                        <span className="text-2xl font-extrabold text-[#EF233C]">${item.price.toFixed(2)}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </div>
        </div>
    );
};

export default DemoMenu;
