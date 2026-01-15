import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const DemoMenu = () => {
    const menuCategories = [
        {
            name: "Starters",
            image: "https://images.unsplash.com/photo-1541014741259-de529411b96a?w=400&h=300&fit=crop",
            items: [
                { name: "Crispy Calamari", desc: "Lemon aioli, fresh herbs, micro greens", price: "$16" },
                { name: "Beef Tartare", desc: "Quail egg, capers, shallots, toast points", price: "$22" },
                { name: "Burrata Salad", desc: "Heirloom tomatoes, basil oil, aged balsamic", price: "$18" },
                { name: "Oysters (6pc)", desc: "Mignonette, fresh lemon, cocktail sauce", price: "$28" },
                { name: "Tuna Tartare", desc: "Avocado, sesame, crispy wonton", price: "$24" },
            ]
        },
        {
            name: "Main Courses",
            image: "https://images.unsplash.com/photo-1546833998-877b37c2e5c6?w=400&h=300&fit=crop",
            items: [
                { name: "Grilled Salmon", desc: "Asparagus, lemon butter sauce, dill", price: "$32" },
                { name: "Wagyu Ribeye", desc: "Truffle mash, seasonal vegetables, red wine jus", price: "$58" },
                { name: "Lobster Thermidor", desc: "Classic French preparation, gratin finish", price: "$45" },
                { name: "Duck Confit", desc: "Cherry gastrique, roasted potatoes, arugula", price: "$38" },
                { name: "Lamb Rack", desc: "Herb crust, mint jus, root vegetables", price: "$42" },
                { name: "Pan-Seared Scallops", desc: "Cauliflower purée, crispy pancetta", price: "$36" },
            ]
        },
        {
            name: "Desserts",
            image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop",
            items: [
                { name: "Crème Brûlée", desc: "Madagascar vanilla, caramelized sugar", price: "$14" },
                { name: "Chocolate Fondant", desc: "Molten center, salted caramel ice cream", price: "$16" },
                { name: "Cheese Selection", desc: "Artisan cheese, honeycomb, fruit compote", price: "$22" },
                { name: "Tiramisu", desc: "Espresso-soaked ladyfingers, mascarpone", price: "$15" },
            ]
        }
    ];

    const drinks = [
        { name: "Signature Cocktails", price: "$16-22", desc: "Crafted by our mixologist" },
        { name: "Fine Wines by Glass", price: "$12-28", desc: "Curated selection" },
        { name: "Premium Spirits", price: "$14-45", desc: "Top shelf collection" },
        { name: "Craft Beers", price: "$8-12", desc: "Local & imported" },
    ];

    return (
        <div className="bg-[#0b1517] min-h-screen font-sans text-white">
            {/* Hero Section */}
            <div className="h-[400px] md:h-[500px] relative overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&h=800&fit=crop')" }}
                >
                    <div className="absolute inset-0 bg-black/60"></div>
                </div>
                <div className="relative z-10 h-full flex items-center justify-center">
                    <div className="text-center">
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-amber-500 uppercase tracking-[0.3em] text-xs mb-4 block"
                        >
                            Discover
                        </motion.span>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-6xl font-serif italic mb-4"
                        >
                            Our Menus
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="text-white/60 text-sm"
                        >
                            <Link to="/demo/9" className="hover:text-amber-500">Home</Link> / Menu
                        </motion.p>
                    </div>
                </div>
            </div>

            {/* Introduction */}
            <section className="py-16 px-4 text-center">
                <div className="max-w-3xl mx-auto">
                    <span className="text-amber-500 uppercase tracking-[0.3em] text-xs mb-4 block">
                        Culinary Excellence
                    </span>
                    <h2 className="text-3xl md:text-4xl font-serif italic mb-6">
                        Crafted With Passion
                    </h2>
                    <p className="text-white/60 leading-relaxed">
                        Our menu celebrates the finest seasonal ingredients, expertly prepared by our
                        culinary team. Each dish tells a story of tradition, innovation, and the pursuit
                        of exceptional flavor.
                    </p>
                </div>
            </section>

            {/* Menu Sections */}
            <section className="pb-20 px-4">
                <div className="max-w-6xl mx-auto">
                    {menuCategories.map((category, catIndex) => (
                        <motion.div
                            key={category.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: catIndex * 0.1 }}
                            className="mb-20 last:mb-0"
                        >
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                                {/* Category Image */}
                                <div className="lg:col-span-1">
                                    <img
                                        src={category.image}
                                        alt={category.name}
                                        className="w-full h-[250px] object-cover mb-4"
                                    />
                                    <h2 className="text-3xl md:text-4xl font-serif italic text-amber-500">
                                        {category.name}
                                    </h2>
                                </div>

                                {/* Menu Items */}
                                <div className="lg:col-span-2 space-y-6">
                                    {category.items.map((item, index) => (
                                        <div
                                            key={index}
                                            className="flex justify-between items-start border-b border-white/10 pb-6 group"
                                        >
                                            <div className="flex-1">
                                                <h3 className="text-lg md:text-xl font-medium mb-1 group-hover:text-amber-500 transition-colors">
                                                    {item.name}
                                                </h3>
                                                <p className="text-white/50 text-sm">{item.desc}</p>
                                            </div>
                                            <span className="text-amber-500 text-xl font-serif ml-4">{item.price}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Drinks Section */}
            <section className="py-20 px-4 bg-[#0a1214]">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <span className="text-amber-500 uppercase tracking-[0.3em] text-xs mb-4 block">
                            Beverages
                        </span>
                        <h2 className="text-3xl md:text-4xl font-serif italic">
                            Drinks & Spirits
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {drinks.map((drink, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex justify-between items-center p-6 border border-white/10 hover:border-amber-500/50 transition-colors"
                            >
                                <div>
                                    <h3 className="text-lg font-medium mb-1">{drink.name}</h3>
                                    <p className="text-white/50 text-sm">{drink.desc}</p>
                                </div>
                                <span className="text-amber-500 font-serif text-lg">{drink.price}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Chef's Note */}
            <section className="py-20 px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <img
                                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=500&h=600&fit=crop"
                                alt="Chef"
                                className="w-full h-[400px] object-cover"
                            />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className="text-amber-500 uppercase tracking-[0.3em] text-xs mb-4 block">
                                From Our Kitchen
                            </span>
                            <h2 className="text-3xl font-serif italic mb-6">
                                Chef's Note
                            </h2>
                            <p className="text-white/60 leading-relaxed mb-6 italic">
                                "Food is not just sustenance; it's an experience, a memory, a moment shared.
                                At Wilma, we pour our hearts into every dish, honoring the ingredients and
                                the traditions that inspire us."
                            </p>
                            <p className="text-amber-500 font-serif">
                                — Marco Castellani, Executive Chef
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Dietary Info */}
            <section className="py-12 px-4 bg-[#0a1214] text-center">
                <p className="text-white/40 text-sm italic max-w-2xl mx-auto">
                    Please inform our staff of any dietary requirements or allergies.
                    Many of our dishes can be modified to accommodate vegetarian, vegan,
                    and gluten-free preferences. 15% gratuity added for parties of 6 or more.
                </p>
            </section>
        </div>
    );
};

export default DemoMenu;
