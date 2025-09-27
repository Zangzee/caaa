import img1 from "../images/Untitledd-1 1.png"
import img2 from "../images/muzqaymoq.png"
import img3 from "../images/gul.png"

function Main3() {
  return (
    <div className='main3'>
        <div className="section-header">
            <h2 className="h2">Best Selling Product</h2>
            <ul>
                <li>Fruits</li>
                <li>Vegetable</li>
                <li>Meal</li>
                <li>Milk</li>
                <li>Cakes</li>
                <li>Drinks</li>
            </ul>
        </div>
        
        
        
        <div className="box2">
            <div className="product-grid">
            <div className="product-card">
                    <div className="product-image">
                        <div className="img">
                            <img src={img3} alt="" />
                        </div>
                    </div>
                    <div className="product-info">
                        <h3>fresh Vegetables</h3>
                        <div className="price">
                            <span className="original-price">$25.00</span>
                            <span className="sale-price">$15.00</span>
                            <span className="unit">(1kg)</span>
                        </div>
                        <button className="add-to-cart">Add to Cart</button>
                    </div>
                </div>
            
                <div className="product-card">
                    <div className="product-image">
                        <div className="img"></div>
                    </div>
                    <div className="product-info">
                        <h3>Bakery Bread Viennoiserie</h3>
                        <div className="price">
                            <span className="original-price">$40.00</span>
                            <span className="sale-price">$30.00</span>
                            <span className="unit">(1kg)</span>
                        </div>
                        <button className="add-to-cart">Add to Cart</button>
                    </div>
                </div>
                
                <div className="product-card">
                    <div className="product-image">
                        <div className="img">
                            <img src={img2} alt="Ice Cream" />
                        </div>
                    </div>
                    <div className="product-info">
                        <h3>Ice Cream Cones Sundae</h3>
                        <div className="price">
                            <span className="original-price">$20.00</span>
                            <span className="sale-price">$15.00</span>
                            <span className="unit">(1kg)</span>
                        </div>
                        <button className="add-to-cart">Add to Cart</button>
                    </div>
                </div>
                
                <div className="product-card">
                    <div className="product-image">
                        <div className="img">
                            <img src={img1} alt="Papaya Fruit" />
                        </div>
                    </div>
                    <div className="product-info">
                        <h3>Papaya Seed Fruit</h3>
                        <div className="price">
                            <span className="original-price">$45.00</span>
                            <span className="sale-price">$35.00</span>
                            <span className="unit">(1kg)</span>
                        </div>
                        <button className="add-to-cart">Add to Cart</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Main3
