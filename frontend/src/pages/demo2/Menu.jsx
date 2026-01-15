import { restaurantData } from '../../data/restaurantData';
import { motion } from 'framer-motion';

const DemoMenu = () => {
    const demo = restaurantData[2];

    const luxuryMenu = [
        {
            category: "Starters",
            items: [
                { name: "Wagyu Beef Carpaccio", price: "$32", desc: "Truffle oil, parmesan shavings, capers, arugula" },
                { name: "Pan-Seared Scallops", price: "$28", desc: "Cauliflower purée, crispy pancetta, lemon butter" },
                { name: "Lobster Bisque", price: "$24", desc: "Cognac cream, fresh herbs, brioche croutons" },
                { name: "Foie Gras Terrine", price: "$36", desc: "Fig jam, toasted brioche, balsamic reduction" }
            ]
        },
        {
            category: "Main Courses",
            items: [
                { name: "Filet Mignon Rossini", price: "$65", desc: "Foie gras, black truffle, madeira sauce, potato gratin" },
                { name: "Chilean Sea Bass", price: "$58", desc: "Miso glaze, bok choy, ginger dashi broth" },
                { name: "Duck Confit", price: "$45", desc: "Beluga lentils, roasted root vegetables, orange gastrique" },
                { name: "Truffle Risotto", price: "$42", desc: "Arborio rice, wild mushrooms, fresh black truffle, parmesan" }
            ]
        },
        {
            category: "Desserts",
            items: [
                { name: "Chocolate Soufflé", price: "$18", desc: "Valrhona chocolate, raspberry coulis, vanilla bean ice cream" },
                { name: "Gold Leaf Opera Cake", price: "$22", desc: "Almond sponge, coffee buttercream, chocolate ganache" },
                { name: "Lemon Basil Tart", price: "$16", desc: "Italian meringue, basil gel, candied lemon zest" }
            ]
        },
        {
            category: "Signature Cocktails",
            items: [
                { name: "The Royal", price: "$25", desc: "Champagne, elderflower liqueur, edible gold flake" },
                { name: "Smoked Old Fashioned", price: "$22", desc: "Japanese whisky, maple syrup, angostura bitters, hickory smoke" }
            ]
        }
    ];

    return (
        <div className="bg-[#0d1b2a] min-h-screen py-24 px-4 font-luxury text-white">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="text-center mb-20">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-bold mb-6 text-amber-500 tracking-wider"
                    >
                        Our Menu
                    </motion.h1>
                    <p className="text-slate-400 tracking-[0.2em] uppercase text-sm md:text-base">Exquisite Culinary Masterpieces</p>
                    <div className="w-24 h-px bg-amber-500/50 mx-auto mt-8"></div>
                </div>

                {/* Menu Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
                    {luxuryMenu.map((section, idx) => (
                        <motion.div
                            key={section.category}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                        >
                            <h2 className="text-2xl md:text-3xl font-light text-amber-500 mb-8 border-b border-amber-500/20 pb-4 inline-block pr-12">
                                {section.category}
                            </h2>
                            <div className="space-y-8">
                                {section.items.map((item) => (
                                    <div key={item.name} className="group">
                                        <div className="flex justify-between items-end mb-2 relative">
                                            <h3 className="text-lg md:text-xl tracking-wide bg-[#0d1b2a] pr-4 z-10 relative group-hover:text-amber-500 transition-colors">
                                                {item.name}
                                            </h3>

                                            {/* Dotted Line */}
                                            <div className="absolute inset-x-0 bottom-2 border-b border-dotted border-white/20"></div>

                                            <span className="text-amber-500 font-bold bg-[#0d1b2a] pl-4 z-10 relative text-lg">
                                                {item.price}
                                            </span>
                                        </div>
                                        <p className="text-gray-400 text-sm font-sans italic tracking-wide">
                                            {item.desc}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Footer Note */}
                <div className="text-center mt-24 text-gray-500 text-xs font-sans tracking-widest uppercase">
                    <p>All prices are in USD and subject to a 10% service charge.</p>
                </div>
            </div>
        </div>
    );
};

export default DemoMenu;
