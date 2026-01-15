import { restaurantData } from '../../data/restaurantData';
import { motion } from 'framer-motion';

const DemoBooking = () => {
    const demo = restaurantData[1];

    return (
        <div className="bg-slate-50 min-h-screen py-24 px-4">
            <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
                <div className="bg-red-600 p-8 text-center">
                    <h1 className="text-4xl font-serif font-bold text-white mb-2">Book A Table</h1>
                    <p className="text-white/80 uppercase tracking-widest">Reserve your spot today</p>
                </div>

                <div className="p-8 md:p-12">
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Name</label>
                                <input type="text" placeholder="John Doe" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600" />
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Phone</label>
                                <input type="tel" placeholder="+123 456 7890" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600" />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Date</label>
                                <input type="date" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600" />
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Time</label>
                                <input type="time" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-gray-700 font-bold mb-2">Guests</label>
                            <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600">
                                <option>2 People</option>
                                <option>3 People</option>
                                <option>4 People</option>
                                <option>5 People</option>
                                <option>6+ People</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-gray-700 font-bold mb-2">Special Requests</label>
                            <textarea rows="4" placeholder="Any dietary restrictions or special occasions?" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"></textarea>
                        </div>

                        <button type="button" className="w-full bg-yellow-400 text-black font-bold uppercase py-4 rounded-lg hover:bg-black hover:text-white transition-colors tracking-wider text-xl">
                            Confirm Reservation
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default DemoBooking;
