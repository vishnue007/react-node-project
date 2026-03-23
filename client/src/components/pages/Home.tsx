import { useState } from "react";
import ProductCard from "../feature/ProductCard";
import Footer from "../layouts/Footer";
import Header from "../layouts/Header";
import type { ProductDetail } from "../../types/Product";
import { addToCart as addToCartAction } from "../../features/cart/cartSlice";
import { useAppDispatch } from "../../hooks";

const Home = () => {
    const dispatch = useAppDispatch();

    const handleAddToCart = (id: number, title: string, price: number) => {
        dispatch(addToCartAction({
            id,
            title,
            price,
            quantity: 1
        }));
    };

    const [productDetails, setProductDetails] = useState<ProductDetail[]>([
        {
        id: 1,
        title: "Smart Watch Pro",
        description: "Advanced smartwatch with health tracking features.",
        price: 199,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
        rating: 4.5,
        category: "electronics",
      },
      {
        id: 2,
        title: "Wireless Headphones",
        description: "Noise cancelling over-ear headphones.",
        price: 149,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
        rating: 4.2,
        category: "electronics",
      }
    ]);
    
    return(
        <div>
            <Header />
            <main className="max-w-7xl mx-auto px-4 py-10">
                <h1 className="text-3xl font-bold mb-6">Welcome to ShopX</h1>
                <p className="text-gray-700 mb-4">
                    Discover the best products at unbeatable prices.
                </p>
                <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
                    Shop Now
                </button>
                <section className="mt-10">
                    <h2 className="text-2xl font-bold mb-4">Featured Products</h2>
                    <div className="flex space-x-4 overflow-x-auto">
                        {productDetails.map((p) =>{
                            return <ProductCard key={p.id} id={p.id} title={p.title} description={p.description} price={p.price} image={p.image} rating={p.rating} addToCart={handleAddToCart} />
                        })}
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    )
}
export default Home;