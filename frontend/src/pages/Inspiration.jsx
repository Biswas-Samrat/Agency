import { motion } from 'framer-motion';

const Inspiration = () => {
    const examples = [
        { id: 1, title: 'Modern Fusion', img: 'https://images.unsplash.com/photo-1550966871-3ed3c47e2ce2?q=80&w=2070' },
        { id: 2, title: 'Rustic Italian', img: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974' },
        { id: 3, title: 'Urban Coffee', img: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2071' },
        { id: 4, title: 'Seafood Luxury', img: 'https://images.unsplash.com/photo-1537047902294-62286416950a?q=80&w=2086' },
    ];

    return (
        <div className="min-h-screen pt-20 pb-20 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold text-brand-deep mb-4">Design Inspiration</h1>
                    <p className="text-gray-600 max-w-2xl mx-auto">Explore some of the design concepts that drive our creativity.</p>
                </div>

                <div className="masonry-grid grid grid-cols-1 md:grid-cols-2 gap-8">
                    {examples.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer"
                        >
                            <img src={item.img} alt={item.title} className="w-full h-80 object-cover transform group-hover:scale-105 transition-transform duration-500" />
                            <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                                <h3 className="text-white text-2xl font-bold">{item.title}</h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Inspiration;
