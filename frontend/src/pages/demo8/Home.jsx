import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Play, Star, Truck } from 'lucide-react';
import heroImg from './asssets/home/hero/imgi_7_banner-7.png';
import burgerImg from './asssets/home/burger/Burger.png';

// Gallery images
import galleryImg1 from './asssets/item/imgi_18_22.png';
import galleryImg2 from './asssets/item/imgi_19_23.png';
import galleryImg3 from './asssets/item/imgi_20_24.png';
import galleryImg4 from './asssets/item/imgi_21_18.png';
import galleryImg5 from './asssets/item/imgi_22_21.png';
import galleryImg6 from './asssets/item/imgi_23_17.png';
import galleryImg7 from './asssets/item/imgi_24_20.png';
import galleryImg8 from './asssets/item/imgi_25_19.png';

// App section images
import playStoreImg from './asssets/app/imgi_26_play-store.png';
import appStoreImg from './asssets/app/imgi_27_apple.png';
import appMockup1 from './asssets/app/imgi_28_app-2.png';
import appMockup2 from './asssets/app/imgi_29_app-1.png';

// News section images
import newsImg1 from './asssets/news/imgi_34_1.png';
import newsImg2 from './asssets/news/imgi_35_2.png';
import newsImg3 from './asssets/news/imgi_36_3.png';

const DemoHome = () => {

    return (
        <div className="bg-[#FFF8F0] min-h-screen font-sans">
            {/* Hero Section */}
            <section className="relative min-h-[calc(100vh-80px)] flex items-center overflow-hidden px-4 md:px-8 lg:px-16">
                <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-center py-16 lg:py-0">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="order-2 lg:order-1"
                    >
                        <span className="text-[#F5A623] font-handwriting text-xl md:text-2xl italic mb-4 block">
                            Best In Fish
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1a1a2e] leading-tight mb-6">
                            The Best Food Monger<br />
                            in your City Area
                        </h1>
                        <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8 max-w-md">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eimod
                            tempor incididunt ut labore et dolore magna aliqua Quis
                        </p>
                        <div className="flex flex-wrap items-center gap-4 md:gap-6">
                            <Link
                                to="menu"
                                className="bg-[#F5A623] hover:bg-[#e09515] text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-bold uppercase tracking-wider text-sm transition-all transform hover:-translate-y-1 shadow-lg hover:shadow-xl"
                            >
                                Order Now
                            </Link>
                            <button className="flex items-center gap-3 group">
                                <span className="w-12 h-12 md:w-14 md:h-14 bg-[#F5A623] rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-md">
                                    <Play size={20} fill="white" />
                                </span>
                                <span className="text-[#1a1a2e] font-semibold hidden sm:inline">Watch Video</span>
                            </button>
                        </div>
                    </motion.div>

                    {/* Right Image */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative order-1 lg:order-2 flex justify-center lg:justify-end"
                    >
                        {/* Yellow brush stroke background */}
                        <div className="absolute top-1/2 right-0 lg:right-10 -translate-y-1/2 w-[80%] md:w-[70%] lg:w-[400px] h-[300px] md:h-[400px] lg:h-[500px] bg-[#F5A623] opacity-80 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] -z-0"></div>

                        {/* Chef Image */}
                        <img
                            src={heroImg}
                            alt="Chef with dish"
                            className="relative z-10 w-full max-w-[300px] md:max-w-[400px] lg:max-w-[500px] h-auto object-contain"
                        />
                    </motion.div>
                </div>
            </section>

            {/* About Us Section */}
            <section className="py-16 md:py-24 px-4 md:px-8 lg:px-16 bg-white">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left - Burger Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative flex justify-center"
                    >
                        {/* Yellow brush stroke background */}
                        <div className="absolute top-1/2 left-0 md:left-10 -translate-y-1/2 w-[70%] md:w-[300px] lg:w-[350px] h-[250px] md:h-[350px] lg:h-[400px] bg-[#F5A623] opacity-70 rounded-[60%_40%_30%_70%/50%_60%_40%_50%] -z-0"></div>

                        <img
                            src={burgerImg}
                            alt="Delicious Burger"
                            className="relative z-10 w-full max-w-[280px] md:max-w-[380px] lg:max-w-[450px] h-auto object-contain"
                        />
                    </motion.div>

                    {/* Right - Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-[#F5A623] font-handwriting text-xl md:text-2xl italic mb-4 block">
                            About Us
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1a1a2e] leading-tight mb-6">
                            We With The Aspects Food<br className="hidden md:block" />
                            Professional Services
                        </h2>
                        <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8">
                            Design of choice for many of the world's leading enterprises end technology
                            challengers. We help businesses elevate the alue ere is custom software to
                            development, product design, sed apor lored incididcom modo nunc vel
                            purusefher commodo nunc vel purus
                        </p>

                        {/* Feature Icons */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                            <div className="flex items-start gap-4">
                                <div className="w-14 h-14 bg-[#FFF8F0] rounded-lg flex items-center justify-center shrink-0">
                                    <Star size={28} className="text-[#F5A623]" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-[#1a1a2e] text-lg mb-1">Rating Star</h4>
                                    <p className="text-gray-500 text-sm">Lorem ipsum dolor sit amet, consectetur adipisicing elit</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="w-14 h-14 bg-[#FFF8F0] rounded-lg flex items-center justify-center shrink-0">
                                    <Truck size={28} className="text-[#F5A623]" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-[#1a1a2e] text-lg mb-1">Free species</h4>
                                    <p className="text-gray-500 text-sm">Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
                                </div>
                            </div>
                        </div>

                        <Link
                            to="about"
                            className="inline-block bg-[#F5A623] hover:bg-[#e09515] text-white px-8 py-4 rounded-lg font-bold uppercase tracking-wider text-sm transition-all transform hover:-translate-y-1 shadow-lg hover:shadow-xl"
                        >
                            About More
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Restaurant Services Section */}
            <section className="py-16 md:py-24 px-4 md:px-8 lg:px-16 bg-[#FFF8F0]">
                <div className="max-w-7xl mx-auto">
                    {/* Section Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12 md:mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1a1a2e]">
                            What Restaurant Services
                        </h2>
                    </motion.div>

                    {/* Services Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            { icon: "🍽️", title: "Fresh Healthy Food" },
                            { icon: "🍴", title: "Fresh Healthy Food" },
                            { icon: "🍔", title: "Fresh Healthy Food" },
                            { icon: "🥘", title: "Fresh Healthy Food" },
                            { icon: "🍕", title: "Fresh Healthy Food" },
                            { icon: "🍜", title: "Fresh Healthy Food" },
                        ].map((service, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white border border-gray-200 rounded-lg p-8 text-center hover:shadow-lg transition-shadow group"
                            >
                                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform">
                                    {service.icon}
                                </div>
                                <h3 className="text-xl font-bold text-[#1a1a2e] mb-4">
                                    {service.title}
                                </h3>
                                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                                    Lorem ipsum dolor sit amet, consect adisicing
                                    elit, sed do eiusmod tempor incididunt ut
                                    labore et dolore magna aliqua
                                </p>
                                <Link
                                    to="menu"
                                    className="text-[#F5A623] font-semibold hover:underline"
                                >
                                    See More
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Food Gallery Section */}
            <section className="py-16 md:py-24 px-4 md:px-8 lg:px-16 bg-[#FFF8F0]">
                <div className="max-w-7xl mx-auto">
                    {/* Section Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-8"
                    >
                        <span className="text-[#F5A623] font-handwriting text-xl md:text-2xl italic mb-4 block">
                            Our Gallery
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1a1a2e] mb-8">
                            Organize Food Gallery
                        </h2>
                    </motion.div>

                    {/* Filter Tabs */}
                    <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-12">
                        {['All', 'Pizza', 'Asian', 'Burger', 'Salad', 'Bakery', 'Drink'].map((tab, index) => (
                            <button
                                key={tab}
                                className={`font-medium text-sm md:text-base transition-colors ${index === 0 ? 'text-[#F5A623] border-b-2 border-[#F5A623]' : 'text-gray-600 hover:text-[#F5A623]'}`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Gallery Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
                        {/* Row 1 */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="aspect-square overflow-hidden group cursor-pointer"
                        >
                            <img src={galleryImg1} alt="Food" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="aspect-square overflow-hidden group cursor-pointer"
                        >
                            <img src={galleryImg2} alt="Pizza" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="aspect-square overflow-hidden group cursor-pointer"
                        >
                            <img src={galleryImg3} alt="Couple" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="aspect-square overflow-hidden group cursor-pointer"
                        >
                            <img src={galleryImg4} alt="BBQ" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        </motion.div>

                        {/* Row 2 */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="aspect-square overflow-hidden group cursor-pointer"
                        >
                            <img src={galleryImg5} alt="Salad" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="aspect-square overflow-hidden group cursor-pointer"
                        >
                            <img src={galleryImg6} alt="Bakery" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="aspect-square overflow-hidden group cursor-pointer"
                        >
                            <img src={galleryImg7} alt="Drinks" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="aspect-square overflow-hidden group cursor-pointer"
                        >
                            <img src={galleryImg8} alt="Meat" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* App Download Section */}
            <section className="py-16 md:py-24 px-4 md:px-8 lg:px-16 bg-[#FDF5ED] relative overflow-hidden">
                {/* Subtle pattern background */}
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23F5A623\' fill-opacity=\'0.4\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>

                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="order-2 lg:order-1"
                    >
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1a1a2e] leading-tight mb-6">
                            Simple Way to Order<br />
                            Your Food Faster
                        </h2>
                        <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8 max-w-md">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed eius-
                            mod tempor incididunt ut labore et dolore magna aliqua. Q ipsum
                            suspendisse ultrices gravida. Risus commodo viverra maeceas
                            accumsan lacus vel facilisis
                        </p>

                        {/* App Store Buttons */}
                        <div className="flex flex-wrap gap-4">
                            <a href="#" className="transition-transform hover:scale-105">
                                <img src={playStoreImg} alt="Get it on Google Play" className="h-12 md:h-14 w-auto" />
                            </a>
                            <a href="#" className="transition-transform hover:scale-105">
                                <img src={appStoreImg} alt="Download on App Store" className="h-12 md:h-14 w-auto" />
                            </a>
                        </div>
                    </motion.div>

                    {/* Right - Phone Mockups */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative flex justify-center items-end order-1 lg:order-2"
                    >
                        {/* Tablet/Desktop mockup */}
                        <img
                            src={appMockup1}
                            alt="App Desktop View"
                            className="w-[55%] md:w-[60%] h-auto object-contain z-10 rounded-lg shadow-2xl"
                        />
                        {/* Phone mockup */}
                        <img
                            src={appMockup2}
                            alt="App Mobile View"
                            className="w-[35%] md:w-[40%] h-auto object-contain z-20 -ml-8 md:-ml-12 rounded-2xl shadow-2xl"
                        />
                    </motion.div>
                </div>
            </section>

            {/* Latest News Section */}
            <section className="py-16 md:py-24 px-4 md:px-8 lg:px-16 bg-[#FFF8F0]">
                <div className="max-w-7xl mx-auto">
                    {/* Section Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12 md:mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1a1a2e]">
                            Latest News
                        </h2>
                    </motion.div>

                    {/* News Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {[
                            { img: newsImg1, title: "New Restaurant Town Our Ple Award Contract" },
                            { img: newsImg2, title: "Greek yogurt breakfast bowls Ple Award Contract" },
                            { img: newsImg3, title: "Make Authentic Italian Marg Herita Pizza at Home" },
                        ].map((news, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group"
                            >
                                {/* Image */}
                                <div className="h-48 md:h-56 overflow-hidden">
                                    <img
                                        src={news.img}
                                        alt={news.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                {/* Content */}
                                <div className="p-6">
                                    <h3 className="text-lg md:text-xl font-bold text-[#1a1a2e] mb-3 leading-snug">
                                        {news.title}
                                    </h3>
                                    <p className="text-gray-500 text-sm mb-4">
                                        Drive your business and manage ris with a global industry leader.
                                    </p>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-gray-400">Jan 1, 2022 - Comments</span>
                                        <button className="text-[#1a1a2e] font-semibold border-b border-[#1a1a2e] hover:text-[#F5A623] hover:border-[#F5A623] transition-colors">
                                            Read More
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

export default DemoHome;
