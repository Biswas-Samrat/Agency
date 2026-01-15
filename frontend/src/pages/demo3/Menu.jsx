import { Link } from 'react-router-dom';
import { restaurantData } from '../../data/restaurantData';
import { motion } from 'framer-motion';
import MenuHero from './assets/menu/hero/hero.png';
import WorkingHoursImg from './assets/homepage/Working hours.png';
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

const DemoMenu = () => {
    const demo = restaurantData[3];

    return (
        <div className="bg-stone-50 min-h-screen">
            {/* Page Header */}
            <div className="relative h-[40vh] min-h-[300px] flex items-center justify-center bg-stone-900 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-70"
                    style={{ backgroundImage: `url('${MenuHero}')` }}
                ></div>
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="relative z-10 text-center text-white">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-bold font-serif mb-4"
                    >
                        Our Menu
                    </motion.h1>
                    <p className="text-lg uppercase tracking-widest opacity-90">Crafted with passion</p>
                </div>
            </div>

            {/* Drinks Section */}
            <section className="bg-[#0B1315] py-24 px-4 text-white font-sans">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl md:text-7xl font-serif mb-6 font-cormorant">Drinks</h2>
                        <p className="text-gray-400 font-light text-lg">
                            Porro eveniet, autem ipsam corrupti consectetur cum.<br />
                            Repudiandae dignissimos fugiat sit nam.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
                        {/* Drink 1 */}
                        <div className="flex bg-[#121E21] p-0 group hover:bg-white/5 transition-colors">
                            <div className="w-32 h-32 md:w-40 md:h-40 shrink-0 overflow-hidden">
                                <img src={DarkCoffee} alt="Dark Coffee" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            </div>
                            <div className="flex-1 p-6 flex flex-col justify-center">
                                <div className="flex items-end justify-between mb-3">
                                    <h3 className="text-2xl font-serif font-cormorant shrink-0 bg-[#121E21] group-hover:bg-transparent pr-2 z-10">Dark Coffee</h3>
                                    <span className="mb-2 h-[4px] border-b-2 border-dotted border-white/20 flex-grow -ml-2 -mr-2"></span>
                                    <span className="text-xl font-bold pl-2 shrink-0 bg-[#121E21] group-hover:bg-transparent z-10">$1.50</span>
                                </div>
                                <p className="text-gray-400 text-sm font-light leading-relaxed">
                                    Consectetur adipisicing elit. Soluta, impedit, saepe.
                                </p>
                            </div>
                        </div>

                        {/* Drink 2 */}
                        <div className="flex bg-[#121E21] p-0 group hover:bg-white/5 transition-colors">
                            <div className="w-32 h-32 md:w-40 md:h-40 shrink-0 overflow-hidden">
                                <img src={EspressoMartini} alt="Espresso Martini" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            </div>
                            <div className="flex-1 p-6 flex flex-col justify-center">
                                <div className="flex items-end justify-between mb-3">
                                    <h3 className="text-2xl font-serif font-cormorant shrink-0 bg-[#121E21] group-hover:bg-transparent pr-2 z-10">Espresso Martini</h3>
                                    <span className="mb-2 h-[4px] border-b-2 border-dotted border-white/20 flex-grow -ml-2 -mr-2"></span>
                                    <span className="text-xl font-bold pl-2 shrink-0 bg-[#121E21] group-hover:bg-transparent z-10">$3.50</span>
                                </div>
                                <p className="text-gray-400 text-sm font-light leading-relaxed">
                                    Consectetur adipisicing elit. Soluta, impedit, saepe.
                                </p>
                            </div>
                        </div>

                        {/* Drink 3 */}
                        <div className="flex bg-[#121E21] p-0 group hover:bg-white/5 transition-colors">
                            <div className="w-32 h-32 md:w-40 md:h-40 shrink-0 overflow-hidden">
                                <img src={CoffeeBeverage} alt="Coffee Beverage" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            </div>
                            <div className="flex-1 p-6 flex flex-col justify-center">
                                <div className="flex items-end justify-between mb-3">
                                    <h3 className="text-2xl font-serif font-cormorant shrink-0 bg-[#121E21] group-hover:bg-transparent pr-2 z-10">Coffee Beverage</h3>
                                    <span className="mb-2 h-[4px] border-b-2 border-dotted border-white/20 flex-grow -ml-2 -mr-2"></span>
                                    <span className="text-xl font-bold pl-2 shrink-0 bg-[#121E21] group-hover:bg-transparent z-10">$4.99</span>
                                </div>
                                <p className="text-gray-400 text-sm font-light leading-relaxed">
                                    Consectetur adipisicing elit. Soluta, impedit, saepe.
                                </p>
                            </div>
                        </div>

                        {/* Drink 4 */}
                        <div className="flex bg-[#121E21] p-0 group hover:bg-white/5 transition-colors">
                            <div className="w-32 h-32 md:w-40 md:h-40 shrink-0 overflow-hidden">
                                <img src={ColdAmericano} alt="Cold Americano" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            </div>
                            <div className="flex-1 p-6 flex flex-col justify-center">
                                <div className="flex items-end justify-between mb-3">
                                    <h3 className="text-2xl font-serif font-cormorant shrink-0 bg-[#121E21] group-hover:bg-transparent pr-2 z-10">Cold Americano</h3>
                                    <span className="mb-2 h-[4px] border-b-2 border-dotted border-white/20 flex-grow -ml-2 -mr-2"></span>
                                    <span className="text-xl font-bold pl-2 shrink-0 bg-[#121E21] group-hover:bg-transparent z-10">$4.99</span>
                                </div>
                                <p className="text-gray-400 text-sm font-light leading-relaxed">
                                    Consectetur adipisicing elit. Soluta, impedit, saepe.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Desserts Section */}
            <section className="bg-[#0B1315] py-24 px-4 text-white font-sans border-t border-white/5">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl md:text-7xl font-serif mb-6 font-cormorant">Desserts</h2>
                        <p className="text-gray-400 font-light text-lg">
                            Porro eveniet, autem ipsam corrupti consectetur cum.<br />
                            Repudiandae dignissimos fugiat sit nam.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
                        {/* Dessert 1 */}
                        <div className="flex bg-[#121E21] p-0 group hover:bg-white/5 transition-colors">
                            <div className="w-32 h-32 md:w-40 md:h-40 shrink-0 overflow-hidden">
                                <img src={Croissants} alt="Croissants" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            </div>
                            <div className="flex-1 p-6 flex flex-col justify-center">
                                <div className="flex items-end justify-between mb-3">
                                    <h3 className="text-2xl font-serif font-cormorant shrink-0 bg-[#121E21] group-hover:bg-transparent pr-2 z-10">Croissants</h3>
                                    <span className="mb-2 h-[4px] border-b-2 border-dotted border-white/20 flex-grow -ml-2 -mr-2"></span>
                                    <span className="text-xl font-bold pl-2 shrink-0 bg-[#121E21] group-hover:bg-transparent z-10">$6.99</span>
                                </div>
                                <p className="text-gray-400 text-sm font-light leading-relaxed">
                                    Consectetur adipisicing elit. Soluta, impedit, saepe.
                                </p>
                            </div>
                        </div>

                        {/* Dessert 2 */}
                        <div className="flex bg-[#121E21] p-0 group hover:bg-white/5 transition-colors">
                            <div className="w-32 h-32 md:w-40 md:h-40 shrink-0 overflow-hidden">
                                <img src={FruityCake} alt="Fruity Cake" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            </div>
                            <div className="flex-1 p-6 flex flex-col justify-center">
                                <div className="flex items-end justify-between mb-3">
                                    <h3 className="text-2xl font-serif font-cormorant shrink-0 bg-[#121E21] group-hover:bg-transparent pr-2 z-10">Fruity Cake</h3>
                                    <span className="mb-2 h-[4px] border-b-2 border-dotted border-white/20 flex-grow -ml-2 -mr-2"></span>
                                    <span className="text-xl font-bold pl-2 shrink-0 bg-[#121E21] group-hover:bg-transparent z-10">$6.75</span>
                                </div>
                                <p className="text-gray-400 text-sm font-light leading-relaxed">
                                    Consectetur adipisicing elit. Soluta, impedit, saepe.
                                </p>
                            </div>
                        </div>

                        {/* Dessert 3 */}
                        <div className="flex bg-[#121E21] p-0 group hover:bg-white/5 transition-colors">
                            <div className="w-32 h-32 md:w-40 md:h-40 shrink-0 overflow-hidden">
                                <img src={Cupcakes} alt="Cupcakes" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            </div>
                            <div className="flex-1 p-6 flex flex-col justify-center">
                                <div className="flex items-end justify-between mb-3">
                                    <h3 className="text-2xl font-serif font-cormorant shrink-0 bg-[#121E21] group-hover:bg-transparent pr-2 z-10">Cupcakes</h3>
                                    <span className="mb-2 h-[4px] border-b-2 border-dotted border-white/20 flex-grow -ml-2 -mr-2"></span>
                                    <span className="text-xl font-bold pl-2 shrink-0 bg-[#121E21] group-hover:bg-transparent z-10">$8.50</span>
                                </div>
                                <p className="text-gray-400 text-sm font-light leading-relaxed">
                                    Consectetur adipisicing elit. Soluta, impedit, saepe.
                                </p>
                            </div>
                        </div>

                        {/* Dessert 4 */}
                        <div className="flex bg-[#121E21] p-0 group hover:bg-white/5 transition-colors">
                            <div className="w-32 h-32 md:w-40 md:h-40 shrink-0 overflow-hidden">
                                <img src={Pancakes} alt="Pancakes" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            </div>
                            <div className="flex-1 p-6 flex flex-col justify-center">
                                <div className="flex items-end justify-between mb-3">
                                    <h3 className="text-2xl font-serif font-cormorant shrink-0 bg-[#121E21] group-hover:bg-transparent pr-2 z-10">Pancakes</h3>
                                    <span className="mb-2 h-[4px] border-b-2 border-dotted border-white/20 flex-grow -ml-2 -mr-2"></span>
                                    <span className="text-xl font-bold pl-2 shrink-0 bg-[#121E21] group-hover:bg-transparent z-10">$9.50</span>
                                </div>
                                <p className="text-gray-400 text-sm font-light leading-relaxed">
                                    Consectetur adipisicing elit. Soluta, impedit, saepe.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Dishes Section */}
            <section className="bg-[#0B1315] py-24 px-4 text-white font-sans border-t border-white/5">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl md:text-7xl font-serif mb-6 font-cormorant">Dishes</h2>
                        <p className="text-gray-400 font-light text-lg">
                            Porro eveniet, autem ipsam corrupti consectetur cum.<br />
                            Repudiandae dignissimos fugiat sit nam.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
                        {/* Dish 1 */}
                        <div className="flex bg-[#121E21] p-0 group hover:bg-white/5 transition-colors">
                            <div className="w-32 h-32 md:w-40 md:h-40 shrink-0 overflow-hidden">
                                <img src={BaconEggs} alt="Bacon & Eggs" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            </div>
                            <div className="flex-1 p-6 flex flex-col justify-center">
                                <div className="flex items-end justify-between mb-3">
                                    <h3 className="text-2xl font-serif font-cormorant shrink-0 bg-[#121E21] group-hover:bg-transparent pr-2 z-10">Bacon & Eggs</h3>
                                    <span className="mb-2 h-[4px] border-b-2 border-dotted border-white/20 flex-grow -ml-2 -mr-2"></span>
                                    <span className="text-xl font-bold pl-2 shrink-0 bg-[#121E21] group-hover:bg-transparent z-10">$5.50</span>
                                </div>
                                <p className="text-gray-400 text-sm font-light leading-relaxed">
                                    Consectetur adipisicing elit. Soluta, impedit, saepe.
                                </p>
                            </div>
                        </div>

                        {/* Dish 2 */}
                        <div className="flex bg-[#121E21] p-0 group hover:bg-white/5 transition-colors">
                            <div className="w-32 h-32 md:w-40 md:h-40 shrink-0 overflow-hidden">
                                <img src={FruitSalad} alt="Fruit Salad" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            </div>
                            <div className="flex-1 p-6 flex flex-col justify-center">
                                <div className="flex items-end justify-between mb-3">
                                    <h3 className="text-2xl font-serif font-cormorant shrink-0 bg-[#121E21] group-hover:bg-transparent pr-2 z-10">Fruit Salad</h3>
                                    <span className="mb-2 h-[4px] border-b-2 border-dotted border-white/20 flex-grow -ml-2 -mr-2"></span>
                                    <span className="text-xl font-bold pl-2 shrink-0 bg-[#121E21] group-hover:bg-transparent z-10">$4.50</span>
                                </div>
                                <p className="text-gray-400 text-sm font-light leading-relaxed">
                                    Consectetur adipisicing elit. Soluta, impedit, saepe.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Working Hours Section */}
            <section className="relative py-20 px-4 bg-cover bg-center" style={{ backgroundImage: `url(${WorkingHoursImg})` }}>
                <div className="absolute inset-0 bg-black/60"></div>
                <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

                    {/* Left Side */}
                    <div className="text-white">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="w-8 h-[2px] bg-[#D48D55]"></span>
                            <span className="text-[#D48D55] uppercase tracking-[0.2em] font-bold text-sm">Reservation</span>
                        </div>
                        <h2 className="text-5xl md:text-7xl font-serif mb-6 font-cormorant leading-tight">
                            WORKING HOURS
                        </h2>
                        <p className="text-gray-300 text-lg mb-10 font-light max-w-md">
                            Rolorem, beatae dolorum, praesentium itaque et quam quaerat.
                        </p>
                        <div className="flex items-center gap-8">
                            <Link
                                to="reservation"
                                className="px-10 py-4 bg-[#D48D55] text-white font-bold uppercase tracking-widest hover:bg-[#c07840] transition-colors rounded-sm text-sm"
                            >
                                Book a Table
                            </Link>
                            <Link
                                to="contact"
                                className="text-white font-bold uppercase tracking-widest hover:text-[#D48D55] transition-colors text-sm"
                            >
                                Contact Us
                            </Link>
                        </div>
                    </div>

                    {/* Right Side - Hours Box */}
                    <div className="bg-[#0B1315] p-12 md:p-16 max-w-lg md:ml-auto w-full text-center border border-white/5 shadow-2xl">

                        <div className="mb-10">
                            <h3 className="text-white text-xs font-bold uppercase tracking-[0.2em] mb-6">Sunday to Tuesday</h3>
                            <div className="font-serif text-[#D48D55] text-3xl font-cormorant flex flex-col gap-2">
                                <span>09 : 00</span>
                                <span>22 : 00</span>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-white text-xs font-bold uppercase tracking-[0.2em] mb-6">Friday to Saturday</h3>
                            <div className="font-serif text-[#D48D55] text-3xl font-cormorant flex flex-col gap-2">
                                <span>11 : 00</span>
                                <span>19 : 00</span>
                            </div>
                        </div>

                    </div>
                </div>
            </section>


        </div>
    );
};

export default DemoMenu;
