import { restaurantData } from '../../data/restaurantData';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import Hero2 from './assets/homepage/Hero (2).png';

const DemoBooking = () => {
    const demo = restaurantData[3];

    return (
        <div className="min-h-screen bg-stone-50">
            {/* Page Header */}
            <div className="relative h-[40vh] min-h-[300px] flex items-center justify-center bg-stone-900 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-60"
                    style={{ backgroundImage: `url('${Hero2}')` }}
                ></div>
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="relative z-10 text-center text-white">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-bold font-serif mb-4"
                    >
                        Book a Table
                    </motion.h1>
                    <p className="text-lg uppercase tracking-widest opacity-90">Reserve your spot at {demo.name}</p>
                </div>
            </div>

            {/* Reservation Form Section */}
            <section className="bg-[#0B1315] py-24 px-4 text-white">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl md:text-7xl font-serif mb-6 font-cormorant">Book a Table</h2>
                        <p className="text-gray-400 text-sm font-bold uppercase tracking-widest">
                            Call us +1 777 000 111 or complete the form below
                        </p>
                    </div>

                    <form className="max-w-5xl mx-auto space-y-8">
                        {/* Row 1 */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="relative">
                                <label className="absolute -top-2 left-4 px-1 bg-[#121E21] text-xs font-bold text-gray-400 hidden">Name</label>
                                {/* Design shows placeholder style labels inside or top? Image shows placeholders "Name", "Email", "Phone" inside input (left aligned) and icon/indicator? No, just text. */}
                                <input
                                    type="text"
                                    placeholder="Name"
                                    className="w-full bg-[#121E21] text-white px-6 py-4 outline-none focus:ring-1 focus:ring-[#D48D55] placeholder-gray-400 font-light"
                                />
                            </div>
                            <div>
                                <input
                                    type="email"
                                    placeholder="Email"
                                    className="w-full bg-[#121E21] text-white px-6 py-4 outline-none focus:ring-1 focus:ring-[#D48D55] placeholder-gray-400 font-light"
                                />
                            </div>
                            <div>
                                <input
                                    type="tel"
                                    placeholder="Phone"
                                    className="w-full bg-[#121E21] text-white px-6 py-4 outline-none focus:ring-1 focus:ring-[#D48D55] placeholder-gray-400 font-light"
                                />
                            </div>
                        </div>

                        {/* Row 2 */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="relative">
                                <select className="w-full bg-[#121E21] text-gray-400 px-6 py-4 outline-none focus:ring-1 focus:ring-[#D48D55] appearance-none cursor-pointer">
                                    <option>Person</option>
                                    <option>2 People</option>
                                    <option>3 People</option>
                                    <option>4 People</option>
                                    <option>5+ People</option>
                                </select>
                                <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500 text-xs">
                                    ▼
                                </div>
                            </div>
                            <div>
                                <input
                                    type="text"
                                    placeholder="Date"
                                    onFocus={(e) => e.target.type = 'date'}
                                    onBlur={(e) => e.target.type = 'text'}
                                    className="w-full bg-[#121E21] text-white px-6 py-4 outline-none focus:ring-1 focus:ring-[#D48D55] placeholder-gray-400 font-light"
                                />
                            </div>
                            <div className="relative">
                                <select className="w-full bg-[#121E21] text-gray-400 px-6 py-4 outline-none focus:ring-1 focus:ring-[#D48D55] appearance-none cursor-pointer">
                                    <option>Time</option>
                                    <option>10:00 AM</option>
                                    <option>11:00 AM</option>
                                    <option>12:00 PM</option>
                                    <option>01:00 PM</option>
                                    <option>06:00 PM</option>
                                    <option>07:00 PM</option>
                                    <option>08:00 PM</option>
                                </select>
                                <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500 text-xs">
                                    ▼
                                </div>
                            </div>
                        </div>

                        {/* Row 3 - Message */}
                        <div>
                            <textarea
                                rows="6"
                                placeholder="Message"
                                className="w-full bg-[#121E21] text-white px-6 py-4 outline-none focus:ring-1 focus:ring-[#D48D55] placeholder-gray-400 font-light resize-none"
                            ></textarea>
                        </div>

                        <div className="text-center pt-8">
                            <button type="submit" className="px-12 py-4 bg-[#D48D55] text-white font-bold uppercase tracking-widest hover:bg-[#c07840] transition-colors rounded-sm text-sm">
                                Reserve a Table
                            </button>
                        </div>
                    </form>
                </div>
            </section>

            {/* Contact Us Section */}
            <section className="bg-[#0B1315] pt-0 pb-24 px-4 text-white">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <div className="flex flex-col items-center justify-center mb-4">
                            <span className="w-8 h-[2px] bg-[#D48D55] mb-4"></span>
                            <span className="text-[#D48D55] uppercase tracking-[0.2em] font-bold text-xs">Have a Questions?</span>
                        </div>
                        <h2 className="text-5xl md:text-5xl font-serif mb-6 font-cormorant">Contact Us</h2>
                        <p className="text-gray-400 font-light text-base max-w-xl mx-auto">
                            Quaerat debitis, vel, sapiente dicta sequi labore porro pariatur harum expedita.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                        {/* Email */}
                        <div className="flex flex-col items-center group">
                            <div className="mb-6 text-gray-400 group-hover:text-[#D48D55] transition-colors">
                                <Mail size={48} strokeWidth={1} />
                            </div>
                            <h3 className="text-3xl font-serif font-cormorant mb-4">Email</h3>
                            <div className="flex flex-col gap-1 text-gray-400 font-light">
                                <a href="mailto:info@tastyc.com" className="hover:text-white transition-colors">info@tastyc.com</a>
                                <a href="mailto:reservation@tastyc.com" className="hover:text-white transition-colors">reservation@tastyc.com</a>
                            </div>
                        </div>

                        {/* Phone */}
                        <div className="flex flex-col items-center group">
                            <div className="mb-6 text-gray-400 group-hover:text-[#D48D55] transition-colors">
                                <Phone size={48} strokeWidth={1} />
                            </div>
                            <h3 className="text-3xl font-serif font-cormorant mb-4">Phone</h3>
                            <div className="flex flex-col gap-1 text-gray-400 font-light">
                                <a href="tel:+760947544371" className="hover:text-white transition-colors">+76 (094) 754 43 71</a>
                                <a href="tel:+760937534372" className="hover:text-white transition-colors">+76 (093) 753 43 72</a>
                            </div>
                        </div>

                        {/* Location */}
                        <div className="flex flex-col items-center group">
                            <div className="mb-6 text-gray-400 group-hover:text-[#D48D55] transition-colors">
                                <MapPin size={48} strokeWidth={1} />
                            </div>
                            <h3 className="text-3xl font-serif font-cormorant mb-4">Location</h3>
                            <div className="flex flex-col gap-1 text-gray-400 font-light">
                                <p>Canada, Toronto,</p>
                                <p>North Avenue 31B</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default DemoBooking;
