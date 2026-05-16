import { FaExclamationTriangle } from "react-icons/fa";
import ProductCard from "./ProductCard";
const Products = () => {
    const isLoading = false;
    const errorMessage = "";
    const products = [
        {
            productId: 1,
            productName: "Wireless Headphones",
            image: "https://via.placeholder.com/300",
            description: "High quality wireless headphones with noise cancellation.",
            quantity: 10,
            price: 5000,
            discount: 10,
            specialPrice: 4500
        },
        {
            productId: 2,
            productName: "Smart Watch",
            image: "https://via.placeholder.com/300",
            description: "Stylish smart watch with health tracking features.",
            quantity: 15,
            price: 8000,
            discount: 20,
            specialPrice: 6400
        }
        ];
    return (
        <div className="lg:px-14 sm:px-8 px-4 py-14 2x1:w-[90%] 2xl:mx-auto ">
            {isLoading ? (
                <p>It is loading.. </p>
            ) : errorMessage ? (
                <div className="flex justify-center items-center h-50">
                    <FaExclamationTriangle className="text-slate-800 text-3xl mr-2"/>
                    <span className="text-slate-800 text-lg font-medium">
                        {errorMessage}
                    </span>
                </div>
            ) : 
                 <div className="min-h-175">
                    <div className="pb-6 pt-14 grid 2xl:grid-cols-4 lg-grid-cols-3 sm:grid-cols-2 gap-y-6 gap-x-6">
                        {products && 
                        products.map((item,i) => <ProductCard key={i} {...item} />
                        )}
                    </div>
                 </div> 
            }
        </div>
    )
}

export default Products;