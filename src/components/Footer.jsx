import React from "react";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { Link } from "react-router-dom";


export default function Footer() {
    return (
        <footer className="bg-primary text-white border-t border-white/10 py-12">
            <div className="container px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <img src="/logo.jpg" alt="The Wellness Shoppe" className="h-10 w-10 rounded-full object-cover border-2 border-white/20" />
                            <span className="text-xl font-bold tracking-tight text-white">The Wellness Shoppe</span>
                        </div>
                        <p className="text-sm text-blue-100 max-w-xs">
                            Empowering your journey to better health with science-backed supplements and vitamins.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="text-blue-200 hover:text-white"><Facebook className="h-5 w-5" /></a>
                            <a href="#" className="text-blue-200 hover:text-white"><Twitter className="h-5 w-5" /></a>
                            <a href="#" className="text-blue-200 hover:text-white"><Instagram className="h-5 w-5" /></a>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4 text-white">Shop</h3>
                        <ul className="space-y-2 text-sm text-blue-100">
                            <li><a href="#" className="hover:text-white">Vitamins & Minerals</a></li>
                            <li><a href="#" className="hover:text-white">Protein & Fitness</a></li>
                            <li><a href="#" className="hover:text-white">Digestion & Gut</a></li>
                            <li><a href="#" className="hover:text-white">Immunity Boosters</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4 text-white">Support</h3>
                        <ul className="space-y-2 text-sm text-blue-100">
                            <li><a href="#" className="hover:text-white">Help Center</a></li>
                            <li><a href="#" className="hover:text-white">Track Order</a></li>
                            <li><a href="#" className="hover:text-white">Return Policy</a></li>
                            <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4 text-white">Company</h3>
                        <ul className="space-y-2 text-sm text-blue-100">
                            <li><a href="#" className="hover:text-white">About Us</a></li>
                            <li><a href="#" className="hover:text-white">Our Science</a></li>
                            <li><a href="#" className="hover:text-white">Careers</a></li>
                            <li><a href="#" className="hover:text-white">Blog</a></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-blue-200">
                    <p>&copy; {new Date().getFullYear()} The Wellness Shoppe. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
