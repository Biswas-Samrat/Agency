const fs = require('fs');
const path = require('path');

const demoCount = 9;
const baseDir = path.join(__dirname, '../src/pages');

// Templates
const homeTemplate = (id) => `import { restaurantData } from '../../data/restaurantData';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const DemoHome = () => {
    const demo = restaurantData[${id}];

    return (
        <div>
            {/* Hero */}
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: \`url(\${demo.heroImage})\` }}
                >
                    <div className={\`absolute inset-0 \${demo.colors.primary} opacity-60 mix-blend-multiply\`}></div>
                </div>

                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={\`\${demo.colors.textLight} uppercase tracking-[0.3em] text-sm md:text-base mb-4 block font-semibold\`}
                    >
                        Welcome to
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className={\`\${demo.colors.textLight} text-5xl md:text-8xl font-serif font-bold mb-8 leading-tight\`}
                    >
                        {demo.name}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className={\`\${demo.colors.textLight} text-lg md:text-2xl opacity-90 mb-10 max-w-2xl mx-auto font-light\`}
                    >
                        {demo.tagline}
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6 }}
                    >
                        <Link
                            to="menu"
                            className={\`inline-flex items-center gap-2 px-8 py-4 \${demo.colors.secondary} \${demo.colors.primary.replace('bg-', 'text-')} rounded-full font-bold uppercase tracking-wider hover:opacity-90 transition-all transform hover:-translate-y-1\`}
                        >
                            View Menu <ArrowRight size={18} />
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Mini About Preview */}
            <section className="py-24 px-4">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className={\`text-4xl font-serif font-bold mb-6 \${demo.colors.text}\`}>Our Story</h2>
                    <p className="text-lg leading-relaxed text-gray-600 mb-8">{demo.about}</p>
                    <Link to="about" className={\`inline-block border-b-2 \${demo.colors.accent.replace('text-', 'border-')} pb-1 font-bold uppercase tracking-wide hover:opacity-75\`}>Meet the Team</Link>
                </div>
            </section>
        </div>
    );
};

export default DemoHome;
`;

const aboutTemplate = (id) => `import { restaurantData } from '../../data/restaurantData';
import { motion } from 'framer-motion';

const DemoAbout = () => {
    const demo = restaurantData[${id}];

    return (
        <div className="min-h-screen">
            {/* Header */}
            <div className={\`py-24 px-4 \${demo.colors.secondary} bg-opacity-10\`}>
                <div className="max-w-5xl mx-auto text-center">
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={\`text-5xl md:text-6xl font-serif font-bold mb-6 \${demo.colors.text}\`}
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
                        <h2 className={\`text-3xl font-bold mb-6 \${demo.colors.text}\`}>Why We Cook</h2>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            Food is more than just sustenance; it is a language that speaks of heritage, passion, and creativity.
                            At <b>{demo.name}</b>, we strive to make every meal a memorable conversation between the chef and the guest.
                        </p>
                        <p className="text-gray-600 mb-8 leading-relaxed">
                            Whether you are celebrating a milestone or just enjoying a Tuesday night out, we are honored to have you at our table.
                        </p>

                        <div className="grid grid-cols-2 gap-6">
                            <div className={\`p-6 \${demo.colors.secondary} bg-opacity-20 rounded-xl\`}>
                                <h3 className="font-bold text-2xl mb-1">20+</h3>
                                <p className="text-sm opacity-70">Years of Service</p>
                            </div>
                            <div className={\`p-6 \${demo.colors.secondary} bg-opacity-20 rounded-xl\`}>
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
`;

const menuTemplate = (id) => `import { restaurantData } from '../../data/restaurantData';
import { motion } from 'framer-motion';

const DemoMenu = () => {
    const demo = restaurantData[${id}];

    return (
        <div className="py-24 px-4 bg-slate-50 min-h-screen">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={\`text-5xl font-serif font-bold mb-4 \${demo.colors.text}\`}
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
                            <h2 className={\`text-2xl font-bold mb-8 pb-4 border-b \${demo.colors.accent} border-opacity-20\`}>{section.category}</h2>
                            <div className="space-y-8">
                                {section.items.map((item) => (
                                    <div key={item.name} className="flex justify-between items-baseline group">
                                        <div className="flex-1 pr-8">
                                            <div className="flex justify-between items-baseline mb-1">
                                                <h3 className={\`text-lg font-bold \${demo.colors.text} group-hover:\${demo.colors.accent.replace('text-', 'text-')} transition-colors\`}>{item.name}</h3>
                                                <span className={\`font-mono font-bold \${demo.colors.accent}\`}>{item.price}</span>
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
`;

const locationTemplate = (id) => `import { restaurantData } from '../../data/restaurantData';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const DemoLocation = () => {
    const demo = restaurantData[${id}];

    return (
        <div className="min-h-screen py-24 px-4 bg-slate-50">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={\`text-5xl font-serif font-bold mb-4 \${demo.colors.text}\`}
                    >
                        Visit Us
                    </motion.h1>
                    <p className="text-gray-500">We can't wait to serve you.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
                    {/* Info Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-white p-10 rounded-2xl shadow-lg"
                    >
                        <h2 className="text-2xl font-bold mb-8">Contact Info</h2>

                        <div className="space-y-8">
                            <div className="flex items-start gap-4">
                                <div className={\`p-4 rounded-full \${demo.colors.secondary} bg-opacity-20 \${demo.colors.accent}\`}>
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Our Location</h3>
                                    <p className="text-gray-600">{demo.contact.address}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className={\`p-4 rounded-full \${demo.colors.secondary} bg-opacity-20 \${demo.colors.accent}\`}>
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Phone Number</h3>
                                    <p className="text-gray-600">{demo.contact.phone}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className={\`p-4 rounded-full \${demo.colors.secondary} bg-opacity-20 \${demo.colors.accent}\`}>
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Email Address</h3>
                                    <p className="text-gray-600">{demo.contact.email}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className={\`p-4 rounded-full \${demo.colors.secondary} bg-opacity-20 \${demo.colors.accent}\`}>
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Opening Hours</h3>
                                    <p className="text-gray-600">Mon-Fri: 11:00 AM - 10:00 PM</p>
                                    <p className="text-gray-600">Sat-Sun: 10:00 AM - 11:00 PM</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Map Placeholder */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="h-full min-h-[400px] bg-slate-200 rounded-2xl overflow-hidden relative shadow-lg"
                    >
                        <div className="absolute inset-0 flex items-center justify-center text-slate-400 font-bold text-lg">
                            Interactive Map Placeholder
                        </div>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937950147!2d-73.98731968482413!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes+Square!5e0!3m2!1sen!2sus!4v1510579767645"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            className="absolute inset-0 grayscale opacity-80 hover:grayscale-0 transition-all duration-700"
                        ></iframe>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default DemoLocation;
`;

for (let i = 1; i <= demoCount; i++) {
    const dir = path.join(baseDir, `demo${i}`);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }

    fs.writeFileSync(path.join(dir, 'Home.jsx'), homeTemplate(i));
    fs.writeFileSync(path.join(dir, 'About.jsx'), aboutTemplate(i));
    fs.writeFileSync(path.join(dir, 'Menu.jsx'), menuTemplate(i));
    fs.writeFileSync(path.join(dir, 'Location.jsx'), locationTemplate(i));

    console.log(`Created files for demo${i}`);
}
