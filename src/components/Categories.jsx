import React from "react";
import { Pill, Brain, Heart, Zap, Leaf, Activity } from "lucide-react";

const categories = [
    { name: "Vitamins", icon: Pill, color: "bg-blue-100 text-blue-600" },
    { name: "Protein", icon: Zap, color: "bg-green-100 text-green-600" },
];

export default function Categories() {
    return (
        <section className="py-16 bg-white" id="categories">
            <div className="container px-4 md:px-6">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight text-primary">Shop by Category</h2>
                        <p className="text-gray-500 mt-2">Find exactly what your body needs.</p>
                    </div>
                    {/* Hiding 'View all' since we only have 2 */}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                    {categories.map((category) => (
                        <a
                            key={category.name}
                            href="#"
                            className="group flex flex-col items-center justify-center p-6 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 border border-transparent hover:border-gray-100"
                        >
                            <div className={`h-14 w-14 rounded-full flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${category.color}`}>
                                <category.icon className="h-7 w-7" />
                            </div>
                            <span className="text-sm font-semibold text-gray-900 group-hover:text-primary">{category.name}</span>
                        </a>
                    ))}
                </div>
                <div className="mt-8 text-center md:hidden">
                    <a href="#" className="text-sm font-medium text-primary hover:underline">View all categories &rarr;</a>
                </div>
            </div>
        </section>
    );
}
