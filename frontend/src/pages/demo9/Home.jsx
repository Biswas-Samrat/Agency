import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Settings, Heart, LayoutGrid, ShoppingCart } from 'lucide-react';

// Images
import heroImg from './assets/home/hero/hero.png';
import leafLeft from './assets/home/hero/imgi_21_home-leaf-right.png';
import leafRight from './assets/home/hero/imgi_22_image-from-rawpixel-id-2343322-png.png';
import restaurantImg from './assets/home/hhh/ll.png';
import chefBg from './assets/home/hhhu/bg.png';
import chefDish from './assets/home/hhhu/item.png';
import dividerDish from './assets/home/ff/iteme.png';
// Instagram images
import instaImg1 from './assets/home/www/item (1).png';
import instaImg2 from './assets/home/www/item (2).png';
import instaImg3 from './assets/home/www/item (3).png';
import instaImg4 from './assets/home/www/item (4).png';
import instaImg5 from './assets/home/www/item (5).png';
import instaImg6 from './assets/home/www/item (6).png';

const DemoHome = () => {

    return (
        <div className="bg-[#1a1a1a] min-h-screen font-sans text-white">
            {/* Hero Section */}
            <section className="relative h-screen overflow-hidden bg-[#ca9c5e]">
                {/* Background Image */}
                <div
                    className="absolute inset-1 md:inset-2 bg-cover bg-center border-1 border-[#ca9c5e]"
                    style={{ backgroundImage: `url(${heroImg})` }}
                >
                    <div className="absolute inset-0 bg-black/30"></div>
                </div>

                {/* Decorative Leaves */}
                <img
                    src={leafLeft}
                    alt=""
                    className="absolute bottom-0 left-0 mt-20 w-[180px] md:w-[280px] lg:w-[350px] h-auto object-contain pointer-events-none z-10"
                    style={{ marginTop: '80px' }}
                />
                <img
                    src={leafRight}
                    alt=""
                    className="absolute bottom-0 right-0 w-[200px] md:w-[320px] lg:w-[420px] h-auto object-contain pointer-events-none z-10"
                    style={{ marginTop: '80px' }}
                />

                {/* Side Icons */}
                <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-20 hidden md:flex">
                    <button className="w-10 h-10 border border-white/30 rounded flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                        <Settings size={18} />
                    </button>
                    <button className="w-10 h-10 border border-white/30 rounded flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                        <Heart size={18} />
                    </button>
                    <button className="w-10 h-10 border border-white/30 rounded flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                        <LayoutGrid size={18} />
                    </button>
                    <button className="w-10 h-10 border border-white/30 rounded flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                        <ShoppingCart size={18} />
                    </button>
                </div>

                {/* Hero Content */}
                <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-serif italic mb-6 leading-tight"
                    >
                        Taste The<br />Difference
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-base md:text-lg text-white/80 max-w-md mb-10 leading-relaxed"
                    >
                        When the going gets tough, the tough get grilling.<br />
                        Bringing heat to your meat. No one can compete with<br />
                        our meat.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <Link
                            to="menu"
                            className="inline-block border-2 border-white px-10 py-4 uppercase tracking-[0.3em] text-sm font-medium hover:bg-white hover:text-black transition-colors"
                        >
                            Our Menus
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Special Occasion Section */}
            <section className="bg-[#0d1f1f]">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                    {/* Left - Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="h-[300px] lg:h-[500px]"
                    >
                        <img
                            src={restaurantImg}
                            alt="Restaurant Interior"
                            className="w-full h-full object-cover"
                        />
                    </motion.div>

                    {/* Right - Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex items-center justify-center p-10 lg:p-16"
                    >
                        <div>
                            <span className="text-amber-500 uppercase tracking-[0.3em] text-xs mb-6 block">
                                Your Special Occasion Destination
                            </span>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-amber-500 leading-relaxed">
                                The Wilma is a premium taste<br />
                                that yearns to be <em>savored,</em><br />
                                ground beef between your<br />
                                <em>teeth</em>
                            </h2>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Chef Recommend Section */}
            <section className="relative overflow-hidden">
                {/* Background */}
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${chefBg})` }}
                >
                    <div className="absolute inset-0 bg-[#0d1f1f]/90"></div>
                </div>

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 items-center">
                    {/* Left - Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="p-10 lg:p-20"
                    >
                        <span className="text-white/60 uppercase tracking-[0.3em] text-xs mb-6 block">
                            Delight In Every Bite
                        </span>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif italic text-white leading-tight mb-6">
                            Our Chef<br />Recommend
                        </h2>
                        <p className="text-white/60 leading-relaxed mb-8 max-w-md">
                            Exercitation photo booth stumptown tote bag Banksy, elit
                            small batch freegan sed. Craft beer elit seitan exercitation.
                        </p>
                        <Link
                            to="menu"
                            className="inline-block border-2 border-white text-white px-8 py-4 uppercase tracking-[0.2em] text-sm font-medium hover:bg-white hover:text-black transition-colors"
                        >
                            View Menus
                        </Link>
                    </motion.div>

                    {/* Right - Image */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="h-[350px] lg:h-[500px] flex items-center justify-center p-8"
                    >
                        <img
                            src={chefDish}
                            alt="Chef's Recommended Dish"
                            className="max-w-[300px] md:max-w-[400px] lg:max-w-[500px] h-auto object-contain"
                        />
                    </motion.div>
                </div>
            </section>

            {/* Decorative Divider Section */}
            <section className="relative h-[200px] md:h-[250px] bg-[#0d1f1f] overflow-hidden">
                {/* Left - Food Dish */}
                <div className="absolute -left-20 md:-left-10 top-1/2 -translate-y-1/2">
                    <img
                        src={dividerDish}
                        alt=""
                        className="w-[250px] md:w-[350px] lg:w-[450px] h-auto object-contain"
                    />
                </div>

                {/* Center - Wavy Line */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <svg
                        width="200"
                        height="40"
                        viewBox="0 0 200 40"
                        fill="none"
                        className="text-amber-600"
                    >
                        <path
                            d="M0 20C10 10 20 30 30 20C40 10 50 30 60 20C70 10 80 30 90 20C100 10 110 30 120 20C130 10 140 30 150 20C160 10 170 30 180 20C190 10 200 30 200 20"
                            stroke="currentColor"
                            strokeWidth="2"
                            fill="none"
                        />
                    </svg>
                </div>

                {/* Right - Leaf */}
                <div className="absolute -right-10 top-0">
                    <img
                        src={leafRight}
                        alt=""
                        className="w-[150px] md:w-[200px] lg:w-[280px] h-auto object-contain opacity-80"
                    />
                </div>
            </section>

            {/* Our Menus Section */}
            <section className="py-20 px-4 bg-[#0f0f0f] relative overflow-hidden">
                {/* Food Image - Top Right */}
                <div className="absolute -top-10 -right-20 hidden lg:block">
                    <img
                        src={dividerDish}
                        alt=""
                        className="w-[350px] h-auto object-contain opacity-90"
                    />
                </div>

                <div className="max-w-6xl mx-auto relative z-10">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <span className="text-white/60 uppercase tracking-[0.3em] text-xs mb-4 block">
                            Make Food, Not War
                        </span>
                        <div className="flex items-center justify-center gap-4">
                            <span className="w-16 h-[1px] bg-amber-500"></span>
                            <h2 className="text-4xl md:text-5xl font-serif italic text-white">
                                Our Menus
                            </h2>
                            <span className="w-16 h-[1px] bg-amber-500"></span>
                        </div>
                    </div>

                    {/* Menu Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                        {/* Left Column - Starters & Sea Food */}
                        <div>
                            {/* Starters */}
                            <h3 className="text-2xl font-serif italic text-amber-500 mb-8">Starters</h3>
                            <div className="space-y-6 mb-12">
                                <div className="flex justify-between items-start border-b border-white/10 pb-4">
                                    <div>
                                        <h4 className="text-white font-medium mb-1">Salted Fried Chicken</h4>
                                        <p className="text-white/50 text-sm">Chicken / Olive Oil / Salt</p>
                                    </div>
                                    <span className="text-amber-500 font-serif text-lg">$20.0</span>
                                </div>
                                <div className="flex justify-between items-start border-b border-white/10 pb-4">
                                    <div>
                                        <h4 className="text-white font-medium mb-1">Crab With Curry Sources</h4>
                                        <p className="text-white/50 text-sm">Crab / Potatoes / Rice</p>
                                    </div>
                                    <span className="text-amber-500 font-serif text-lg">$24.5</span>
                                </div>
                                <div className="flex justify-between items-start border-b border-white/10 pb-4">
                                    <div>
                                        <h4 className="text-white font-medium mb-1">Imported Salmon Steak</h4>
                                        <p className="text-white/50 text-sm">Salmon / Veggies / Oil</p>
                                    </div>
                                    <span className="text-amber-500 font-serif text-lg">$18.9</span>
                                </div>
                                <div className="relative">
                                    <span className="absolute -left-0 top-0 bg-amber-500 text-black text-xs px-2 py-1 font-medium">New</span>
                                    <div className="flex justify-between items-start border-b border-white/10 pb-4 pt-6">
                                        <div>
                                            <h4 className="text-white font-medium mb-1">Baked Potato Pizza</h4>
                                            <p className="text-white/50 text-sm">Potato / Bread / Cheese</p>
                                        </div>
                                        <span className="text-amber-500 font-serif text-lg">$12.0</span>
                                    </div>
                                </div>
                            </div>

                            {/* Sea Food */}
                            <h3 className="text-2xl font-serif italic text-amber-500 mb-8">Sea Food</h3>
                            <div className="space-y-6">
                                <div className="flex justify-between items-start border-b border-white/10 pb-4">
                                    <div>
                                        <h4 className="text-white font-medium mb-1">Tuna Roast Source</h4>
                                        <p className="text-white/50 text-sm">Tuna / Potatoes / Rice</p>
                                    </div>
                                    <span className="text-amber-500 font-serif text-lg">$24.5</span>
                                </div>
                                <div className="flex justify-between items-start border-b border-white/10 pb-4">
                                    <div>
                                        <h4 className="text-white font-medium mb-1">Roast Pork (4 Sticks)</h4>
                                        <p className="text-white/50 text-sm">Pork / Veggies / Shoyu</p>
                                    </div>
                                    <span className="text-amber-500 font-serif text-lg">$15.5</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Main Course */}
                        <div>
                            <h3 className="text-2xl font-serif italic text-amber-500 mb-8">Main Course</h3>
                            <div className="space-y-6">
                                <div className="flex justify-between items-start border-b border-white/10 pb-4">
                                    <div>
                                        <h4 className="text-white font-medium mb-1">Prawn Sausage Cassoulet</h4>
                                        <p className="text-white/50 text-sm">Prawn / Sausage / Totatos</p>
                                    </div>
                                    <span className="text-amber-500 font-serif text-lg">$30.5</span>
                                </div>
                                <div className="flex justify-between items-start border-b border-white/10 pb-4">
                                    <div>
                                        <h4 className="text-white font-medium mb-1">Wild Mushroom Bucatini with Kale</h4>
                                        <p className="text-white/50 text-sm">Mushroom / Veggie / White Sources</p>
                                    </div>
                                    <span className="text-amber-500 font-serif text-lg">$14.5</span>
                                </div>
                                <div className="relative">
                                    <span className="absolute -left-0 top-0 bg-green-600 text-white text-xs px-2 py-1 font-medium">Healthy</span>
                                    <div className="flex justify-between items-start border-b border-white/10 pb-4 pt-6">
                                        <div>
                                            <h4 className="text-white font-medium mb-1">Roasted Red Potatoes with Rosemary</h4>
                                            <p className="text-white/50 text-sm">Potatoes / Rosemary / Butter</p>
                                        </div>
                                        <span className="text-amber-500 font-serif text-lg">$15.5</span>
                                    </div>
                                </div>
                                <div className="flex justify-between items-start border-b border-white/10 pb-4">
                                    <div>
                                        <h4 className="text-white font-medium mb-1">Lemon and Garlic Green Beans</h4>
                                        <p className="text-white/50 text-sm">Lemon / Garlic / Beans</p>
                                    </div>
                                    <span className="text-amber-500 font-serif text-lg">$14.5</span>
                                </div>
                                <div className="flex justify-between items-start border-b border-white/10 pb-4">
                                    <div>
                                        <h4 className="text-white font-medium mb-1">Bacon-Wrapped Shrimp with Garlic</h4>
                                        <p className="text-white/50 text-sm">Bacon / Shrimp / Garlic</p>
                                    </div>
                                    <span className="text-amber-500 font-serif text-lg">$19.9</span>
                                </div>
                                <div className="flex justify-between items-start border-b border-white/10 pb-4">
                                    <div>
                                        <h4 className="text-white font-medium mb-1">Lamb-Beef Kofka Skewers with Tzatziki</h4>
                                        <p className="text-white/50 text-sm">Lamb / Wine / Butter</p>
                                    </div>
                                    <span className="text-amber-500 font-serif text-lg">$24.5</span>
                                </div>
                                <div className="flex justify-between items-start border-b border-white/10 pb-4">
                                    <div>
                                        <h4 className="text-white font-medium mb-1">Pork with Italian Salsa Verde</h4>
                                        <p className="text-white/50 text-sm">Pork / Tomatoes / Veggies</p>
                                    </div>
                                    <span className="text-amber-500 font-serif text-lg">$19.9</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Follow Along - Instagram Section */}
            <section className="py-20 px-4 bg-[#0d1f1f]">
                <div className="max-w-6xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <span className="text-white/60 uppercase tracking-[0.3em] text-xs mb-4 block">
                            Follow Along
                        </span>
                        <div className="flex items-center justify-center gap-4">
                            <div className="flex items-center gap-1">
                                <span className="w-8 h-[1px] bg-amber-500"></span>
                                <span className="text-amber-500">◆</span>
                                <span className="w-8 h-[1px] bg-amber-500"></span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-serif italic text-white">
                                @Wilma
                            </h2>
                            <div className="flex items-center gap-1">
                                <span className="w-8 h-[1px] bg-amber-500"></span>
                                <span className="text-amber-500">◆</span>
                                <span className="w-8 h-[1px] bg-amber-500"></span>
                            </div>
                        </div>
                    </div>

                    {/* Instagram Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                        {/* Row 1 */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="aspect-square overflow-hidden group cursor-pointer"
                        >
                            <img
                                src={instaImg1}
                                alt="Instagram"
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="aspect-square overflow-hidden group cursor-pointer md:col-span-1 md:row-span-1"
                        >
                            <img
                                src={instaImg2}
                                alt="Instagram"
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="aspect-square overflow-hidden group cursor-pointer"
                        >
                            <img
                                src={instaImg3}
                                alt="Instagram"
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                        </motion.div>
                        {/* Row 2 */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="aspect-square md:aspect-auto md:row-span-1 overflow-hidden group cursor-pointer col-span-2 md:col-span-1"
                        >
                            <img
                                src={instaImg4}
                                alt="Instagram"
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="aspect-square overflow-hidden group cursor-pointer"
                        >
                            <img
                                src={instaImg5}
                                alt="Instagram"
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 }}
                            className="aspect-square overflow-hidden group cursor-pointer"
                        >
                            <img
                                src={instaImg6}
                                alt="Instagram"
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default DemoHome;
