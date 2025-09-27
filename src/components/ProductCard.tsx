interface ProductCardProps {
    image: string;
    name: string;
    originalPrice: string;
    salePrice: string;
    rating: number;
    reviewCount: number;
}

function ProductCard({ image, name, originalPrice, salePrice, rating, reviewCount }: ProductCardProps) {
    const renderStars = (rating: number) => {
        const stars = [];
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;
        
        for (let i = 0; i < fullStars; i++) {
            stars.push(
                <span key={i} className="star filled">★</span>
            );
        }
        
        if (hasHalfStar) {
            stars.push(
                <span key="half" className="star half">★</span>
            );
        }
        
        const emptyStars = 5 - Math.ceil(rating);
        for (let i = 0; i < emptyStars; i++) {
            stars.push(
                <span key={`empty-${i}`} className="star empty">★</span>
            );
        }
        
        return stars;
    };

    return (
        <div className="horizontal-product-card">
            <div className="product-image-section">
                <div className="product-image">
                    <img src={image} alt={name} />
                </div>
            </div>
            
            <div className="product-details-section">
                <h3 className="product-name">{name}</h3>
                
                <div className="pricing">
                    <span className="original-price">{originalPrice}</span>
                    <span className="sale-price">{salePrice}</span>
                </div>
                
                <button className="buy-now-btn">Buy Now</button>
                
                <div className="rating-section">
                    <div className="stars">
                        {renderStars(rating)}
                    </div>
                    <span className="review-count">({reviewCount})</span>
                </div>
            </div>
        </div>
    );
}

export default ProductCard;
