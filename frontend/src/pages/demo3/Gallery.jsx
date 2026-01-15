import { restaurantData } from '../../data/restaurantData';
import { motion } from 'framer-motion';
import Hero1 from './assets/homepage/Hero (1).png';
import DarkCoffee from './assets/menu/Item/Drinks/Dark Coffee.png';
import EspressoMartini from './assets/menu/Item/Drinks/Espresso Martini.png';
import CoffeeBeverage from './assets/menu/Item/Drinks/Coffee Beverage.png';
import ColdAmericano from './assets/menu/Item/Drinks/Cold Americano.png';
import Croissants from './assets/menu/Item/Desserts/Croissants.png';
import FruityCake from './assets/menu/Item/Desserts/Fruity Cake.png';
import Cupcakes from './assets/menu/Item/Desserts/Cupcakes.png';
import Pancakes from './assets/menu/Item/Desserts/Pancakes.png';
import BaconEggs from './assets/menu/Item/Dishes/Bacon & Eggs.png';
import FruitSalad from './assets/menu/Item/Dishes/Fruit Salad.png';

const DemoGallery = () => {
    const images = [
        DarkCoffee, EspressoMartini, CoffeeBeverage, ColdAmericano,
        Croissants, FruityCake, Cupcakes, Pancakes,
        BaconEggs, FruitSalad, Hero1
    ];

    return (
        <div className="min-h-screen bg-[#0B1315] text-white">
            {/* Page Header */}
            <div className="relative h-[40vh] min-h-[300px] flex items-center justify-center bg-stone-900 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-60"
                    style={{ backgroundImage: `url('${Hero1}')` }}
                ></div>
                <div className="absolute inset-0 bg-black/50"></div>
                <div className="relative z-10 text-center text-white">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-bold font-serif mb-4 font-cormorant"
                    >
                        Our Gallery
                    </motion.h1>
                    <p className="text-lg uppercase tracking-widest opacity-90 text-[#D48D55]">A glimpse into our world</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-24">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {images.map((img, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="aspect-square relative group overflow-hidden shadow-2xl cursor-pointer border border-white/5 bg-[#121E21]"
                        >
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                                style={{ backgroundImage: `url('${img}')` }}
                            ></div>
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <div className="border border-[#D48D55] p-4">
                                    <span className="text-white font-serif italic text-2xl font-cormorant">View Fullsize</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DemoGallery;
