import { restaurantData } from '../../data/restaurantData';
import { motion } from 'framer-motion';

const DemoAbout = () => {
    const demo = restaurantData[1];

    return (
        <div className="min-h-screen">
            {/* Header */}
            <div className={`py-24 px-4 ${demo.colors.secondary} bg-opacity-10`}>
                <div className="max-w-5xl mx-auto text-center">
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`text-5xl md:text-6xl font-serif font-bold mb-6 ${demo.colors.text}`}
                    >
                        Our Tradition
                    </motion.h1>
                    <p className="text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
                        {demo.about}
                    </p>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-4 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <motion.img
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        src={demo.heroImage}
                        alt="Restaurant Interior"
                        className="rounded-2xl shadow-2xl"
                    />
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className={`text-3xl font-bold mb-6 ${demo.colors.text}`}>Why We Cook</h2>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            Food is more than just sustenance; it is a language that speaks of heritage, passion, and creativity.
                            At <b>{demo.name}</b>, we strive to make every meal a memorable conversation between the chef and the guest.
                        </p>
                        <p className="text-gray-600 mb-8 leading-relaxed">
                            Whether you are celebrating a milestone or just enjoying a Tuesday night out, we are honored to have you at our table.
                        </p>

                        <div className="grid grid-cols-2 gap-6">
                            <div className={`p-6 ${demo.colors.secondary} bg-opacity-20 rounded-xl`}>
                                <h3 className="font-bold text-2xl mb-1">20+</h3>
                                <p className="text-sm opacity-70">Years of Service</p>
                            </div>
                            <div className={`p-6 ${demo.colors.secondary} bg-opacity-20 rounded-xl`}>
                                <h3 className="font-bold text-2xl mb-1">50k+</h3>
                                <p className="text-sm opacity-70">Happy Guests</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default DemoAbout;
