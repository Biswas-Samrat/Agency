import { motion } from 'framer-motion';
import heroBg from './assets/home/hero photo/imgi_10_katie-musial-TbgRGRSwlNo-unsplash.png';

const DemoTasting = () => {
    const tastingMenu = [
        {
            course: "First Course",
            dish: "Sydney Rock Oyster",
            description: "Finger lime, cucumber mignonette",
            wine: "NV Louis Roederer Collection 242, Reims"
        },
        {
            course: "Second Course",
            dish: "Yellowfin Tuna Tartare",
            description: "Avocado, sesame, soy, wasabi, crisp wonton",
            wine: "2022 Rieslingfreak No.2 Polish Hill, Clare Valley"
        },
        {
            course: "Third Course",
            dish: "Seared Scallops",
            description: "Cauliflower purée, crispy pancetta, truffle oil, hazelnuts",
            wine: "2021 Pierro 'LTC' Semillon Sauvignon Blanc, Margaret River"
        },
        {
            course: "Fourth Course",
            dish: "Pan-Fried John Dory",
            description: "Asparagus, peas, broad beans, lemon butter sauce",
            wine: "2020 Shaw + Smith M3 Chardonnay, Adelaide Hills"
        },
        {
            course: "Fifth Course",
            dish: "Sous Vide Eye Fillet",
            description: "Potato fondant, spinach, red wine jus",
            wine: "2019 Henschke 'Keyneton Euphonium' Shiraz Cabernet, Barossa Valley"
        },
        {
            course: "Dessert",
            dish: "Chocolate & Hazelnut Dome",
            description: "Salted caramel, vanilla bean ice cream",
            wine: "2018 De Bortoli 'Noble One' Botrytis Semillon, Riverina"
        }
    ];

    return (
        <div className="font-sans text-[#0A2239] bg-white min-h-screen">
            {/* Hero Section */}
            <div className="relative h-[60vh] bg-black overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-70"
                    style={{ backgroundImage: `url(${heroBg})` }}
                />
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center"
                    >
                        <h4 className="text-white uppercase tracking-[0.2em] font-bold text-sm mb-4">A Culinary Journey</h4>
                        <h1 className="text-white text-5xl md:text-7xl font-serif tracking-wide">
                            Tasting Menu
                        </h1>
                    </motion.div>
                </div>
            </div>

            <div className="max-w-3xl mx-auto py-24 px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-serif italic text-slate-500 mb-4">The Ocean Experience</h2>
                    <p className="text-xl font-bold uppercase tracking-widest text-[#1B365D]">$145 PER PERSON</p>
                    <p className="text-sm text-slate-500 mt-2">With Matching Wines + $85</p>
                </div>

                <div className="space-y-16 relative">
                    {/* Vertical Line */}
                    <div className="absolute left-1/2 top-4 bottom-4 w-px bg-gray-200 -z-10 hidden md:block"></div>

                    {tastingMenu.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white text-center md:px-12 relative"
                        >
                            <span className="inline-block bg-white px-4 text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-4">{item.course}</span>
                            <h3 className="text-2xl font-serif font-bold text-[#0A2239] mb-2">{item.dish}</h3>
                            <p className="text-slate-600 mb-4">{item.description}</p>
                            <p className="text-sm italic text-[#1B365D] opacity-80">{item.wine}</p>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-20 pt-12 border-t border-gray-100">
                    <p className="text-slate-500 italic text-sm">
                        Whole table ordered only. <br />
                        Dietary requirements for the tasting menu must be advised 24 hours in advance.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default DemoTasting;
