import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-brand-pale/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <Link to="/" className="text-2xl font-bold text-brand-deep tracking-tight">
                        Agency<span className="text-brand-medium">.</span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <NavLink to="/">Home</NavLink>
                        <NavLink to="/about">About Us</NavLink>
                        <NavLink to="/restaurant">Demo Restaurant</NavLink>
                        <NavLink to="/work-with-us" primary>Work with us</NavLink>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-brand-deep hover:text-brand-medium focus:outline-none"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-b border-brand-pale/20 overflow-hidden"
                    >
                        <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col items-center">
                            <MobileNavLink to="/" onClick={() => setIsOpen(false)}>Home</MobileNavLink>
                            <MobileNavLink to="/about" onClick={() => setIsOpen(false)}>About Us</MobileNavLink>
                            <MobileNavLink to="/restaurant" onClick={() => setIsOpen(false)}>Demo Restaurant</MobileNavLink>
                            <MobileNavLink to="/work-with-us" primary onClick={() => setIsOpen(false)}>Work with us</MobileNavLink>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

const NavLink = ({ to, children, primary }) => {
    if (primary) {
        return (
            <Link to={to} className="px-6 py-2.5 rounded-full bg-brand-medium text-white hover:bg-brand-deep transition-all duration-300 font-medium shadow-lg shadow-brand-medium/30 hover:shadow-brand-deep/30 transform hover:-translate-y-0.5">
                {children}
            </Link>
        );
    }
    return (
        <Link to={to} className="text-brand-deep/70 hover:text-brand-medium font-medium transition-colors duration-200">
            {children}
        </Link>
    );
};

const MobileNavLink = ({ to, children, onClick, primary }) => {
    const baseClasses = "block px-3 py-2 text-base font-medium transition-colors duration-200 w-full text-center";
    const activeClasses = primary
        ? "bg-brand-medium text-white rounded-full mt-4"
        : "text-brand-deep/70 hover:text-brand-medium hover:bg-brand-pale/10 rounded-md";

    return (
        <Link
            to={to}
            onClick={onClick}
            className={`${baseClasses} ${activeClasses}`}
        >
            {children}
        </Link>
    );
};

export default Navbar;
