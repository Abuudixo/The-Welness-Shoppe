import React from "react";
import { Button } from "./ui/Button";
import { MessageCircle, ArrowRight } from "lucide-react";

export default function WhatsAppContact() {
    return (
        <section className="py-20 md:py-32 bg-primary relative overflow-hidden">
            {/* Background decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl transform -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl transform translate-y-1/2"></div>
            </div>

            <div className="container relative z-10 px-4 md:px-6">
                <div className="max-w-3xl mx-auto text-center space-y-8">
                    <div className="flex justify-center">
                        <div className="h-16 w-16 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/20 text-white">
                            <MessageCircle className="h-8 w-8 fill-current" />
                        </div>
                    </div>

                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
                        Questions? Chat with us!
                    </h2>
                    <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                        Our wellness experts are available on WhatsApp to help you choose the right products for your health goals.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" className="rounded-full bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-6 text-lg shadow-xl shadow-green-500/20 transition-all hover:scale-105">
                            <MessageCircle className="mr-2 h-5 w-5 fill-current" />
                            Contact via WhatsApp
                        </Button>
                    </div>

                    <p className="text-sm text-gray-400">
                        Available Mon-Fri, 9am - 6pm EST
                    </p>
                </div>
            </div>
        </section>
    );
}
