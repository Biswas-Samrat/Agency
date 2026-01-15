import { restaurantData } from '../../data/restaurantData';
import { motion } from 'framer-motion';

import { Link } from 'react-router-dom';

import history1 from './assets/abaout/pp1/1 (1).png';
import history2 from './assets/abaout/pp1/1 (2).png';
import history3 from './assets/abaout/pp1/1 (3).png';

import chooseUsImg from './assets/abaout/pp2/imgi_12_about04.png';

import chef1 from './assets/abaout/pp3/imgi_13_team01.png';
import chef2 from './assets/abaout/pp3/imgi_14_team02.png';
import chef3 from './assets/abaout/pp3/imgi_15_team03.png';
import chef4 from './assets/abaout/pp3/imgi_16_team04.png';

const DemoAbout = () => {
    const demo = restaurantData[5];

    return (
        <div className="min-h-screen">
            {/* Header / Hero Section */}
            <div className="py-24 px-4 bg-[#F9F6F0] flex flex-col items-center justify-center">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-4xl md:text-5xl font-extrabold text-[#1A1A1A] mb-4 font-sans"
                >
                    About Us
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
                    <span className="text-[#EF233C]">About Us</span>
                </motion.div>
            </div>

            {/* History Section */}
            <div className="max-w-7xl mx-auto px-4 py-20">
                <div className="flex flex-col gap-12">

                    {/* Top Row: Image & Text */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Pizza Slice Image */}
                        <div className="relative">
                            <motion.img
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                src={history1}
                                alt="Pizza Slice"
                                className="w-full rounded-tl-3xl rounded-tr-[100px] rounded-bl-3xl rounded-br-3xl shadow-xl"
                            />
                        </div>

                        {/* Text Content */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <h4 className="text-[#EF233C] font-bold tracking-widest uppercase text-sm">Panpie History</h4>
                            <h2 className="text-4xl md:text-5xl font-extrabold text-[#1A1A1A] leading-tight">
                                Serving Pizzas By The <br />
                                Slice <span className="text-[#FFB703]">Since 1987</span>
                            </h2>
                            <p className="text-gray-500 leading-relaxed">
                                Our Pizzahen an unknown printer took a galley type and scrambled make type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularisedsheets containing.
                            </p>
                        </motion.div>
                    </div>

                    {/* Bottom Row: Grid of 4 (Stamp, Oven, Couple, Sketch) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-center mt-8">

                        {/* 1. Stamp SVG (Placeholder for 'Pizzaw' stamp) */}
                        <div className="flex justify-center items-center opacity-20">
                            {/* Simple SVG representation of the stamp */}
                            <svg width="150" height="150" viewBox="0 0 100 100" className="text-gray-400 fill-current">
                                <path d="M50 10 L90 90 L10 90 Z" fill="none" stroke="currentColor" strokeWidth="2" />
                                <text x="50" y="60" textAnchor="middle" fontSize="12" fontWeight="bold">EST.</text>
                                <text x="50" y="80" textAnchor="middle" fontSize="14" fontWeight="bold">1989</text>
                                <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="1" strokeDasharray="4 2" fill="none" />
                            </svg>
                        </div>

                        {/* 2. Oven Image with Play Button */}
                        <div className="relative group cursor-pointer">
                            <img
                                src={history2}
                                alt="Pizza Oven"
                                className="w-full h-48 object-cover rounded-tl-[60px] rounded-tr-3xl rounded-bl-3xl rounded-br-3xl shadow-lg"
                            />
                            {/* Play Button Overlay */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="bg-[#EF233C] text-white p-4 rounded-full shadow-xl transform group-hover:scale-110 transition-transform duration-300">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                                        <path d="M5 3l14 9-14 9V3z" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        {/* 3. Couple Eating Image */}
                        <div>
                            <img
                                src={history3}
                                alt="Happy Couple"
                                className="w-full h-48 object-cover rounded-tl-3xl rounded-tr-3xl rounded-bl-3xl rounded-br-[60px] shadow-lg"
                            />
                        </div>

                        {/* 4. Pizza Sketch SVG */}
                        <div className="flex justify-center items-center opacity-30">
                            <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500">
                                <circle cx="12" cy="12" r="10" />
                                <path d="M12 2 L12 22" />
                                <path d="M2 12 L22 12" />
                                <path d="M4.93 4.93 L19.07 19.07" />
                                <path d="M19.07 4.93 L4.93 19.07" />
                                <circle cx="16" cy="8" r="1" fill="currentColor" opacity="0.5" />
                                <circle cx="8" cy="16" r="1" fill="currentColor" opacity="0.5" />
                                <circle cx="8" cy="8" r="1" fill="currentColor" opacity="0.5" />
                                <circle cx="16" cy="16" r="1" fill="currentColor" opacity="0.5" />
                            </svg>
                        </div>

                    </div>

                </div>
            </div>

            {/* Why People Choose Us Section */}
            <div className="relative w-full py-20 md:py-32 bg-[#FDF8F5] overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                        {/* Left Content */}
                        <div className="space-y-8">
                            <div>
                                <h4 className="text-[#EF233C] font-bold tracking-widest uppercase text-sm mb-2">Why People Choose Us</h4>
                                <h2 className="text-4xl md:text-5xl font-extrabold text-[#1A1A1A] leading-tight">
                                    Panpie is The Best Pizza <br />
                                    Restaurant in Town
                                </h2>
                            </div>

                            <p className="text-gray-500 leading-relaxed">
                                Pizza hen an unknown printer took a galley of type and scrambled it to make cimen books survived not only five centuries area Pizza hen an unknown a type specimenlt has survived not book.
                            </p>

                            {/* Features Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
                                {/* Feature 1 */}
                                <div className="flex gap-4">
                                    <div className="shrink-0 text-[#FFB703]">
                                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-[#1A1A1A]">Quality Chees</h4>
                                        <p className="text-sm text-gray-500 mt-1">Pizza ummy text of the printing typesetting Industrorem</p>
                                    </div>
                                </div>

                                {/* Feature 2 */}
                                <div className="flex gap-4">
                                    <div className="shrink-0 text-[#FFB703]">
                                        {/* Meat Icon Placeholder */}
                                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                            <path d="M19 5c-1.5 0-3 .5-4 1.5-1-1-2.5-1.5-4-1.5S7 5.5 6 6.5C5 5.5 3.5 5 2 5v14c0 1.1.9 2 2 2 1.5 0 3-.5 4-1.5 1 1 2.5 1.5 4 1.51 1.5 0 3-.5 4-1.5 1 1 2.5 1.5 4 1.5V5z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-[#1A1A1A]">100% Halal Meat</h4>
                                        <p className="text-sm text-gray-500 mt-1">Pizza ummy text of the printing typesetting Industrorem</p>
                                    </div>
                                </div>

                                {/* Feature 3 */}
                                <div className="flex gap-4">
                                    <div className="shrink-0 text-[#FFB703]">
                                        {/* Bread Icon Placeholder */}
                                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                            <path d="M20 9C20 9 20 5 12 5C4 5 4 9 4 9C4 9 2 11 2 13C2 15 4 19 12 19C20 19 22 15 22 13C22 11 20 9 20 9Z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-[#1A1A1A]">Soft Crust</h4>
                                        <p className="text-sm text-gray-500 mt-1">Pizza ummy text of the printing typesetting Industrorem</p>
                                    </div>
                                </div>

                                {/* Feature 4 */}
                                <div className="flex gap-4">
                                    <div className="shrink-0 text-[#FFB703]">
                                        {/* Fries Icon Placeholder */}
                                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                            <path d="M4 2v10M8 2v10M12 2v10M16 2v10M20 2v10M2 16h20M4 22h16" />
                                            <path d="M6 16v6M18 16v6" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-[#1A1A1A]">Crunchi French Fry</h4>
                                        <p className="text-sm text-gray-500 mt-1">Pizza ummy text of the printing typesetting Industrorem</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Image */}
                        <div className="relative flex justify-end">
                            {/* Decorative Spark/Explosion SVG */}
                            <svg className="absolute -top-12 left-0 md:left-20 w-32 h-32 text-[#EF233C] z-20" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                                <path d="M50 50 L50 20M50 50 L80 50M50 50 L20 50M50 50 L50 80 M70 30 L50 50 M30 30 L50 50 M70 70 L50 50 M30 70 L50 50" opacity="0.8" />
                            </svg>

                            <img
                                src={chooseUsImg}
                                alt="Delicious Pizza"
                                className="w-[120%] max-w-none md:max-w-3xl object-contain drop-shadow-2xl relative z-10 translate-x-12 md:translate-x-0"
                            />
                        </div>

                    </div>
                </div>
            </div>

            {/* Chefs Section */}
            < div className="w-full py-20 md:py-32 bg-white" >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
                    <h4 className="text-[#EF233C] font-bold tracking-widest uppercase text-sm mb-4">Experienced Chefs</h4>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-[#1A1A1A] leading-tight max-w-2xl mx-auto">
                        Let’s Introduce Our Experte Master Chefs
                    </h2>
                </div>

                <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0">
                    {[
                        { img: chef1, name: "Chef 1" },
                        { img: chef2, name: "Chef 2", filter: "grayscale" },
                        { img: chef3, name: "Chef 3" },
                        { img: chef4, name: "Chef 4" }
                    ].map((chef, index) => (
                        <div key={index} className="relative group overflow-hidden h-[400px]">
                            <img
                                src={chef.img}
                                alt={chef.name}
                                className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${chef.filter ? 'grayscale group-hover:grayscale-0 transition-all duration-500' : ''}`}
                            />
                            {/* Overlay (Optional - usually shows social icons on hover) */}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                {/* Can add social icons here if needed later */}
                            </div>
                        </div>
                    ))}
                </div>
            </div >
        </div >
    );
};

export default DemoAbout;
