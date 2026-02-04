import React from "react";
import Hero from "../components/Hero";
import ProductList from "../components/ProductList";
import LocationMap from "../components/LocationMap";
import Community from "../components/Community";

const Home = () => {
    return (
        <>
            <Hero />
            <div className="py-8 bg-gray-50">
                <div className="container px-4 md:px-6">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center text-sm font-medium text-gray-500 max-w-4xl mx-auto">
                        <div className="flex flex-col items-center gap-2">
                            <div className="h-12 w-12 bg-white rounded-full flex items-center justify-center shadow-sm text-primary">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                            </div>
                            Third-Party Tested
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <div className="h-12 w-12 bg-white rounded-full flex items-center justify-center shadow-sm text-primary">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                            </div>
                            Clean Ingredients
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <div className="h-12 w-12 bg-white rounded-full flex items-center justify-center shadow-sm text-primary">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                            </div>
                            Fast Delivery
                        </div>

                    </div>
                </div>
            </div>
            <ProductList />
            <Community />
            <LocationMap />
        </>
    );
};
export default Home;
