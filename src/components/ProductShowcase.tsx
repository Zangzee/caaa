import ProductCard from "./ProductCard";
import img1 from "../images/Untitledd-1 1.png";
import img2 from "../images/muzqaymoq.png";
import img3 from "../images/gul.png";

function ProductShowcase() {
    const products = [
        {
            image: img1,
            name: "Low Fat Peanut Oil",
            originalPrice: "$25.00",
            salePrice: "$20.00",
            rating: 4.5,
            reviewCount: 5
        },
        {
            image: img2,
            name: "Organic Coconut Oil",
            originalPrice: "$30.00",
            salePrice: "$24.00",
            rating: 4.8,
            reviewCount: 12
        },
        {
            image: img3,
            name: "Fresh Olive Oil",
            originalPrice: "$35.00",
            salePrice: "$28.00",
            rating: 4.2,
            reviewCount: 8
        },
        {
            image: img1,
            name: "Premium Sunflower Oil",
            originalPrice: "$22.00",
            salePrice: "$18.00",
            rating: 4.6,
            reviewCount: 10
        },
        {
            image: img2,
            name: "Cold Pressed Mustard Oil",
            originalPrice: "$28.00",
            salePrice: "$22.00",
            rating: 4.7,
            reviewCount: 7
        },
        {
            image: img3,
            name: "Extra Virgin Avocado Oil",
            originalPrice: "$40.00",
            salePrice: "$32.00",
            rating: 4.9,
            reviewCount: 15
        },
        {
            image: img1,
            name: "Pure Sesame Oil",
            originalPrice: "$27.00",
            salePrice: "$21.00",
            rating: 4.3,
            reviewCount: 6
        },
        {
            image: img2,
            name: "Refined Canola Oil",
            originalPrice: "$24.00",
            salePrice: "$19.00",
            rating: 4.1,
            reviewCount: 4
        },
        {
            image: img3,
            name: "Gourmet Walnut Oil",
            originalPrice: "$38.00",
            salePrice: "$30.00",
            rating: 4.4,
            reviewCount: 9
        }
    ];

    return (
        <div className="product-showcase">
            
            <div className="products-container">
                {products.map((product, index) => (
                    <ProductCard
                        key={index}
                        image={product.image}
                        name={product.name}
                        originalPrice={product.originalPrice}
                        salePrice={product.salePrice}
                        rating={product.rating}
                        reviewCount={product.reviewCount}
                    />
                ))}
            </div>
        </div>
    );
}

export default ProductShowcase;
