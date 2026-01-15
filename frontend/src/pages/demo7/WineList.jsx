import { motion } from 'framer-motion';
import heroBg from './assets/home/hero photo/imgi_11_mike-bergmann-tHjXXy1kk_Q-unsplash.png';

const DemoWine = () => {
    const sparkling = [
        { name: "NV Veuve Clicquot Yellow Label", region: "Reims, France", price: "$145" },
        { name: "NV Cloudy Bay Pelorus", region: "Marlborough, NZ", price: "$85" },
        { name: "NV Chandon Brut", region: "Yarra Valley, VIC", price: "$65" },
        { name: "2018 Sterling Vineyards Sparkling", region: "Adelaide Hills, SA", price: "$55" },
    ];

    const white = [
        { name: "2022 Grosset 'Polish Hill' Riesling", region: "Clare Valley, SA", price: "$120" },
        { name: "2021 Shaw + Smith Sauvignon Blanc", region: "Adelaide Hills, SA", price: "$75" },
        { name: "2020 Leeuwin Estate 'Art Series' Chardonnay", region: "Margaret River, WA", price: "$210" },
        { name: "2021 Pierro LTC Semillon Sauv Blanc", region: "Margaret River, WA", price: "$82" },
        { name: "2022 Craggy Range 'Te Muna' Sauvignon Blanc", region: "Martinborough, NZ", price: "$78" },
        { name: "2019 Domain William Fevre Chablis", region: "Burgundy, France", price: "$130" },
    ];

    const red = [
        { name: "2021 Giant Steps Pinot Noir", region: "Yarra Valley, VIC", price: "$80" },
        { name: "2020 Felton Road 'Bannockburn' Pinot Noir", region: "Central Otago, NZ", price: "$155" },
        { name: "2019 Penfolds Bin 389 Cabernet Shiraz", region: "South Australia", price: "$190" },
        { name: "2020 Rockford 'Basket Press' Shiraz", region: "Barossa Valley, SA", price: "$185" },
        { name: "2021 Bowen Estate Cabernet Sauvignon", region: "Coonawarra, SA", price: "$88" },
    ];

    const cocktails = [
        { name: "Patio Spritz", price: "$22", description: "Aperol, Prosecco, Soda, Fresh Orange" },
        { name: "Seaside Martini", price: "$24", description: "Gin, Dry Vermouth, Olive Brine, Blue Cheese Olive" },
        { name: "Lychee Paradise", price: "$23", description: "Vodka, Lychee Liqueur, Lime, Mint" },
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
                        <h4 className="text-white uppercase tracking-[0.2em] font-bold text-sm mb-4">Curated Selection</h4>
                        <h1 className="text-white text-5xl md:text-7xl font-serif tracking-wide">
                            Wine List
                        </h1>
                    </motion.div>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-4xl mx-auto py-24 px-4">

                {/* Champagne & Sparkling */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-serif mb-2">Champagne & Sparkling</h2>
                        <div className="h-0.5 w-16 bg-[#1B365D] mx-auto opacity-50"></div>
                    </div>
                    <div className="space-y-6">
                        {sparkling.map((item, index) => (
                            <div key={index} className="flex justify-between items-end border-b border-gray-100 pb-2">
                                <div>
                                    <h3 className="font-serif text-lg font-semibold">{item.name}</h3>
                                    <p className="text-sm text-slate-500">{item.region}</p>
                                </div>
                                <span className="font-bold text-[#1B365D]">{item.price}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* White Wine */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-serif mb-2">White Wine</h2>
                        <div className="h-0.5 w-16 bg-[#1B365D] mx-auto opacity-50"></div>
                        <p className="text-slate-500 italic mt-2 text-sm">Perfect pairings for our seafood</p>
                    </div>
                    <div className="space-y-6">
                        {white.map((item, index) => (
                            <div key={index} className="flex justify-between items-end border-b border-gray-100 pb-2">
                                <div>
                                    <h3 className="font-serif text-lg font-semibold">{item.name}</h3>
                                    <p className="text-sm text-slate-500">{item.region}</p>
                                </div>
                                <span className="font-bold text-[#1B365D]">{item.price}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Red Wine */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-serif mb-2">Red Wine</h2>
                        <div className="h-0.5 w-16 bg-[#1B365D] mx-auto opacity-50"></div>
                    </div>
                    <div className="space-y-6">
                        {red.map((item, index) => (
                            <div key={index} className="flex justify-between items-end border-b border-gray-100 pb-2">
                                <div>
                                    <h3 className="font-serif text-lg font-semibold">{item.name}</h3>
                                    <p className="text-sm text-slate-500">{item.region}</p>
                                </div>
                                <span className="font-bold text-[#1B365D]">{item.price}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Cocktails */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12 bg-slate-50 p-8 rounded-xl"
                >
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-serif mb-2">Signature Cocktails</h2>
                        <div className="h-0.5 w-16 bg-[#1B365D] mx-auto opacity-50"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {cocktails.map((item, index) => (
                            <div key={index} className="text-center">
                                <h3 className="font-serif text-lg font-bold text-[#1B365D] mb-1">{item.name}</h3>
                                <p className="text-[#E3540C] font-bold text-sm mb-2">{item.price}</p>
                                <p className="text-sm text-slate-500">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>


                <div className="text-center mt-20 pt-12 border-t border-gray-100">
                    <p className="text-slate-500 italic text-sm">
                        Vintage subject to change. <br />
                        10% surcharge applies on Sundays and Public Holidays.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default DemoWine;
