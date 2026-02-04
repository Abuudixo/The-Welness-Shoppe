import React from "react";
import { Link } from "react-router-dom";
import { Trash2, ArrowRight, Minus, Plus } from "lucide-react";
import { Button } from "../components/ui/Button";

const Cart = () => {
    // Mock cart items
    const cartItems = [
        {
            id: 1,
            name: "Daily Vitamin C Complex",
            price: 24.00,
            quantity: 1,
            image: "/hero-image.png"
        },
        {
            id: 3,
            name: "Magnesium Glycinate",
            price: 28.00,
            quantity: 1,
            image: "/hero-image.png"
        }
    ];

    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const shipping = 0; // Free shipping
    const total = subtotal + shipping;

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="container px-4 md:px-6">
                <h1 className="text-3xl font-bold text-primary mb-8">Your Cart</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-4">
                        {cartItems.map((item) => (
                            <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4 items-center">
                                <div className="h-24 w-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </div>

                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <h3 className="font-semibold text-primary">{item.name}</h3>
                                        <button className="text-gray-400 hover:text-red-500 transition-colors">
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                    <p className="text-sm text-gray-500 mb-2">60 Capsules</p>

                                    <div className="flex justify-between items-center mt-2">
                                        <div className="flex items-center border border-gray-200 rounded-lg h-8">
                                            <button className="px-2 hover:bg-gray-50 h-full rounded-l-lg text-gray-500"><Minus className="h-3 w-3" /></button>
                                            <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                                            <button className="px-2 hover:bg-gray-50 h-full rounded-r-lg text-gray-500"><Plus className="h-3 w-3" /></button>
                                        </div>
                                        <span className="font-bold text-primary">${item.price.toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>
                        ))}

                        <Link to="/shop" className="inline-block text-sm text-primary hover:underline font-medium mt-4">
                            &larr; Continue Shopping
                        </Link>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
                            <h2 className="text-lg font-bold text-primary mb-4">Order Summary</h2>

                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between text-sm text-gray-600">
                                    <span>Subtotal</span>
                                    <span>${subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-sm text-gray-600">
                                    <span>Shipping</span>
                                    <span className="text-green-600 font-medium">Free</span>
                                </div>
                                <div className="border-t pt-3 flex justify-between font-bold text-lg text-primary">
                                    <span>Total</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <Button className="w-full rounded-xl py-6 text-base shadow-lg shadow-primary/20">
                                    Checkout <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                                <p className="text-xs text-center text-gray-400">
                                    Secure Checkout powered by Stripe
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
