import React from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { Button } from "./ui/Button";

export default function Community() {
    const testimonials = [
        {
            id: 1,
            name: "Sarah Jenkins",
            role: "Verified Buyer",
            content: "\"The initial so many supplements over the years, but these are the only ones where I actually feel a difference. The energy boost I get from the Vitamin C complex is incredible.\"",
            rating: 5,
            image: "https://i.pravatar.cc/100?img=1"
        },
        {
            id: 2,
            name: "Michael Thompson",
            role: "Verified Buyer",
            content: "\"The shipping was super fast and the packaging is beautiful. But most importantly, the Magnesium Glycinate has completely fixed my sleep schedule. Highly recommend.\"",
            rating: 5,
            image: "https://i.pravatar.cc/100?img=3"
        }
    ];

    return (
        <section className="py-20 bg-white">
            <div className="container px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
                    <div className="space-y-6">
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-primary">
                            What our wellness community says
                        </h2>
                        <p className="text-gray-500 text-lg">
                            Join thousands of happy customers who have transformed their health routine with The Wellness Shoppe.
                        </p>
                        <div className="flex gap-4">
                            <Button variant="outline" size="icon" className="rounded-full h-12 w-12 border-2 hover:bg-gray-50">
                                <ArrowLeft className="h-5 w-5" />
                            </Button>
                            <Button variant="outline" size="icon" className="rounded-full h-12 w-12 border-2 hover:bg-gray-50">
                                <ArrowRight className="h-5 w-5" />
                            </Button>
                        </div>
                    </div>

                    <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {testimonials.map((t) => (
                            <div key={t.id} className="bg-gray-50 p-8 rounded-3xl relative hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100">
                                <Quote className="absolute top-8 right-8 h-8 w-8 text-secondary/20 fill-secondary/20" />
                                <div className="flex text-yellow-500 mb-6">
                                    {[...Array(t.rating)].map((_, i) => (
                                        <StarIcon key={i} className="h-4 w-4 fill-current" />
                                    ))}
                                </div>
                                <p className="text-gray-700 italic mb-8 leading-relaxed relative z-10">
                                    {t.content}
                                </p>
                                <div className="flex items-center gap-4 mt-auto">
                                    <img src={t.image} alt={t.name} className="h-12 w-12 rounded-full border-2 border-white shadow-sm" />
                                    <div>
                                        <h4 className="font-bold text-primary">{t.name}</h4>
                                        <p className="text-xs text-gray-500 uppercase tracking-wide">{t.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

function StarIcon(props) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
    );
}
