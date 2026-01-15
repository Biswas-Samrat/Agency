import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// Import demo images
import demo1Img from '../assets/demo9/demo-1.png';
import demo2Img from '../assets/demo9/demo-2.png';
import demo3Img from '../assets/demo9/demo-3.png';
import demo4Img from '../assets/demo9/demo-4.png';
import demo5Img from '../assets/demo9/demo-5.png';
import demo6Img from '../assets/demo9/demo-6.png';
import demo7Img from '../assets/demo9/demo-7.png';
import demo8Img from '../assets/demo9/demo-8.png';
import demo9Img from '../assets/demo9/demo-9.png';

const Restaurant = () => {
    // These would represent the clickable demos
    const demos = [
        { id: 1, name: "First Food", type: "Demo 1", image: demo1Img },
        { id: 2, name: "Fine Dining", type: "Demo 2", image: demo2Img },
        { id: 3, name: "Coffee Shop", type: "Demo 3", image: demo3Img },
        { id: 4, name: "Rincon", type: "Demo 4", image: demo4Img },
        { id: 5, name: "Pizza Shop", type: "Demo 5", image: demo5Img },
        { id: 6, name: "Red Chilli", type: "Demo 6", image: demo6Img },
        { id: 7, name: "Ocean Catch", type: "Demo 7", image: demo7Img },
        { id: 8, name: "Spice Route", type: "Demo 8", image: demo8Img },
        { id: 9, name: "Wilma", type: "Demo 9", image: demo9Img },
    ];

    return (
        <div className="min-h-screen pt-20 pb-20 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-brand-deep mb-4">Our Demos</h1>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Explore our ready-made restaurant templates. Click to preview the live experience.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {demos.map((demo, idx) => (
                        <motion.div
                            key={demo.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group"
                        >
                            <div className="h-56 overflow-hidden">
                                <img
                                    src={demo.image}
                                    alt={demo.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6">
                                <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold mb-3 tracking-wide uppercase">
                                    {demo.type}
                                </span>
                                <h3 className="text-xl font-bold text-brand-deep mb-2">{demo.name} Demo</h3>
                                <p className="text-gray-500 mb-6 text-sm">
                                    A fully responsive {demo.type.toLowerCase()} website with interactive menu and reservation system.
                                </p>
                                <Link to={`/demo/${demo.id}`} className="block w-full text-center py-3 rounded-lg border border-brand-light text-brand-medium hover:bg-brand-medium hover:text-white transition-colors duration-300 font-medium">
                                    View Demo
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Restaurant;
