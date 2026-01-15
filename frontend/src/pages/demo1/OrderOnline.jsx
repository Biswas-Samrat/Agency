import { restaurantData } from '../../data/restaurantData';
import { motion } from 'framer-motion';
import { ShoppingBag, Star, Clock } from 'lucide-react';

const DemoOrderOnline = () => {
    const demo = restaurantData[1];

    // Reusing the menu categories for the "Order" view or simplified version
    const categories = [
        { name: "Burgers", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500" },
        { name: "Sandwiches", img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=500" },
        { name: "Fried Chicken", img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=500" },
        { name: "Pizza", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=500" },
        { name: "Drinks", img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=500" },
        { name: "Desserts", img: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=500" },
    ];

    return (
        <div className="bg-slate-50 min-h-screen pb-24">
            {/* Hero */}
            <div className="bg-red-600 py-16 px-4 mb-12">
                <div className="max-w-7xl mx-auto text-center text-white">
                    <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4">Order Online</h1>
                    <p className="text-xl opacity-90">Fast delivery directly to your doorstep</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Sidebar - Categories */}
                    <div className="lg:col-span-1">
                        <div className="bg-white p-6 rounded-2xl shadow-lg sticky top-24">
                            <h3 className="text-xl font-bold mb-6 border-b pb-4">Categories</h3>
                            <ul className="space-y-3">
                                {categories.map((cat) => (
                                    <li key={cat.name} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors group">
                                        <img src={cat.img} alt={cat.name} className="w-10 h-10 rounded-full object-cover" />
                                        <span className="font-medium text-gray-700 group-hover:text-red-600">{cat.name}</span>
                                        <span className="ml-auto text-gray-400 text-sm">→</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Main Content - Popular Items */}
                    <div className="lg:col-span-2">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-3xl font-bold text-gray-800">Popular Now</h2>
                            <div className="flex gap-2 text-sm">
                                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full flex items-center gap-1">
                                    <Clock size={14} /> 20-30 min
                                </span>
                                <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full flex items-center gap-1">
                                    <Star size={14} /> 4.9 (500+)
                                </span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {[1, 2, 3, 4, 5, 6].map((item) => (
                                <div key={item} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group">
                                    <div className="h-48 overflow-hidden relative">
                                        <img
                                            src={categories[item % categories.length].img}
                                            alt="Food Item"
                                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                        />
                                        <button className="absolute bottom-3 right-3 bg-white p-2 rounded-full shadow-lg text-red-600 hover:bg-red-600 hover:text-white transition-colors">
                                            <ShoppingBag size={20} />
                                        </button>
                                    </div>
                                    <div className="p-5">
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="font-bold text-lg">Delicious Item {item}</h3>
                                            <span className="font-bold text-red-600">$12.99</span>
                                        </div>
                                        <p className="text-gray-500 text-sm mb-4">Savory perfection with every bite.</p>
                                        <button className="w-full py-2 border-2 border-gray-200 rounded-lg font-bold text-gray-600 hover:border-red-600 hover:text-red-600 transition-colors">
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DemoOrderOnline;
