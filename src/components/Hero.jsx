import React from "react";
import { Button } from "./ui/Button";
import { CheckCircle } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-b from-orange-50/50 to-white py-16 md:py-24">
            <div className="container px-4 md:px-6">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
                    <div className="space-y-8">

                        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:text-7xl">
                            Science-Backed <span className="text-primary relative">
                                Wellness
                                <svg className="absolute -bottom-2 left-0 w-full h-3 text-primary/30" viewBox="0 0 100 10" preserveAspectRatio="none">
                                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="none" />
                                </svg>
                            </span> for Everyday Life
                        </h1>

                        <p className="max-w-xl text-lg text-gray-600 leading-relaxed">
                            Premium supplements and vitamins formulated for your optimal health.
                            Ethically sourced, third-party tested, and loved by thousands.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Button size="lg" className="rounded-full px-8 h-14 text-base shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all">
                                Shop Now
                            </Button>
                        </div>
                    </div>

                    <div className="relative lg:ml-auto w-full max-w-lg lg:max-w-none">
                        <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl transition-transform hover:scale-[1.02] duration-500">
                            <img src="/hero-image.png" alt="Premium Wellness Supplements" className="w-full h-auto object-cover aspect-[4/5] md:aspect-square lg:aspect-[4/5]" />

                            <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm p-3 rounded-2xl shadow-lg flex items-center gap-3 animate-pulse-slow">
                                <div className="bg-green-100 p-2 rounded-full text-green-700">
                                    <CheckCircle size={20} />
                                </div>
                            </div>

                            <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg flex items-center gap-3">
                                <div className="bg-blue-100 p-2 rounded-full text-blue-700">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-gray-900">Lab Tested</p>
                                    <p className="text-[10px] text-gray-500">Certified Purity</p>
                                </div>
                            </div>
                        </div>

                        {/* Decorative Elements */}
                        <div className="absolute -top-20 -right-20 h-[500px] w-[500px] bg-secondary/10 rounded-full blur-3xl z-0 opacity-60 mix-blend-multiply" />
                        <div className="absolute -bottom-20 -left-20 h-[500px] w-[500px] bg-accent/10 rounded-full blur-3xl z-0 opacity-60 mix-blend-multiply" />
                    </div>
                </div>
            </div>
        </section>
    );
}
