import React, { useState } from "react";
import { Search, ShoppingCart, User, Menu, ChevronDown, X } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "./ui/Button";

export default function Navbar() {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <nav className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
            <div className="container px-4 md:px-6">
                <div className="flex h-16 items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2" onClick={closeMenu}>
                        <img src="/logo.jpg" alt="The Wellness Shoppe" className="h-10 w-10 rounded-full object-cover" />
                        <span className="text-xl font-bold tracking-tight text-primary">The Wellness Shoppe</span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
                        <Link to="/shop" className="hover:text-primary transition-colors">Shop</Link>

                        {/* Categories Dropdown */}
                        <div
                            className="relative group"
                            onMouseEnter={() => setIsDropdownOpen(true)}
                            onMouseLeave={() => setIsDropdownOpen(false)}
                        >
                            <button className="flex items-center gap-1 hover:text-primary transition-colors outline-none">
                                Categories <ChevronDown className="h-4 w-4" />
                            </button>

                            {isDropdownOpen && (
                                <div className="absolute top-full left-0 w-48 bg-white shadow-lg rounded-xl border border-gray-100 py-2 mt-1 animate-in fade-in slide-in-from-top-2 duration-200">
                                    <Link to="/shop?category=Vitamins" className="block px-4 py-2 hover:bg-gray-50 hover:text-primary transition-colors">
                                        Vitamins
                                    </Link>
                                    <Link to="/shop?category=Protein" className="block px-4 py-2 hover:bg-gray-50 hover:text-primary transition-colors">
                                        Protein
                                    </Link>
                                </div>
                            )}
                        </div>

                        <Link to="/services" className="hover:text-primary transition-colors">Services</Link>
                        <Link to="/contact" className="hover:text-primary transition-colors">Contacts</Link>
                    </div>

                    {/* Search & Actions */}
                    <div className="flex items-center gap-4">
                        <div className="hidden lg:flex relative w-64">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                            <input
                                type="search"
                                placeholder="Search for vitamins, proteins..."
                                className="w-full rounded-full bg-gray-100 pl-9 pr-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20"
                            />
                        </div>

                        <div className="flex items-center gap-2">
                            <Button variant="ghost" size="icon" className="hidden sm:flex">
                                <User className="h-5 w-5" />
                                <span className="sr-only">Account</span>
                            </Button>
                            <Link to="/cart">
                                <Button variant="ghost" size="icon" className="relative">
                                    <ShoppingCart className="h-5 w-5" />
                                    <span className="absolute right-1 top-1 flex h-2 w-2 rounded-full bg-secondary"></span>
                                    <span className="sr-only">Cart</span>
                                </Button>
                            </Link>
                            <Button variant="ghost" size="icon" className="md:hidden" onClick={toggleMenu}>
                                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu Overlay */}
                {isMenuOpen && (
                    <div className="md:hidden border-t py-4 animate-in slide-in-from-top duration-300">
                        <div className="flex flex-col gap-4 text-sm font-medium text-gray-600">
                            <Link to="/shop" className="hover:text-primary transition-colors px-2 py-1" onClick={closeMenu}>Shop</Link>

                            {/* Mobile Categories */}
                            <div className="px-2 py-1">
                                <p className="text-xs uppercase tracking-wider text-gray-400 mb-2">Categories</p>
                                <div className="pl-4 space-y-3 border-l-2 border-gray-100">
                                    <Link to="/shop?category=Vitamins" className="block hover:text-primary transition-colors" onClick={closeMenu}>Vitamins</Link>
                                    <Link to="/shop?category=Protein" className="block hover:text-primary transition-colors" onClick={closeMenu}>Protein</Link>
                                </div>
                            </div>

                            <Link to="/services" className="hover:text-primary transition-colors px-2 py-1" onClick={closeMenu}>Services</Link>
                            <Link to="/contact" className="hover:text-primary transition-colors px-2 py-1" onClick={closeMenu}>Contacts</Link>

                            {/* Mobile Searchbar */}
                            <div className="px-2 pt-4 border-t">
                                <div className="relative w-full">
                                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                                    <input
                                        type="search"
                                        placeholder="Search..."
                                        className="w-full rounded-full bg-gray-100 pl-9 pr-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}
