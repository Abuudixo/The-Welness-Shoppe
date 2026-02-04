import React from "react";
import { MapPin, Phone, Mail, Navigation } from "lucide-react";
import { Button } from "./ui/Button";

export default function LocationMap() {
    return (
        <section className="py-20 md:py-32 bg-white relative overflow-hidden">
            <div className="container relative z-10 px-4 md:px-6">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8">
                        <div className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
                            <span className="mr-2 h-1.5 w-1.5 rounded-full bg-blue-700"></span>
                            Visit Our Store
                        </div>

                        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-primary">
                            Healthy Living Starts in <span className="text-secondary">Wellness City</span>
                        </h2>

                        <p className="text-lg text-gray-600 max-w-xl">
                            Experience the full range of science-backed supplements in person. Our experts are on-site to provide free health consultations.
                        </p>

                        <div className="space-y-6 pt-4">
                            <div className="flex gap-4 items-start group">
                                <div className="bg-blue-50 p-3 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900">Headquarters</p>
                                    <p className="text-gray-600">123 Health Ave, Wellness City, CA 90210</p>
                                </div>
                            </div>

                            <div className="flex gap-4 items-start group">
                                <div className="bg-blue-50 p-3 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                    <Navigation size={24} />
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900">Get Directions</p>
                                    <p className="text-gray-600">Easily accessible via public transport</p>
                                </div>
                            </div>
                        </div>

                        <div className="pt-6">
                            <Button size="lg" className="rounded-2xl px-8 h-14 text-lg shadow-lg shadow-primary/10">
                                Open in Google Maps <Navigation className="ml-2 h-5 w-5" />
                            </Button>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-gray-50 aspect-video lg:aspect-square">
                            <img
                                src="/products/store-map.png"
                                alt="Store Location Map"
                                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                            />
                            {/* Overlay tag */}
                            <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm p-4 rounded-2xl shadow-lg border border-gray-100 flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-1000">
                                <div className="h-10 w-10 bg-primary rounded-xl flex items-center justify-center text-white">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-gray-900 text-nowrap">Wellness Shoppe HQ</p>
                                    <p className="text-[10px] text-gray-500">Open until 8:00 PM</p>
                                </div>
                            </div>
                        </div>

                        {/* Decorative background elements */}
                        <div className="absolute -top-12 -right-12 h-64 w-64 bg-secondary/10 rounded-full blur-3xl z-0 opacity-60" />
                        <div className="absolute -bottom-12 -left-12 h-64 w-64 bg-accent/10 rounded-full blur-3xl z-0 opacity-60" />
                    </div>
                </div>
            </div>
        </section>
    );
}
