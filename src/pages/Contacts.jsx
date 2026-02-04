import React from "react";
import { Button } from "../components/ui/Button";
import { Mail, Phone, MapPin, Clock, Send, MessageSquare } from "lucide-react";

export default function Contacts() {
    return (
        <div className="bg-paper min-h-screen">
            {/* Header Hero */}
            <section className="bg-primary text-white py-20 relative overflow-hidden text-center">
                <div className="container px-4 relative z-10">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
                    <p className="text-lg text-blue-100 max-w-2xl mx-auto">
                        Have questions about our products or services? We're here to help you achieve your wellness goals.
                    </p>
                </div>
                {/* Decorative background blobs */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
            </section>

            <div className="container px-4 py-16">
                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Contact Info Cards */}
                    <div className="lg:col-span-1 space-y-8">
                        <div>
                            <h2 className="text-2xl font-bold text-primary mb-6">Get in Touch</h2>
                            <div className="space-y-6">
                                <div className="flex gap-4 items-start">
                                    <div className="bg-blue-50 p-3 rounded-2xl text-primary">
                                        <Phone size={24} />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900">Phone</p>
                                        <p className="text-gray-600">+1 (555) 123-4567</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 items-start">
                                    <div className="bg-blue-50 p-3 rounded-2xl text-primary">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900">Email</p>
                                        <p className="text-gray-600">support@wellnessshoppe.com</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 items-start">
                                    <div className="bg-blue-50 p-3 rounded-2xl text-primary">
                                        <MessageSquare size={24} />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900">WhatsApp</p>
                                        <p className="text-gray-600">Connect with us on WhatsApp</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold text-primary mb-6">Store Location</h2>
                            <div className="space-y-6">
                                <div className="flex gap-4 items-start">
                                    <div className="bg-blue-50 p-3 rounded-2xl text-primary">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900">Address</p>
                                        <p className="text-gray-600">123 Health Ave, Wellness City</p>
                                        <p className="text-gray-600">CA 90210, United States</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 items-start">
                                    <div className="bg-blue-50 p-3 rounded-2xl text-primary">
                                        <Clock size={24} />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900">Working Hours</p>
                                        <p className="text-gray-600">Mon - Fri: 9:00 AM - 8:00 PM</p>
                                        <p className="text-gray-600">Sat - Sun: 10:00 AM - 6:00 PM</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* WhatsApp Contact Section */}
                    <div className="lg:col-span-2">
                        <div className="bg-white p-8 md:p-12 rounded-4xl shadow-xl border border-gray-100 h-full flex flex-col items-center justify-center text-center space-y-8 animate-in fade-in zoom-in duration-500">
                            <div className="h-24 w-24 bg-green-500 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/20 text-white transform hover:scale-110 transition-transform duration-300">
                                <MessageSquare className="h-12 w-12 fill-current" />
                            </div>

                            <div className="space-y-4">
                                <h2 className="text-3xl md:text-4xl font-bold text-primary">Chat with our Experts</h2>
                                <p className="text-lg text-gray-600 max-w-md mx-auto">
                                    Get personalized medical-grade advice directly on WhatsApp. Our wellness experts are ready to assist you.
                                </p>
                            </div>

                            <div className="w-full max-w-md p-6 bg-green-50 rounded-3xl border border-green-100 flex items-center justify-between">
                                <div className="flex items-center gap-4 text-left">
                                    <div className="relative">
                                        <div className="h-3 w-3 bg-green-500 rounded-full absolute -right-0.5 -top-0.5 border-2 border-green-50 animate-ping"></div>
                                        <div className="h-3 w-3 bg-green-500 rounded-full absolute -right-0.5 -top-0.5 border-2 border-green-50"></div>
                                        <div className="h-12 w-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
                                            <MessageSquare size={24} />
                                        </div>
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-900">WhatsApp Support</p>
                                        <p className="text-sm text-green-700 font-medium">Online Now</p>
                                    </div>
                                </div>
                                <Button size="lg" className="rounded-2xl bg-green-500 hover:bg-green-600 text-white px-6 shadow-lg shadow-green-500/20">
                                    Chat Now
                                </Button>
                            </div>

                            <p className="text-sm text-gray-400">
                                Typical response time: Under 5 minutes
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
