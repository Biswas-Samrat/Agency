import { restaurantData } from '../../data/restaurantData';
import { motion } from 'framer-motion';
import { useState } from 'react';

// Import Food Icons
import burgerIcon from './assets/Home page/eattoday/burgrt.png';
import sandwichIcon from './assets/Home page/eattoday/sandwitch.png';
import drinkIcon from './assets/Home page/eattoday/drinks.png';
import appetizerIcon from './assets/Home page/eattoday/apatizer.png';
import chickenIcon from './assets/Home page/eattoday/Fried chicken.png';
import saladIcon from './assets/Home page/eattoday/salad.png';

const DemoMenu = () => {
    const demo = restaurantData[1];

    const [activeCategory, setActiveCategory] = useState("burgers");

    const menuCategories = [
        {
            id: "burgers",
            title: "Burgers",
            icon: burgerIcon,
            image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=2070",
            items: [
                { name: "Classic Cheeseburger", price: "$12.99", desc: "Angus beef, cheddar, lettuce, tomato, house sauce.", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500", tags: ["Most Popular"] },
                { name: "Spicy Jalapeno Burger", price: "$14.99", desc: "Pepper jack cheese, jalapenos, spicy mayo, brioche bun.", img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=500", tags: ["New"] },
                { name: "Double Bacon Smash", price: "$16.99", desc: "Two smashed patties, crispy bacon, caramelized onions.", img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=500", tags: ["Recommended"] },
                { name: "Mushroom Swiss", price: "$13.99", desc: "Sauteed mushrooms, swiss cheese, garlic aioli.", img: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?q=80&w=500", tags: [] }
            ]
        },
        {
            id: "sandwiches",
            title: "Sandwich",
            icon: sandwichIcon,
            image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=2070",
            items: [
                { name: "Club Sandwich", price: "$11.99", desc: "Turkey, ham, bacon, lettuce, tomato, mayo on white toast.", img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=500", tags: [] },
                { name: "Grilled Chicken Pesto", price: "$13.99", desc: "Grilled chicken breast, basil pesto, mozzarella, ciabatta.", img: "https://images.unsplash.com/photo-1521390188286-9dc0936d7083?q=80&w=500", tags: ["Recommended"] },
                { name: "BLT Supreme", price: "$10.99", desc: "Loads of bacon, crisp lettuce, ripe tomato, avocado.", img: "https://images.unsplash.com/photo-1554433607-66b5efe9d304?q=80&w=500", tags: ["Discount"] }
            ]
        },
        {
            id: "drinks",
            title: "Drinks",
            icon: drinkIcon,
            image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=2070",
            items: [
                { name: "Classic Milkshakes", price: "$6.99", desc: "Vanilla, Chocolate, or Strawberry topped with whipped cream.", img: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?q=80&w=500", tags: ["Most Popular"] },
                { name: "Fresh Lemonade", price: "$4.99", desc: "Squeezed fresh daily. Regular or Pink.", img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=500", tags: [] },
                { name: "Craft Soda", price: "$3.99", desc: "Cola, Root Beer, Orange, or Ginger Ale.", img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=500", tags: [] }
            ]
        },
        {
            id: "appetizer",
            title: "Appetizer",
            icon: appetizerIcon,
            image: "https://images.unsplash.com/photo-1541529086-f9ce336c16f8?q=80&w=2070",
            items: [
                { name: "Loaded Cheese Fries", price: "$8.99", desc: "Golden fries topped with melted cheese, bacon bits, scallions.", img: "https://images.unsplash.com/photo-1573080496987-a2f260341774?q=80&w=500", tags: ["Most Popular"] },
                { name: "Mozzarella Sticks", price: "$7.99", desc: "Breaded and fried mozzarella served with marinara.", img: "https://images.unsplash.com/photo-1531749668029-2db88e4276c7?q=80&w=500", tags: [] },
                { name: "Onion Rings", price: "$6.99", desc: "Thick cut, beer-battered onion rings with ranch.", img: "https://images.unsplash.com/photo-1639024471283-03518883512d?q=80&w=500", tags: [] }
            ]
        },
        {
            id: "friedchicken",
            title: "Fried Chicken",
            icon: chickenIcon,
            image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=2070",
            items: [
                { name: "family Bucket", price: "$24.99", desc: "12 pieces of crispy fried chicken, 2 large sides, biscuits.", img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=500", tags: ["Discount", "Family Size"] },
                { name: "Spicy Tenders", price: "$11.99", desc: "5 hand-breaded spicy chicken tenders with dipping sauce.", img: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?q=80&w=500", tags: ["Most Popular"] },
                { name: "Chicken Wings", price: "$12.99", desc: "8 wings tossed in BBQ, Buffalo, or Garlic Parmesan.", img: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=500", tags: [] }
            ]
        },
        {
            id: "salad",
            title: "Salad",
            icon: saladIcon,
            image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2070",
            items: [
                { name: "Caesar Salad", price: "$10.99", desc: "Romaine, croutons, parmesan, house caesar dressing.", img: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?q=80&w=500", tags: [] },
                { name: "Greek Salad", price: "$11.99", desc: "Cucumbers, tomatoes, kalamata olives, feta, oregano.", img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=500", tags: ["Recommended"] },
                { name: "Cobb Salad", price: "$13.99", desc: "Chicken, bacon, boiled egg, avocado, blue cheese.", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=500", tags: [] }
            ]
        }
    ];

    const TagBadge = ({ tag }) => {
        let bg = "bg-gray-800";
        if (tag === "Most Popular") bg = "bg-amber-500";
        if (tag === "Discount") bg = "bg-red-600";
        if (tag === "Recommended") bg = "bg-green-600";
        if (tag === "New") bg = "bg-blue-600";

        return (
            <span className={`${bg} text-white text-[10px] uppercase font-bold px-2 py-1 rounded-full tracking-wider shadow-sm`}>
                {tag}
            </span>
        );
    };

    return (
        <div className="bg-slate-50 min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden mb-8 mx-4 rounded-3xl mt-4">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=2070')" }}
                >
                    <div className="absolute inset-0 bg-black/50"></div>
                </div>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative z-10 text-center text-white"
                >
                    <h1 className="text-6xl md:text-8xl font-serif font-bold mb-4 drop-shadow-lg">Our Menu</h1>
                    <div className="w-24 h-1 bg-yellow-400 mx-auto rounded-full"></div>
                </motion.div>
            </section>

            {/* Category Navigation Bar */}
            <div className="sticky top-20 z-40 bg-white/95 backdrop-blur-md shadow-lg py-4 mb-16 mx-4 rounded-2xl border border-gray-100">
                <div className="max-w-7xl mx-auto px-4 overflow-x-auto no-scrollbar">
                    <div className="flex justify-center min-w-max gap-8 md:gap-16">
                        {menuCategories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => {
                                    setActiveCategory(category.id);
                                    document.getElementById(category.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                }}
                                className="group flex flex-col items-center gap-2 min-w-[80px]"
                            >
                                <div className={`w-16 h-16 p-2 rounded-full transition-all duration-300 ${activeCategory === category.id ? 'bg-amber-100 scale-110' : 'bg-gray-50 group-hover:bg-gray-100'}`}>
                                    <img
                                        src={category.icon}
                                        alt={category.title}
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                                <span className={`text-sm font-bold tracking-wide transition-colors ${activeCategory === category.id ? 'text-red-600' : 'text-gray-600 group-hover:text-gray-900'}`}>
                                    {category.title}
                                </span>
                                {activeCategory === category.id && (
                                    <motion.div
                                        layoutId="activeTab"
                                        className="w-12 h-1 bg-red-600 rounded-full mt-1"
                                    />
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 pb-24">
                <div className="flex flex-col gap-24">
                    {menuCategories.map((section, idx) => (
                        <div key={section.id} id={section.id} className="scroll-mt-24">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.5 }}
                            >
                                <div className="flex items-center gap-4 mb-10">
                                    <div className="h-px bg-gray-300 flex-grow"></div>
                                    <h2 className="text-4xl font-bold font-serif text-gray-800 uppercase tracking-widest">{section.title}</h2>
                                    <div className="h-px bg-gray-300 flex-grow"></div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-x-8 gap-y-10">
                                    {section.items.map((item, itemIdx) => (
                                        <motion.div
                                            key={itemIdx}
                                            className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 flex flex-col sm:flex-row hover:shadow-xl transition-shadow duration-300 group"
                                            whileHover={{ y: -5 }}
                                        >
                                            <div className="w-full sm:w-48 h-48 sm:h-auto relative shrink-0 overflow-hidden">
                                                <img
                                                    src={item.img}
                                                    alt={item.name}
                                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                                />
                                                <div className="absolute top-2 left-2 flex flex-col gap-1 items-start">
                                                    {item.tags.map(tag => <TagBadge key={tag} tag={tag} />)}
                                                </div>
                                            </div>
                                            <div className="p-6 flex flex-col justify-center flex-grow">
                                                <div className="flex justify-between items-start mb-2">
                                                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-red-600 transition-colors">{item.name}</h3>
                                                    <span className="text-xl font-bold text-red-600 shrink-0 ml-4">{item.price}</span>
                                                </div>
                                                <p className="text-gray-500 text-sm leading-relaxed mb-4">{item.desc}</p>
                                                <button className="self-start text-sm font-bold uppercase tracking-wider text-gray-800 border-b-2 border-yellow-400 hover:text-red-600 hover:border-red-600 transition-all pb-1">
                                                    Add to Order
                                                </button>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DemoMenu;
