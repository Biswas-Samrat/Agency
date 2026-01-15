import { motion } from 'framer-motion';
import heroBg from './assets/home/hero photo/imgi_9_paul-einerhand-D3O4wRPbIyE-unsplash.png';

const DemoMenu = () => {
    const starters = [
        { name: "Sydney Rock Oysters", description: "Natural with lemon or Kilpatrick", price: "$24 / $44" },
        { name: "Salt and Pepper Calamari", description: "Rocket, garlic aioli, lemon", price: "$22" },
        { name: "Seared Scallops", description: "Cauliflower purée, crispy pancetta, truffle oil", price: "$26" },
        { name: "Prawn Cocktail", description: "Tiger prawns, marie rose sauce, iceberg lettuce, avocado", price: "$24" },
        { name: "Tuna Tartare", description: "Avocado, sesame, soy dressing, wonton crisps", price: "$25" },
    ];

    const mains = [
        { name: "Grilled Barramundi", description: "Potato fondant, seasonal greens, lemon butter sauce", price: "$39" },
        { name: "Pan-Seared Atlantic Salmon", description: "Asparagus, cherry tomatoes, salsa verde", price: "$38" },
        { name: "Snapper Fillet", description: "Roasted vegetables, citrus beurre blanc", price: "$42" },
        { name: "Moreton Bay Bugs", description: "Garlic butter, herbs, garden salad, fries", price: "$52" },
        { name: "Seafood Marinara Linguine", description: "Prawns, mussels, calamari, fish, tomato sugo, chilli", price: "$36" },
        { name: "Fisherman's Basket", description: "Beer battered fish, prawns, calamari, scallops, fries, tartare", price: "$44" },
    ];

    const fromTheGrill = [
        { name: "Whole Lobster", description: "Mornay, Garlic Butter or Thermidor. Served with chips & salad", price: "MP" },
        { name: "Eye Fillet (200g)", description: "Grass fed, potato gratin, broccolini, red wine jus", price: "$48" },
        { name: "Surf and Turf", description: "Eye fillet topped with garlic prawns", price: "$58" },
    ];

    return (
        <div className="font-sans text-[#0A2239] bg-white min-h-screen">
            {/* Hero Section */}
            <div className="relative h-[60vh] bg-black overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-70"
                    style={{ backgroundImage: `url(${heroBg})` }}
                />
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center"
                    >
                        <h4 className="text-white uppercase tracking-[0.2em] font-bold text-sm mb-4">Delicious & Fresh</h4>
                        <h1 className="text-white text-5xl md:text-7xl font-serif tracking-wide">
                            À La Carte
                        </h1>
                    </motion.div>
                </div>
            </div>

            {/* Menu Content */}
            <div className="max-w-4xl mx-auto py-24 px-4">

                {/* Starters */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-serif mb-2">Entrées</h2>
                        <div className="h-1 w-20 bg-[#1B365D] mx-auto"></div>
                    </div>
                    <div className="space-y-8">
                        {starters.map((item, index) => (
                            <div key={index} className="flex justify-between items-baseline group cursor-default">
                                <div className="flex-1 pr-8">
                                    <h3 className="text-xl font-serif font-semibold text-[#0A2239] group-hover:text-[#1B365D] transition-colors">{item.name}</h3>
                                    <p className="text-slate-500 italic mt-1">{item.description}</p>
                                </div>
                                <span className="text-lg font-serif font-bold text-[#1B365D] whitespace-nowrap">{item.price}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Mains */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-serif mb-2">Mains</h2>
                        <div className="h-1 w-20 bg-[#1B365D] mx-auto"></div>
                    </div>
                    <div className="space-y-8">
                        {mains.map((item, index) => (
                            <div key={index} className="flex justify-between items-baseline group cursor-default">
                                <div className="flex-1 pr-8">
                                    <h3 className="text-xl font-serif font-semibold text-[#0A2239] group-hover:text-[#1B365D] transition-colors">{item.name}</h3>
                                    <p className="text-slate-500 italic mt-1">{item.description}</p>
                                </div>
                                <span className="text-lg font-serif font-bold text-[#1B365D] whitespace-nowrap">{item.price}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* From The Grill */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-serif mb-2">From The Grill & Crustaceans</h2>
                        <div className="h-1 w-20 bg-[#1B365D] mx-auto"></div>
                    </div>
                    <div className="space-y-8">
                        {fromTheGrill.map((item, index) => (
                            <div key={index} className="flex justify-between items-baseline group cursor-default">
                                <div className="flex-1 pr-8">
                                    <h3 className="text-xl font-serif font-semibold text-[#0A2239] group-hover:text-[#1B365D] transition-colors">{item.name}</h3>
                                    <p className="text-slate-500 italic mt-1">{item.description}</p>
                                </div>
                                <span className="text-lg font-serif font-bold text-[#1B365D] whitespace-nowrap">{item.price}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                <div className="text-center mt-20 pt-12 border-t border-gray-100">
                    <p className="text-slate-500 italic text-sm">
                        Please advise our staff of any dietary requirements. <br />
                        10% surcharge applies on Sundays and Public Holidays.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default DemoMenu;
