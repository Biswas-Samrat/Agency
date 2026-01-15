import { restaurantData } from '../../data/restaurantData';
import { motion } from 'framer-motion';

const DemoMenu = () => {
    const demo = restaurantData[6];

    return (
        <div className="py-24 px-4 bg-slate-50 min-h-screen">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`text-5xl font-serif font-bold mb-4 ${demo.colors.text}`}
                    >
                        Menu
                    </motion.h1>
                    <p className="text-gray-500 uppercase tracking-widest">Taste the Difference</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {demo.menu.map((section, idx) => (
                        <motion.div
                            key={section.category}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.2 }}
                            className="bg-white p-8 rounded-xl shadow-sm border border-slate-100"
                        >
                            <h2 className={`text-2xl font-bold mb-8 pb-4 border-b ${demo.colors.accent} border-opacity-20`}>{section.category}</h2>
                            <div className="space-y-8">
                                {section.items.map((item) => (
                                    <div key={item.name} className="flex justify-between items-baseline group">
                                        <div className="flex-1 pr-8">
                                            <div className="flex justify-between items-baseline mb-1">
                                                <h3 className={`text-lg font-bold ${demo.colors.text} group-hover:${demo.colors.accent.replace('text-', 'text-')} transition-colors`}>{item.name}</h3>
                                                <span className={`font-mono font-bold ${demo.colors.accent}`}>{item.price}</span>
                                            </div>
                                            <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DemoMenu;
