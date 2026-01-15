const Footer = () => {
    return (
        <footer className="bg-brand-deep text-white py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="text-2xl font-bold mb-4">Agency.</h3>
                        <p className="text-brand-pale/60 max-w-sm text-lg leading-relaxed">
                            Crafting premium digital experiences for the world's finest restaurants. We build taste into technology.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-6 text-brand-pale tracking-wide uppercase text-sm">Quick Links</h4>
                        <ul className="space-y-4 text-brand-pale/60">
                            <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
                            <li><a href="/about" className="hover:text-white transition-colors">About Us</a></li>
                            <li><a href="/restaurant" className="hover:text-white transition-colors">Restaurant Demos</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-6 text-brand-pale tracking-wide uppercase text-sm">Contact</h4>
                        <p className="text-brand-pale/60 mb-2">hello@agency.com</p>
                        <p className="text-brand-pale/60">+1 (555) 123-4567</p>
                    </div>
                </div>
                <div className="border-t border-brand-medium/30 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-brand-pale/40 text-sm">
                    <p>© 2024 Agency. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <span>Privacy Policy</span>
                        <span>Terms of Service</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
