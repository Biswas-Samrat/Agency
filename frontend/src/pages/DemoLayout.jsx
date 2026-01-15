import { Outlet, useParams, Link, useLocation } from 'react-router-dom';
import { restaurantData } from '../data/restaurantData';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MapPin, Phone, Mail } from 'lucide-react';
import { useState } from 'react';
import demo5Logo from './demo5/assets/homepage/logo.png';
import demo6Logo from './demo6/assets/homepage/logo.png';
import demo7FooterBg from './demo7/assets/ff/bbgg.png'; // Demo 7 Footer Background
import demo8Logo from './demo8/asssets/logo.png'; // Demo 8 Logo
import demo8FooterBg from './demo8/asssets/footer/bg.png'; // Demo 8 Footer Background
// Demo 8 Instagram images (reusing item images)
import demo8Insta1 from './demo8/asssets/item/imgi_18_22.png';
import demo8Insta2 from './demo8/asssets/item/imgi_19_23.png';
import demo8Insta3 from './demo8/asssets/item/imgi_20_24.png';
import demo8Insta4 from './demo8/asssets/item/imgi_21_18.png';
import demo8Insta5 from './demo8/asssets/item/imgi_22_21.png';
import demo8Insta6 from './demo8/asssets/item/imgi_23_17.png';
// Demo 9
import demo9Logo from './demo9/assets/home/hero/logo.png';

const DemoLayout = ({ demoId }) => {
    const params = useParams();
    const id = demoId || params.id;
    const demo = restaurantData[id];
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    if (!demo) return <div>Demo not found</div>;

    const navLinks = [
        { name: 'Home', path: `/demo/${id}` },
        { name: 'About', path: `/demo/${id}/about` },
        { name: 'Menu', path: `/demo/${id}/menu` },
        { name: 'Location', path: `/demo/${id}/location` },
    ];

    const demo1Links = [
        { name: 'Home', path: `/demo/${id}` },
        { name: 'Our menu', path: `/demo/${id}/menu` },
        { name: 'Book a table', path: `/demo/${id}/book` },
        { name: 'Contact', path: `/demo/${id}/location` },
    ];

    const demo2Links = [
        { name: 'Home', path: `/demo/${id}` },
        { name: 'Menu', path: `/demo/${id}/menu` },
        { name: 'About us', path: `/demo/${id}/about` },
        { name: 'Book a table', path: `/demo/${id}/book` },
        { name: 'Gallery', path: `/demo/${id}/gallery` },
        { name: 'Find us', path: `/demo/${id}/location` },
    ];

    const demo3Links = [
        { name: 'Home', path: `/demo/${id}` },
        { name: 'Menu', path: `/demo/${id}/menu` },
        { name: 'Order Online', path: `/demo/${id}/order` },
        { name: 'Book a table', path: `/demo/${id}/book` },
        { name: 'Gallery', path: `/demo/${id}/gallery` },
        { name: 'About Us', path: `/demo/${id}/about` },
        { name: 'Contact', path: `/demo/${id}/location` },
    ];

    const demo6Links = [
        { name: 'Home', path: `/demo/${id}` },
        { name: 'Rejarvation', path: `/demo/${id}/book` }, // User requested spelling
        { name: 'Menu', path: `/demo/${id}/menu` },
        { name: 'abaout us', path: `/demo/${id}/about` }, // User requested spelling
    ];

    const demo7Links = [
        { name: 'Home', path: `/demo/${id}` },
        { name: 'About', path: `/demo/${id}/about` },
        { name: 'Menus', path: `/demo/${id}/menu` },
        { name: 'Tasting Menu', path: `/demo/${id}/tasting-menu` },
        { name: 'Wine List', path: `/demo/${id}/wine-list` },
    ];

    const demo8Links = [
        { name: 'Home', path: `/demo/${id}` },
        { name: 'Menu', path: `/demo/${id}/menu` },
        { name: 'gallary', path: `/demo/${id}/gallery` },
        { name: 'abaout us', path: `/demo/${id}/about` },
    ];

    const demo9Links = [
        { name: 'Home', path: `/demo/${id}` },
        { name: 'About', path: `/demo/${id}/about` },
        { name: 'Our Menus', path: `/demo/${id}/menu` },
        { name: 'Reservation', path: `/demo/${id}/location` },
        { name: 'Contact', path: `/demo/${id}/location` },
    ];

    const isDemo1 = id == 1;
    const isDemo2 = id == 2;
    const isDemo3 = id == 3;
    const isDemo4 = id == 4;
    const isDemo5 = id == 5;
    const isDemo6 = id == 6;
    const isDemo7 = id == 7;
    const isDemo8 = id == 8;
    const isDemo9 = id == 9;

    // Determine nav links based on demo ID, defaulting to standard navLinks
    let currentNavLinks = navLinks;
    if (isDemo1) currentNavLinks = demo1Links;
    else if (isDemo2) currentNavLinks = demo2Links;
    else if (isDemo3) currentNavLinks = demo3Links;
    else if (isDemo6) currentNavLinks = demo6Links;
    else if (isDemo7) currentNavLinks = demo7Links;
    else if (isDemo8) currentNavLinks = demo8Links;
    else if (isDemo9) currentNavLinks = demo9Links;

    return (
        <div className={`min-h-screen ${demo.colors.text} bg-white font-sans selection:bg-black selection:text-white ${isDemo2 ? 'font-luxury' : ''}`}>

            {/* Top Bar for "Return to Main Site" - keeping it discrete */}
            <div className="bg-slate-900 text-white text-xs py-2 px-4 flex justify-between items-center relative z-[60]">
                <span>Viewing Demo: <b>{demo.name}</b></span>
                <Link to="/restaurant" className="hover:underline opacity-80 hover:opacity-100">← Back to Agency</Link>
            </div>

            {/* Demo 4 & 7 Custom Navigation (Hamburger Only) */}
            {(isDemo4 || isDemo7) && (
                <>
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className={`fixed top-8 left-8 z-[100] p-3 transition-transform hover:scale-110 ${isMenuOpen && isDemo7 ? 'text-black' : 'text-white mix-blend-difference'}`}
                    >
                        {isMenuOpen ? <X size={32} /> : <div className="space-y-2 cursor-pointer"><div className="w-8 h-0.5 bg-white"></div><div className="w-7 h-0.5 bg-white"></div></div>}
                    </button>

                    <AnimatePresence>
                        {isMenuOpen && (
                            <>
                                {/* Backdrop for closing on outside click */}
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm"
                                />

                                <motion.div
                                    initial={{ x: '-100%' }}
                                    animate={{ x: 0 }}
                                    exit={{ x: '-100%' }}
                                    transition={{ type: 'tween', duration: 0.4, ease: "easeOut" }}
                                    className={`fixed inset-y-0 left-0 z-[90] flex items-center justify-center ${isDemo7
                                        ? 'w-full md:w-[40%] bg-white text-slate-900 border-r border-gray-100 shadow-2xl'
                                        : 'w-full bg-black/90 backdrop-blur-md text-white'
                                        }`}
                                >
                                    <div className="flex flex-col items-center space-y-8">
                                        {currentNavLinks.map((link) => (
                                            <Link
                                                key={link.name}
                                                to={link.path}
                                                onClick={() => setIsMenuOpen(false)}
                                                className={`text-3xl md:text-4xl font-serif font-bold uppercase tracking-widest transition-colors ${isDemo7
                                                    ? 'hover:text-cyan-600'
                                                    : 'hover:text-cyan-500'
                                                    }`}
                                            >
                                                {link.name}
                                            </Link>
                                        ))}
                                    </div>
                                </motion.div>
                            </>
                        )}
                    </AnimatePresence>
                </>
            )}

            {/* Standard Restaurant Navbar (Hidden for Demo 4 & 7) */}
            {!isDemo4 && !isDemo7 && (
                <nav className={`${!isDemo2 && !isDemo3 && !isDemo6 && !isDemo8 && !isDemo9 ? 'sticky top-0 shadow-lg' : ''} ${isDemo3 ? 'absolute top-0 w-full bg-transparent mt-8 flex justify-center' : ''} ${isDemo6 ? 'absolute top-0 w-full bg-transparent mt-8' : ''} ${isDemo8 ? 'sticky top-0 bg-[#FFF8F0] shadow-sm' : ''} ${isDemo9 ? 'absolute top-0 w-full bg-transparent z-50 mt-6 pt-4' : ''} z-50 ${isDemo3 || isDemo8 || isDemo9 ? '' : demo.colors.primary} ${isDemo8 ? 'text-[#1a1a2e]' : isDemo9 ? 'text-white' : demo.colors.textLight} transition-colors duration-300 ${isDemo1 ? 'rounded-3xl mt-4 mx-4 mb-4' : 'w-full'}`}>
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-center h-20">
                            {/* Logo */}
                            <Link to={`/demo/${id}`} className="text-2xl md:text-3xl font-bold font-serif tracking-wider shrink-0 mr-8">
                                {isDemo5 ? (
                                    <img src={demo5Logo} alt={demo.name} className="h-12 w-auto object-contain" />
                                ) : isDemo6 ? (
                                    <img src={demo6Logo} alt={demo.name} className="h-16 w-auto object-contain" />
                                ) : isDemo8 ? (
                                    <img src={demo8Logo} alt={demo.name} className="h-10 w-auto object-contain" />
                                ) : isDemo9 ? (
                                    <img src={demo9Logo} alt={demo.name} className="h-10 w-auto object-contain" />
                                ) : (
                                    demo.name
                                )}
                            </Link>

                            {/* Desktop Links */}
                            <div className={`hidden md:flex ${isDemo1 ? 'flex-1 justify-between items-center' : isDemo3 ? 'w-full justify-center space-x-10' : 'space-x-10'}`}>
                                <div className={`flex ${isDemo1 ? 'space-x-8' : 'space-x-10'}`}>
                                    {currentNavLinks.map((link) => (
                                        <Link
                                            key={link.name}
                                            to={link.path}
                                            className={`uppercase tracking-widest text-sm font-semibold hover:opacity-75 transition-opacity ${location.pathname === link.path ? 'opacity-100 border-b-2 border-white' : 'opacity-80'}`}
                                        >
                                            {link.name}
                                        </Link>
                                    ))}
                                </div>

                                {isDemo1 && (
                                    <Link
                                        to={`/demo/${id}/order`}
                                        className="bg-yellow-400 text-white px-6 py-2 rounded-md font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
                                    >
                                        Order Online
                                    </Link>
                                )}
                            </div>

                            {/* Mobile Menu Toggle */}
                            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-current">
                                {isMenuOpen ? <X /> : <Menu />}
                            </button>
                        </div>
                    </div>

                    {/* Mobile Menu Dropdown */}
                    <AnimatePresence>
                        {isMenuOpen && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className={`md:hidden overflow-hidden ${demo.colors.primary}`}
                            >
                                <div className="px-4 pb-6 space-y-4 flex flex-col items-center">
                                    {currentNavLinks.map((link) => (
                                        <Link
                                            key={link.name}
                                            to={link.path}
                                            onClick={() => setIsMenuOpen(false)}
                                            className="text-lg font-medium opacity-90 hover:opacity-100 uppercase tracking-wide"
                                        >
                                            {link.name}
                                        </Link>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </nav>
            )}

            {/* Page Content */}
            <main>
                <Outlet context={{ demo }} />
            </main>

            {/* Footer */}
            {isDemo7 ? (
                <footer className="relative bg-cover bg-center text-white" style={{ backgroundImage: `url(${demo7FooterBg})` }}>
                    <div className="absolute inset-0 bg-[#0A2239]/90"></div> {/* Blue overlay */}

                    <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-sm leading-relaxed font-sans">
                            {/* Brand Column */}
                            <div>
                                <h2 className="font-handwriting text-5xl mb-6">Patio.Time</h2>
                                <p className="mb-8 opacity-90">
                                    Food is the foundation of true happiness. We serve only the freshest catches from waters. Seafood is our passion, freshness is our mission, and quality is our commitment.
                                </p>
                                <div className="flex gap-4 text-lg">
                                    <a href="#" className="hover:text-cyan-400"><i className="fab fa-facebook-f"></i> F</a>
                                    <a href="#" className="hover:text-cyan-400"><i className="fab fa-twitter"></i> T</a>
                                    <a href="#" className="hover:text-cyan-400"><i className="fab fa-pinterest"></i> P</a>
                                    <a href="#" className="hover:text-cyan-400"><i className="fab fa-instagram"></i> I</a>
                                </div>
                            </div>

                            {/* Location Column */}
                            <div>
                                <h4 className="font-bold uppercase tracking-widest text-lg mb-6">Location</h4>
                                <div className="space-y-1 mb-8 opacity-90">
                                    <p>Upper Level,</p>
                                    <p>Shop 15, 5 Macquarie Street</p>
                                    <p>East Circular Quay,</p>
                                    <p>Sydney NSW 2000</p>
                                    <p>Phone: 02 5560 1200</p>
                                </div>
                                <a href="#" className="inline-block border-b-2 border-orange-500 pb-1 font-bold uppercase tracking-widest text-xs hover:text-orange-500 transition-colors">View On Map</a>
                            </div>

                            {/* Opening Hours Column */}
                            <div>
                                <h4 className="font-bold uppercase tracking-widest text-lg mb-6">Opening Hours</h4>
                                <div className="mb-6 opacity-90">
                                    <p className="font-bold mb-1">LUNCH</p>
                                    <p>Saturday and Sunday</p>
                                    <p>Reservations from 12pm to 1:30pm</p>
                                </div>
                                <div className="opacity-90">
                                    <p className="font-bold mb-1">DINNER</p>
                                    <p>Thursday to Sunday</p>
                                    <p>Reservations from 6pm to 9pm</p>
                                </div>
                            </div>

                            {/* Contact Column */}
                            <div>
                                <h4 className="font-bold uppercase tracking-widest text-lg mb-6">Contact</h4>
                                <div className="space-y-4">
                                    <button className="w-full border border-white py-3 px-6 font-bold uppercase text-xs tracking-widest hover:bg-white hover:text-[#0A2239] transition-colors">
                                        Email Us
                                    </button>
                                    <button className="w-full border border-white py-3 px-6 font-bold uppercase text-xs tracking-widest hover:bg-white hover:text-[#0A2239] transition-colors">
                                        Phone: (02) 5560 1200
                                    </button>
                                    <button className="w-full bg-[#E3540C] border border-[#E3540C] py-3 px-6 font-bold uppercase text-xs tracking-widest hover:bg-[#c44608] transition-colors text-white">
                                        Make a Reservation
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Bottom Bar */}
                    <div className="relative z-10 border-t border-white/10 py-8 text-center text-xs opacity-60">
                        <p>&copy; {new Date().getFullYear()} Patio Time. All Rights Reserved.</p>
                    </div>
                </footer>
            ) : isDemo8 ? (
                <footer className="relative bg-cover bg-center text-white" style={{ backgroundImage: `url(${demo8FooterBg})` }}>
                    <div className="absolute inset-0 bg-[#1a1a2e]/95"></div>

                    <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-sm">
                            {/* Brand Column */}
                            <div>
                                <div className="flex items-center gap-2 mb-6">
                                    <img src={demo8Logo} alt="Cafeu" className="h-10 w-auto" />
                                </div>
                                <p className="text-gray-400 mb-6 leading-relaxed">
                                    Lorem ipsum dolor sit consectetur, arne adipiscing elit, sed do
                                </p>
                                <div className="space-y-3 text-gray-400 text-sm">
                                    <p className="flex items-start gap-3">
                                        <MapPin size={18} className="shrink-0 mt-0.5 text-[#F5A623]" />
                                        <span>4920 Trails End Road Ft United States, FL 33311</span>
                                    </p>
                                    <p className="flex items-start gap-3">
                                        <Mail size={18} className="shrink-0 mt-0.5 text-[#F5A623]" />
                                        <span>info@example.com<br />test@example.com</span>
                                    </p>
                                    <p className="flex items-start gap-3">
                                        <Phone size={18} className="shrink-0 mt-0.5 text-[#F5A623]" />
                                        <span>+123 456 679 123<br />+123 456 789</span>
                                    </p>
                                </div>
                            </div>

                            {/* Quick Links Column */}
                            <div>
                                <h4 className="font-bold text-lg mb-6">Quick links</h4>
                                <ul className="space-y-3 text-gray-400">
                                    <li><Link to={`/demo/${id}/menu`} className="hover:text-[#F5A623] transition-colors">Pizza</Link></li>
                                    <li><Link to={`/demo/${id}/menu`} className="hover:text-[#F5A623] transition-colors">Burger</Link></li>
                                    <li><Link to={`/demo/${id}/menu`} className="hover:text-[#F5A623] transition-colors">Cake</Link></li>
                                    <li><Link to={`/demo/${id}/menu`} className="hover:text-[#F5A623] transition-colors">Chocolate</Link></li>
                                    <li><Link to={`/demo/${id}/menu`} className="hover:text-[#F5A623] transition-colors">Ice Cream</Link></li>
                                    <li><Link to={`/demo/${id}/menu`} className="hover:text-[#F5A623] transition-colors">Pizza</Link></li>
                                    <li><Link to={`/demo/${id}/menu`} className="hover:text-[#F5A623] transition-colors">Burger</Link></li>
                                </ul>
                            </div>

                            {/* Instagram Column */}
                            <div>
                                <h4 className="font-bold text-lg mb-6">Instagram</h4>
                                <div className="grid grid-cols-3 gap-2">
                                    <img src={demo8Insta1} alt="Instagram" className="w-full aspect-square object-cover rounded hover:opacity-80 transition-opacity cursor-pointer" />
                                    <img src={demo8Insta2} alt="Instagram" className="w-full aspect-square object-cover rounded hover:opacity-80 transition-opacity cursor-pointer" />
                                    <img src={demo8Insta3} alt="Instagram" className="w-full aspect-square object-cover rounded hover:opacity-80 transition-opacity cursor-pointer" />
                                    <img src={demo8Insta4} alt="Instagram" className="w-full aspect-square object-cover rounded hover:opacity-80 transition-opacity cursor-pointer" />
                                    <img src={demo8Insta5} alt="Instagram" className="w-full aspect-square object-cover rounded hover:opacity-80 transition-opacity cursor-pointer" />
                                    <img src={demo8Insta6} alt="Instagram" className="w-full aspect-square object-cover rounded hover:opacity-80 transition-opacity cursor-pointer" />
                                </div>
                            </div>

                            {/* Subscribe Column */}
                            <div>
                                <h4 className="font-bold text-lg mb-6">Subscribe</h4>
                                <p className="text-gray-400 mb-6 leading-relaxed">
                                    Lorem ipsum dolor si consectetur adipisicing elit, sed eiusmotempor incididunt ut labore et
                                </p>
                                <div className="flex">
                                    <input
                                        type="email"
                                        placeholder="Enter Your Email"
                                        className="flex-1 bg-white/10 border border-white/20 px-4 py-3 text-sm placeholder-gray-500 focus:outline-none focus:border-[#F5A623]"
                                    />
                                    <button className="bg-[#F5A623] hover:bg-[#e09515] px-4 py-3 transition-colors">
                                        <Mail size={18} />
                                    </button>
                                </div>
                                <div className="flex gap-4 mt-6 text-gray-400">
                                    <a href="#" className="hover:text-[#F5A623] transition-colors">f</a>
                                    <a href="#" className="hover:text-[#F5A623] transition-colors">t</a>
                                    <a href="#" className="hover:text-[#F5A623] transition-colors">s</a>
                                    <a href="#" className="hover:text-[#F5A623] transition-colors">in</a>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Bottom Bar */}
                    <div className="relative z-10 border-t border-white/10 py-6 text-center text-xs text-gray-500">
                        <p>&copy; {new Date().getFullYear()} Cafeu. All Rights Reserved.</p>
                    </div>
                </footer>
            ) : isDemo9 ? (
                <footer className="bg-[#0d1a1a] text-white py-12">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                            {/* Left - Logo */}
                            <div className="flex items-center gap-6">
                                <div className="text-center md:text-left">
                                    <h3 className="text-3xl md:text-4xl font-serif italic text-amber-500">Wilma</h3>
                                    <span className="text-amber-500/70 text-xs uppercase tracking-[0.3em]">Restaurant</span>
                                </div>
                                <div className="hidden md:block w-[1px] h-24 bg-amber-500/50"></div>
                            </div>

                            {/* Center - Navigation */}
                            <nav className="flex flex-col items-center gap-4 text-sm">
                                <Link to={`/demo/${id}/menu`} className="uppercase tracking-wider hover:text-amber-500 transition-colors">Our Menus</Link>
                                <Link to={`/demo/${id}/location`} className="uppercase tracking-wider hover:text-amber-500 transition-colors">Reservation</Link>
                                <Link to={`/demo/${id}/about`} className="uppercase tracking-wider hover:text-amber-500 transition-colors">About</Link>
                                <Link to={`/demo/${id}/location`} className="uppercase tracking-wider hover:text-amber-500 transition-colors">Contact Us</Link>
                            </nav>

                            {/* Right - Social & Copyright */}
                            <div className="flex flex-col items-center md:items-end gap-4">
                                <div className="flex gap-4">
                                    <a href="#" className="w-8 h-8 flex items-center justify-center text-white hover:text-amber-500 transition-colors">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                                    </a>
                                    <a href="#" className="w-8 h-8 flex items-center justify-center text-white hover:text-amber-500 transition-colors">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
                                    </a>
                                    <a href="#" className="w-8 h-8 flex items-center justify-center text-white hover:text-amber-500 transition-colors">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><circle cx="6.5" cy="12" r="2.5" /><circle cx="17.5" cy="12" r="2.5" /><circle cx="12" cy="6.5" r="2.5" /></svg>
                                    </a>
                                </div>
                                <p className="text-white/40 text-xs">
                                    © Copyright <span className="text-amber-500">ThemeGoods</span> All Right Reserved.
                                </p>
                            </div>
                        </div>
                    </div>
                </footer>
            ) : !isDemo6 && (isDemo2 ? (
                <footer className="bg-[#0d1b2a] text-white pt-24 pb-12 font-luxury mt-0 border-t border-white/5">
                    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10 mb-20">
                        {/* Col 1 */}
                        <div className="text-center md:border-r border-white/10 px-4 flex flex-col items-center">
                            <h4 className="text-amber-500 uppercase tracking-[0.2em] text-sm mb-6">Contact Us</h4>
                            <p className="text-gray-400 mb-1 font-sans text-sm tracking-wide">T. {demo.contact.phone}</p>
                            <p className="text-gray-400 font-sans text-sm tracking-wide">M. {demo.contact.email}</p>
                        </div>
                        {/* Col 2 */}
                        <div className="text-center md:border-r border-white/10 px-4 flex flex-col items-center">
                            <h4 className="text-amber-500 uppercase tracking-[0.2em] text-sm mb-6">Address</h4>
                            <p className="text-gray-400 mb-1 font-sans text-sm tracking-wide max-w-[200px]">{demo.contact.address}</p>
                        </div>
                        {/* Col 3 */}
                        <div className="text-center px-4 flex flex-col items-center">
                            <h4 className="text-amber-500 uppercase tracking-[0.2em] text-sm mb-6">Opening Hours</h4>
                            <p className="text-gray-400 mb-1 font-sans text-sm tracking-wide">Everyday : From 12.30 To 23.00</p>
                            <p className="text-gray-400 font-sans text-sm tracking-wide">Kitchen Closes At 22.00</p>
                        </div>
                    </div>

                    {/* Divider with Logo */}
                    <div className="mb-12 relative flex items-center justify-center">
                        <div className="h-px bg-white/20 w-full absolute"></div>
                        <div className="bg-[#0d1b2a] px-12 relative z-10">
                            <span className="font-handwriting text-5xl text-amber-500/80" style={{ fontFamily: 'cursive' }}>{demo.name}</span>
                        </div>
                    </div>

                    {/* Bottom Bar */}
                    <div className="max-w-[1400px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-[10px] tracking-[0.2em] text-gray-400 uppercase font-sans">
                        <div className="flex gap-4 mb-6 md:mb-0">
                            <span className="hover:text-amber-500 cursor-pointer transition-colors">Pinterest</span> <span className="text-amber-500">◊</span>
                            <span className="hover:text-amber-500 cursor-pointer transition-colors">Facebook</span> <span className="text-amber-500">◊</span>
                            <span className="hover:text-amber-500 cursor-pointer transition-colors">Instagram</span>
                        </div>
                        <div className="flex items-center gap-8">
                            <span>© {new Date().getFullYear()} {demo.name}, All Rights Reserved</span>
                            <button
                                className="border border-white/20 px-3 py-3 hover:bg-white hover:text-[#0d1b2a] transition-all duration-300"
                                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                            >
                                TOP
                            </button>
                        </div>
                    </div>
                </footer>
            ) : (
                <footer className={`${demo.colors.footer || demo.colors.primary} ${demo.colors.textLight} ${demo.fonts?.heading || ''} py-20 mt-0 border-t border-white/10`}>
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
                        {/* Brand */}
                        <div className="text-center md:text-left col-span-1 md:col-span-1">
                            <Link to={`/demo/${id}`} className="text-3xl font-bold font-serif mb-6 block tracking-wider">
                                {demo.name}
                            </Link>
                            <p className="opacity-70 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
                                {demo.about ? demo.about.substring(0, 100) + '...' : demo.tagline}
                            </p>
                        </div>

                        {/* Contact */}
                        <div className="text-center md:text-left">
                            <h4 className="font-bold uppercase tracking-widest mb-8 text-sm opacity-90">Contact Us</h4>
                            <div className="space-y-4 opacity-80 flex flex-col items-center md:items-start text-sm">
                                <span className="flex items-center gap-3"><MapPin size={16} className="shrink-0" /> {demo.contact.address}</span>
                                <span className="flex items-center gap-3"><Phone size={16} className="shrink-0" /> {demo.contact.phone}</span>
                                <span className="flex items-center gap-3"><Mail size={16} className="shrink-0" /> {demo.contact.email}</span>
                            </div>
                        </div>

                        {/* Hours */}
                        <div className="text-center md:text-left">
                            <h4 className="font-bold uppercase tracking-widest mb-8 text-sm opacity-90">Opening Hours</h4>
                            <div className="space-y-2 opacity-80 text-sm">
                                <p>Mon - Fri: 11:00 AM - 10:00 PM</p>
                                <p>Sat - Sun: 10:00 AM - 11:00 PM</p>
                                <p className="text-xs pt-2 opacity-60">* Happy Hour: 5PM - 7PM</p>
                            </div>
                        </div>

                        {/* Links */}
                        <div className="text-center md:text-left">
                            <h4 className="font-bold uppercase tracking-widest mb-8 text-sm opacity-90">Quick Links</h4>
                            <div className="space-y-2 opacity-80 text-sm flex flex-col">
                                {navLinks.map(link => (
                                    <Link key={link.name} to={link.path} className="hover:underline hover:opacity-100 transition-opacity">
                                        {link.name}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs opacity-40">
                        <p>&copy; {new Date().getFullYear()} {demo.name}. All Rights Reserved.</p>
                        <div className="flex gap-4 mt-4 md:mt-0">
                            <span>Privacy Policy</span>
                            <span>Terms of Service</span>
                        </div>
                    </div>
                </footer>
            ))}
        </div>
    );
};

export default DemoLayout;
