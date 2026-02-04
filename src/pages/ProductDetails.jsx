import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, Check, Minus, Plus, ShoppingCart, Truck, ShieldCheck, Leaf } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { products } from "../data/products";

const ProductDetails = () => {
    const { id } = useParams();
    const product = products.find((p) => p.id === parseInt(id));
    const [quantity, setQuantity] = useState(1);

    if (!product) {
        return (
            <div className="container py-24 text-center">
                <h2 className="text-2xl font-bold mb-4">Product not found</h2>
                <Link to="/shop">
                    <Button>Back to Shop</Button>
                </Link>
            </div>
        );
    }

    const handleQuantityChange = (type) => {
        if (type === "decrease" && quantity > 1) setQuantity(quantity - 1);
        if (type === "increase") setQuantity(quantity + 1);
    };

    return (
        <div className="bg-white">
            {/* Breadcrumb */}
            <div className="border-b bg-gray-50">
                <div className="container px-4 py-4 text-sm text-gray-500">
                    <Link to="/" className="hover:text-primary">Home</Link> /
                    <Link to="/shop" className="hover:text-primary mx-1">Shop</Link> /
                    <span className="text-gray-900 mx-1 font-medium">{product.name}</span>
                </div>
            </div>

            <div className="container px-4 md:px-6 py-12 md:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                    {/* Image Section */}
                    <div className="space-y-4">
                        <div className="aspect-square bg-gray-100 rounded-3xl overflow-hidden border border-gray-100 relative">
                            {product.tag && (
                                <Badge className={`absolute top-4 left-4 text-sm px-3 py-1 ${product.tag === 'Best Seller' ? 'bg-primary' : 'bg-secondary'}`}>
                                    {product.tag}
                                </Badge>
                            )}
                            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="grid grid-cols-4 gap-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="aspect-square bg-gray-50 rounded-xl overflow-hidden border hover:border-primary cursor-pointer transition-colors">
                                    <img src={product.image} alt={`View ${i}`} className="w-full h-full object-cover" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Details Section */}
                    <div className="flex flex-col">
                        <h1 className="text-3xl md:text-4xl font-bold text-primary mb-2">{product.name}</h1>

                        <div className="flex items-center gap-4 mb-6">
                            <div className="flex text-yellow-500">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={`h-5 w-5 ${i < Math.floor(product.rating) ? "fill-current" : "text-gray-300"}`} />
                                ))}
                            </div>
                            <span className="text-sm text-gray-500 underline decoration-gray-300 underline-offset-4">{product.reviews} Reviews</span>
                        </div>

                        <p className="text-3xl font-bold text-gray-900 mb-6">${product.price.toFixed(2)}</p>

                        <div className="prose prose-gray max-w-none text-gray-600 mb-8">
                            <p>{product.description}</p>
                        </div>

                        {/* Key Benefits */}
                        <div className="mb-8 p-6 bg-gray-50 rounded-2xl border border-gray-100">
                            <h3 className="font-semibold text-primary mb-4">Key Benefits</h3>
                            <ul className="space-y-3">
                                {product.details ? product.details.map((detail, idx) => (
                                    <li key={idx} className="flex items-center gap-3 text-sm text-gray-700">
                                        <div className="h-6 w-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0">
                                            <Check className="h-4 w-4" />
                                        </div>
                                        {detail}
                                    </li>
                                )) : (
                                    <li className="text-sm text-gray-500">Details coming soon...</li>
                                )}
                            </ul>
                        </div>

                        {/* Actions */}
                        <div className="mt-auto pt-6 border-t">
                            <div className="flex flex-col sm:flex-row gap-4">
                                <div className="flex items-center border border-gray-300 rounded-full h-14 w-full sm:w-40 px-4">
                                    <button onClick={() => handleQuantityChange("decrease")} className="p-2 hover:text-primary transition-colors disabled:opacity-50">
                                        <Minus className="h-4 w-4" />
                                    </button>
                                    <span className="flex-1 text-center font-semibold text-lg">{quantity}</span>
                                    <button onClick={() => handleQuantityChange("increase")} className="p-2 hover:text-primary transition-colors">
                                        <Plus className="h-4 w-4" />
                                    </button>
                                </div>
                                <Button size="lg" className="h-14 flex-1 rounded-full text-lg shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all">
                                    <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart - ${(product.price * quantity).toFixed(2)}
                                </Button>
                            </div>
                        </div>

                        {/* Trust Badges */}
                        <div className="grid grid-cols-3 gap-4 mt-8 text-center text-xs text-gray-500">
                            <div className="flex flex-col items-center gap-2">
                                <div className="h-10 w-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
                                    <ShieldCheck className="h-5 w-5" />
                                </div>
                                3rd Party Tested
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <div className="h-10 w-10 bg-green-50 text-green-600 rounded-full flex items-center justify-center">
                                    <Leaf className="h-5 w-5" />
                                </div>
                                100% Organic
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <div className="h-10 w-10 bg-orange-50 text-orange-600 rounded-full flex items-center justify-center">
                                    <Truck className="h-5 w-5" />
                                </div>
                                Fast Delivery
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
