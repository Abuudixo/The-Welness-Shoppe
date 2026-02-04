import React from "react";
import { Link } from "react-router-dom";
import { Button } from "./ui/Button";
import { Star, ShoppingCart, Heart } from "lucide-react";
import { products } from "../data/products";

export default function ProductList() {
    return (
        <section className="py-16 md:py-24 bg-gray-50">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-16">
                    <span className="text-secondary font-semibold tracking-wider text-sm uppercase">Customer Favorites</span>
                    <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight text-primary">Our Best Sellers</h2>
                    <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
                        Discover the products that our community loves the most. Scientifically formulated for maximum effectiveness.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product) => (
                        <div key={product.id} className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden border border-gray-100">
                            <Link to={`/product/${product.id}`} className="relative aspect-square overflow-hidden bg-gray-100 block">
                                {product.tag && (
                                    <span className={`absolute top-3 left-3 z-10 px-3 py-1 text-xs font-bold text-white rounded-full ${product.tag === 'Best Seller' ? 'bg-primary' : 'bg-secondary'}`}>
                                        {product.tag}
                                    </span>
                                )}
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </Link>

                            <Button variant="ghost" size="icon" className="absolute top-2 right-2 z-10 bg-white/50 backdrop-blur-sm hover:bg-white text-gray-600 rounded-full h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Heart className="h-4 w-4" />
                            </Button>

                            <div className="absolute inset-x-0 bottom-0 p-4 translate-y-20 group-hover:translate-y-[-5px] transition-transform duration-300 pointer-events-none z-20">
                                {/* Optional: Add Quick View/Add here if desired, kept clean for now */}
                            </div>

                            <div className="p-5 flex flex-col flex-grow relative z-10 bg-white">
                                <div className="flex items-center gap-1 mb-2">
                                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                    <span className="text-sm font-semibold text-primary">{product.rating}</span>
                                    <span className="text-xs text-gray-400">({product.reviews})</span>
                                </div>

                                <Link to={`/product/${product.id}`} className="font-bold text-primary mb-1 group-hover:text-secondary transition-colors block">
                                    {product.name}
                                </Link>
                                <p className="text-sm text-gray-500 line-clamp-2 mb-4 flex-grow">{product.description}</p>

                                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                                    <span className="text-lg font-bold text-primary">${product.price.toFixed(2)}</span>
                                    <Button size="icon" variant="secondary" className="rounded-full h-9 w-9 shadow-md shadow-secondary/20 hover:scale-110 transition-transform">
                                        <ShoppingCart className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <Link to="/shop">
                        <Button variant="outline" size="lg" className="rounded-full px-8 border-2">
                            View All Best Sellers
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
