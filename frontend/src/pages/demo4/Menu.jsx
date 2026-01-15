import { useState } from 'react';
import { motion } from 'framer-motion';

// Menu Items Data (Replicating the content from the screenshots)
const starters = [
    { name: "Mussels Soup", price: "$ 23.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: true },
    { name: "Sicilian Meatballs", price: "$ 25.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: false },
    { name: "Italian Spaghetti", price: "$ 12.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: false },
    { name: "Seafood Salad", price: "$ 17.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: false },
    { name: "Beef Burger", price: "$ 10.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: true },
    { name: "Roast Chicken", price: "$ 22.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: false },
    { name: "Stuffed Strawberry", price: "$ 15.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: false },
    { name: "Grilled Fish", price: "$ 36.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: true },
];

const mains = [
    { name: "Mussels Soup", price: "$ 23.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: true },
    { name: "Sicilian Meatballs", price: "$ 25.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: false },
    { name: "Italian Spaghetti", price: "$ 12.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: true },
    { name: "Seafood Salad", price: "$ 17.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: true },
    { name: "Beef Burger", price: "$ 10.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: false },
    { name: "Roast Chicken", price: "$ 22.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: true },
    { name: "Stuffed Strawberry", price: "$ 15.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: false },
    { name: "Grilled Fish", price: "$ 36.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: false },
];

const desserts = [
    { name: "Mussels Soup", price: "$ 23.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: false },
    { name: "Sicilian Meatballs", price: "$ 25.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: true },
    { name: "Italian Spaghetti", price: "$ 12.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: true },
    { name: "Seafood Salad", price: "$ 17.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: false },
    { name: "Beef Burger", price: "$ 10.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: false },
    { name: "Roast Chicken", price: "$ 22.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: true },
    { name: "Stuffed Strawberry", price: "$ 15.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: true },
    { name: "Grilled Fish", price: "$ 36.00", desc: "Lorem ipsum dolor sit amet, feugiat delicata.", starred: false },
];

// Offers Data
const offers = [
    { id: 1, name: "Cheese Croissants", desc: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGNyb2lzc2FudHxlbnwwfHwwfHx8MA%3D%3D" },
    { id: 2, name: "Bruschetti", desc: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.", image: "https://plus.unsplash.com/premium_photo-1677686707252-16013f466e61?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YnJ1c2NoZXR0YXxlbnwwfHwwfHx8MA%3D%3D" },
    { id: 3, name: "Awesome Vegetables", desc: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=600" },
    { id: 4, name: "Tasty Snacks", desc: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.", image: "https://plus.unsplash.com/premium_photo-1667621218497-c3b736215d86?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8VGFzdHklMjBTbmFja3N8ZW58MHx8MHx8fDA%3D" },
    { id: 5, name: "All-time Best Recipes", desc: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.", image: "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=600" },
    { id: 6, name: "Meal for Whole Family", desc: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.", image: "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=600" },
];

const MenuSection = ({ title, items }) => (
    <section className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto mb-20">
                <h2 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-stone-900">{title}</h2>
                <p className="text-gray-500 leading-relaxed font-light text-lg">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sedolorm reminusto doeiusmod tempor
                    incidition ulla mco laboris nisi ut aliquip ex ea commo condorico consectetur adipiscing elitut aliquip.
                </p>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
                {items.map((item, index) => (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                        key={index}
                        className="w-full"
                    >
                        <div className="flex items-end justify-between border-b border-gray-200 pb-2 mb-2">
                            <div className="flex items-center gap-2">
                                <h3 className="text-sm font-bold uppercase tracking-widest text-stone-800">{item.name}</h3>
                                {item.starred && <span className="text-xs">★</span>}
                            </div>
                            <span className="text-lg font-bold text-stone-900">{item.price}</span>
                        </div>
                        <p className="text-gray-400 font-light italic text-sm">{item.desc}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
);

const DemoMenu = () => {
    const [activeOffer, setActiveOffer] = useState(offers[0]);

    return (
        <div className="bg-white min-h-screen pt-32">

            {/* Awesome Starters */}
            <MenuSection title="Awesome Starters" items={starters} />

            {/* Today's Best Offer */}
            <section className="py-24 px-4 bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-col md:flex-row gap-16">
                        {/* Sidebar */}
                        <div className="w-full md:w-1/4 border-r border-stone-800 pr-8">
                            <ul className="space-y-8 text-right md:text-left">
                                {offers.map((offer) => (
                                    <li
                                        key={offer.id}
                                        className={`cursor-pointer uppercase tracking-widest text-xs font-bold transition-colors ${activeOffer.id === offer.id ? 'text-stone-900' : 'text-gray-400 hover:text-stone-600'}`}
                                        onClick={() => setActiveOffer(offer)}
                                    >
                                        {offer.name}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Content */}
                        <div className="w-full md:w-3/4 flex flex-col md:flex-row gap-12 items-center">
                            <div className="flex-1">
                                <h2 className="text-4xl font-serif font-bold text-stone-900 mb-8">Today's Best Offer</h2>
                                <p className="text-gray-500 font-light leading-relaxed mb-6">
                                    {activeOffer.desc}
                                </p>
                                <p className="text-gray-500 font-light leading-relaxed">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                                    incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                                    exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute
                                    irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
                                    pariatur. Excepteur sint occaecat cupidatat non.
                                </p>
                            </div>
                            <div className="flex-1">
                                <motion.img
                                    key={activeOffer.id}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.4 }}
                                    src={activeOffer.image}
                                    alt={activeOffer.name}
                                    className="w-full h-auto rounded-lg shadow-xl"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stunning Mains */}
            <MenuSection title="Stunning Mains" items={mains} />

            {/* Sweet Desserts */}
            <MenuSection title="Sweet Desserts" items={desserts} />
        </div>
    );
};

export default DemoMenu;
