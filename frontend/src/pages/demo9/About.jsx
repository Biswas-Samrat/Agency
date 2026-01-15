import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Award, Users, Calendar, Utensils } from 'lucide-react';

const DemoAbout = () => {
    const stats = [
        { icon: Award, value: "25+", label: "Years of Excellence" },
        { icon: Users, value: "100K+", label: "Happy Guests" },
        { icon: Calendar, value: "365", label: "Days Open" },
        { icon: Utensils, value: "150+", label: "Signature Dishes" },
    ];

    const team = [
        {
            name: "Marco Castellani",
            role: "Executive Chef",
            image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&h=400&fit=crop",
            bio: "With over 20 years of experience in Michelin-starred kitchens across Europe, Chef Marco brings unparalleled expertise to every dish he creates."
        },
        {
            name: "Sophie Laurent",
            role: "Pastry Chef",
            image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop",
            bio: "A graduate of Le Cordon Bleu Paris, Sophie creates desserts that are as beautiful as they are delicious, ending every meal on a sweet note."
        },
        {
            name: "James Mitchell",
            role: "Sous Chef",
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
            bio: "James brings creativity and precision to our kitchen, crafting innovative dishes that honor traditional techniques while pushing culinary boundaries."
        }
    ];

    return (
        <div className="bg-[#0b1517] min-h-screen font-sans text-white">
            {/* Hero Section */}
            <div className="h-[400px] md:h-[500px] relative overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&h=800&fit=crop')" }}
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
                            Our Story
                        </motion.span>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-6xl font-serif italic mb-4"
                        >
                            About Wilma
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="text-white/60 text-sm"
                        >
                            <Link to="/demo/9" className="hover:text-amber-500">Home</Link> / About
                        </motion.p>
                    </div>
                </div>
            </div>

            {/* Story Section with Image */}
            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Image */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=700&fit=crop"
                                alt="Restaurant Interior"
                                className="w-full h-[400px] md:h-[500px] object-cover"
                            />
                            <div className="absolute -bottom-6 -right-6 bg-amber-500 text-black p-6 hidden md:block">
                                <span className="text-4xl font-serif">25+</span>
                                <p className="text-sm uppercase tracking-wider">Years of Excellence</p>
                            </div>
                        </motion.div>

                        {/* Content */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className="text-amber-500 uppercase tracking-[0.3em] text-xs mb-4 block">
                                Welcome to Wilma
                            </span>
                            <h2 className="text-3xl md:text-4xl font-serif italic mb-6">
                                A Legacy of Flavor & Passion
                            </h2>
                            <p className="text-white/60 leading-relaxed mb-6">
                                Founded in 1998, Wilma Restaurant began as a small family-owned bistro with
                                a simple mission: to serve exceptional food made with love. Over the years,
                                we have grown into one of the city's most beloved dining destinations, but
                                our commitment to quality has never wavered.
                            </p>
                            <p className="text-white/60 leading-relaxed mb-8">
                                Every dish that leaves our kitchen tells a story of tradition, innovation,
                                and the finest ingredients sourced from local farmers and artisans. We believe
                                that great food brings people together, and we are honored to be part of your
                                most cherished moments.
                            </p>
                            <div className="flex gap-8">
                                <div>
                                    <span className="text-3xl font-serif text-amber-500">150+</span>
                                    <p className="text-white/50 text-sm">Signature Dishes</p>
                                </div>
                                <div>
                                    <span className="text-3xl font-serif text-amber-500">50+</span>
                                    <p className="text-white/50 text-sm">Wine Selection</p>
                                </div>
                                <div>
                                    <span className="text-3xl font-serif text-amber-500">15</span>
                                    <p className="text-white/50 text-sm">Awards Won</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Philosophy Section */}
            <section className="py-20 px-4 bg-[#0a1214]">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center p-8"
                        >
                            <div className="w-20 h-20 mx-auto mb-6 rounded-full overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=200&h=200&fit=crop"
                                    alt="Fresh Ingredients"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <h3 className="text-xl font-serif mb-4">Fresh Ingredients</h3>
                            <p className="text-white/50 text-sm">
                                We source the finest ingredients from local farms and trusted suppliers,
                                ensuring every dish is crafted with the freshest produce available.
                            </p>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-center p-8"
                        >
                            <div className="w-20 h-20 mx-auto mb-6 rounded-full overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=200&h=200&fit=crop"
                                    alt="Master Craftsmanship"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <h3 className="text-xl font-serif mb-4">Master Craftsmanship</h3>
                            <p className="text-white/50 text-sm">
                                Our chefs combine traditional techniques with modern innovation,
                                creating dishes that honor culinary heritage while pushing boundaries.
                            </p>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-center p-8"
                        >
                            <div className="w-20 h-20 mx-auto mb-6 rounded-full overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=200&h=200&fit=crop"
                                    alt="Warm Ambiance"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <h3 className="text-xl font-serif mb-4">Warm Ambiance</h3>
                            <p className="text-white/50 text-sm">
                                Step into a world of elegance and comfort, where every detail
                                is designed to make your dining experience truly memorable.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-[#0a1214] border-t border-white/5">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center"
                            >
                                <stat.icon size={36} className="mx-auto mb-4 text-amber-500" />
                                <h3 className="text-3xl md:text-4xl font-serif mb-2">{stat.value}</h3>
                                <p className="text-white/50 text-sm">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Chef Section */}
            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="text-amber-500 uppercase tracking-[0.3em] text-xs mb-4 block">
                            Meet Our Team
                        </span>
                        <h2 className="text-3xl md:text-4xl font-serif italic">
                            The Culinary Masters
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {team.map((member, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center group"
                            >
                                <div className="relative mb-6 overflow-hidden">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className="w-full h-[350px] object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                                    />
                                    <div className="absolute inset-0 bg-amber-500/0 group-hover:bg-amber-500/20 transition-colors duration-500"></div>
                                </div>
                                <h3 className="text-xl font-serif mb-2">{member.name}</h3>
                                <p className="text-amber-500 text-sm mb-4">{member.role}</p>
                                <p className="text-white/50 text-sm px-4">
                                    {member.bio}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gallery Section */}
            <section className="py-20 px-4 bg-[#0a1214]">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <span className="text-amber-500 uppercase tracking-[0.3em] text-xs mb-4 block">
                            Our Space
                        </span>
                        <h2 className="text-3xl md:text-4xl font-serif italic">
                            Step Inside Wilma
                        </h2>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="col-span-2 row-span-2"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=600&fit=crop"
                                alt="Restaurant"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                            />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                        >
                            <img
                                src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=300&h=300&fit=crop"
                                alt="Dish"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                            />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            <img
                                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&h=300&fit=crop"
                                alt="Food"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                            />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                        >
                            <img
                                src="https://images.unsplash.com/photo-1546833998-877b37c2e5c6?w=300&h=300&fit=crop"
                                alt="Wine"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                            />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                        >
                            <img
                                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=300&h=300&fit=crop"
                                alt="Dining"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl md:text-4xl font-serif italic mb-6">
                        Experience Wilma
                    </h2>
                    <p className="text-white/60 mb-8 max-w-lg mx-auto">
                        Join us for an unforgettable culinary journey. Reserve your table today
                        and discover why Wilma has been a beloved dining destination for over 25 years.
                    </p>
                    <Link
                        to="/demo/9/location"
                        className="inline-block bg-amber-500 text-black px-10 py-4 uppercase tracking-wider text-sm font-medium hover:bg-amber-400 transition-colors"
                    >
                        Make a Reservation
                    </Link>
                </motion.div>
            </section>
        </div>
    );
};

export default DemoAbout;
