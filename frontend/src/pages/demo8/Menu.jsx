import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Eye, Star } from 'lucide-react';

// Menu images
import heroImg from './asssets/menu/menu_hero.png';
import menuItem1 from './asssets/menu/item (1).png';
import menuItem2 from './asssets/menu/item (2).png';
import menuItem3 from './asssets/menu/item (3).png';
import menuItem4 from './asssets/menu/item (4).png';
import menuItem5 from './asssets/menu/item (5).png';
import menuItem6 from './asssets/menu/item (6).png';
import menuItem7 from './asssets/menu/item (7).png';
import menuItem8 from './asssets/menu/item (8).png';

const DemoMenu = () => {
    const categories = ['All Categories', 'Perch Fish', 'Lobster', 'Shrimps', 'Red Crab'];

    const menuItems = [
        { img: menuItem1, name: "Quisque diam lorem interdum", rating: 5, price: "$35 - $25" },
        { img: menuItem2, name: "Quis autem vel lorem", rating: 4, price: "$35 - $25" },
        { img: menuItem3, name: "Meat kebab Vagetables", rating: 4, price: "$35 - $25" },
        { img: menuItem4, name: "Diam quisque lorem", rating: 5, price: "$35 - $25" },
        { img: menuItem5, name: "Meat kebab Vagetables", rating: 5, price: "$35 - $25" },
        { img: menuItem6, name: "Fried Chicken, Biryani", rating: 4, price: "$35 - $25" },
        { img: menuItem7, name: "Fried Chicken, Biryani", rating: 4, price: "$35 - $25" },
        { img: menuItem8, name: "Rice and curry Pakistani", rating: 4, price: "$35 - $25" },
    ];

    const renderStars = (rating) => {
        return [...Array(5)].map((_, i) => (
            <Star
                key={i}
                size={14}
                className={i < rating ? 'fill-[#F5A623] text-[#F5A623]' : 'text-gray-300'}
            />
        ));
    };

    return (
        <div className="bg-[#FFF8F0] min-h-screen font-sans">
            {/* Hero Section */}
            <div className="relative h-[250px] md:h-[300px] overflow-hidden">
                <img
                    src={heroImg}
                    alt="Menu Hero"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-5xl font-bold mb-2"
                    >
                        Menu Page
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-sm opacity-80"
                    >
                        <Link to="/demo/8" className="hover:text-[#F5A623]">Home</Link> / Menu
                    </motion.p>
                </div>
            </div>

            {/* Menu Section */}
            <section className="py-16 md:py-24 px-4 md:px-8 lg:px-16">
                <div className="max-w-7xl mx-auto">
                    {/* Section Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <span className="text-[#E74C3C] font-handwriting text-xl md:text-2xl italic mb-4 block">
                            Special Menu
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1a1a2e] mb-8">
                            Our Specials Menu
                        </h2>

                        {/* Category Filters */}
                        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
                            {categories.map((cat, index) => (
                                <button
                                    key={cat}
                                    className={`font-medium text-sm md:text-base transition-colors ${index === 0 ? 'text-[#E74C3C] border-b-2 border-[#E74C3C]' : 'text-gray-600 hover:text-[#E74C3C]'}`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </motion.div>

                    {/* Menu Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {menuItems.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group"
                            >
                                {/* Image */}
                                <div className="h-48 md:h-52 overflow-hidden bg-gray-50 flex items-center justify-center p-4">
                                    <img
                                        src={item.img}
                                        alt={item.name}
                                        className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>

                                {/* Content */}
                                <div className="p-5 text-center">
                                    <h3 className="font-semibold text-[#1a1a2e] mb-2 text-sm md:text-base">
                                        {item.name}
                                    </h3>

                                    {/* Rating */}
                                    <div className="flex justify-center gap-1 mb-2">
                                        {renderStars(item.rating)}
                                    </div>

                                    {/* Price */}
                                    <p className="text-gray-600 font-medium mb-4">{item.price}</p>

                                    {/* Action Buttons */}
                                    <div className="flex justify-center gap-2">
                                        <button className="w-9 h-9 border border-gray-200 rounded flex items-center justify-center hover:bg-[#F5A623] hover:border-[#F5A623] hover:text-white transition-colors">
                                            <Heart size={16} />
                                        </button>
                                        <button className="w-9 h-9 border border-gray-200 rounded flex items-center justify-center hover:bg-[#F5A623] hover:border-[#F5A623] hover:text-white transition-colors">
                                            <ShoppingCart size={16} />
                                        </button>
                                        <button className="w-9 h-9 border border-gray-200 rounded flex items-center justify-center hover:bg-[#F5A623] hover:border-[#F5A623] hover:text-white transition-colors">
                                            <Eye size={16} />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default DemoMenu;
