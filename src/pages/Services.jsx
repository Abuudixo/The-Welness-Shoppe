import React from "react";
import { Button } from "../components/ui/Button";
import { Calendar, Utensils, ArrowRight, Salad, UserCheck, Check } from "lucide-react";

export default function Services() {
    return (
        <div className="bg-paper min-h-screen">
            {/* Header */}
            <section className="bg-primary text-white py-20 relative overflow-hidden">
                <div className="container px-4 relative z-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">Wellness Services</h1>
                    <p className="text-lg text-blue-100 max-w-2xl mx-auto">
                        Go beyond supplements. Achieve your health goals with personalized expert guidance and balanced nutrition plans.
                    </p>
                </div>
                {/* Background Decoration */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
            </section>

            <div className="container px-4 py-16 md:py-24 space-y-24">

                {/* Nutrition Consultation */}
                <section className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="order-2 md:order-1">
                        <div className="bg-white p-8 rounded-4xl shadow-xl border border-gray-100 relative">
                            <div className="absolute -top-6 -left-6 bg-secondary text-white p-4 rounded-2xl shadow-lg">
                                <UserCheck size={32} />
                            </div>
                            <h2 className="text-3xl font-bold text-primary mb-4 mt-4">Nutrition Consultation</h2>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                Work 1-on-1 with our certified nutritionists to develop a personalized plan tailored to your body, lifestyle, and goals. Whether you're looking to lose weight, build muscle, or manage a condition, we're here to guide you.
                            </p>
                            <ul className="space-y-3 mb-8">
                                {[
                                    "60-minute in-depth assessment",
                                    "Personalized supplement strategy",
                                    "Weekly check-ins and adjustments",
                                    "Direct chat access to your nutritionist"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-sm font-medium text-gray-700">
                                        <div className="h-6 w-6 rounded-full bg-cyan/30 text-secondary flex items-center justify-center flex-shrink-0">
                                            <Check size={14} />
                                        </div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <Button size="lg" className="w-full rounded-xl shadow-lg shadow-primary/10">
                                Book Consultation <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                    <div className="order-1 md:order-2 flex justify-center">
                        <div className="relative">
                            <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl transform scale-90"></div>
                            <Calendar size={300} className="text-primary/10 relative z-10" />
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                                <p className="text-xl font-bold text-secondary uppercase tracking-widest mb-2">Book Now</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Healthy Balanced Meals */}
                <section className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="flex justify-center">
                        <div className="relative">
                            <div className="absolute inset-0 bg-accent/20 rounded-full blur-3xl transform scale-110"></div>
                            <Utensils size={300} className="text-secondary/10 relative z-10" />
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                                <p className="text-xl font-bold text-secondary uppercase tracking-widest mb-2">Subscribe</p>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className="bg-white p-8 rounded-4xl shadow-xl border border-gray-100 relative">
                            <div className="absolute -top-6 -right-6 bg-accent text-secondary p-4 rounded-2xl shadow-lg">
                                <Salad size={32} />
                            </div>
                            <h2 className="text-3xl font-bold text-primary mb-4 mt-4">Health Balanced Meals</h2>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                Eat clean without the hassle. Chef-prepared, nutritionist-approved meals delivered straight to your door. We focus on macro-balanced, nutrient-dense ingredients to fuel your day.
                            </p>
                            <ul className="space-y-3 mb-8">
                                {[
                                    "Fresh, organic ingredients",
                                    "Macro-balanced for energy",
                                    "Gluten-free & Dairy-free options",
                                    "Rotating weekly menu"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-sm font-medium text-gray-700">
                                        <div className="h-6 w-6 rounded-full bg-cyan/30 text-secondary flex items-center justify-center flex-shrink-0">
                                            <Check size={14} />
                                        </div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <Button variant="outline" size="lg" className="w-full rounded-xl border-2">
                                View Weekly Menu
                            </Button>
                        </div>
                    </div>
                </section>

            </div >
        </div >
    );
}
