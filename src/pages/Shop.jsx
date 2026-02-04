import React from "react";
import ProductList from "../components/ProductList";

const Shop = () => {
    return (
        <div className="py-12 bg-gray-50">
            <div className="container px-4 md:px-6">
                <h1 className="text-4xl font-bold mb-8 text-primary">Shop All Supplements</h1>
                {/* Reusing ProductList for now, normally would have filters and pagination */}
                <ProductList />
            </div>
        </div>
    );
};

export default Shop;
