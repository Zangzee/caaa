import img1 from "../images/Untitledd-1 1.png"
import img2 from "../images/muzqaymoq.png"
import img3 from "../images/gul.png"

function Main3() {
  return (
    <div className='main3'>
        <div className="section-header">
            <h2>Featured Products</h2>
            <p>Discover our most popular items</p>
        </div>
        
        
        
        <div className="box2">
            <div className="product-grid">
                <div className="product-card">
                    <div className="product-image">
                    <div className="img">
                        <img src={img3}  alt="" />
                    </div>
                    </div>
                        <div className="banner-text">
                            <h1 className="h1">Fresh Vegetable</h1>
                            <p className="p">Farm-fresh vegetables delivered daily</p>
                        <button className="banner-btn">Order Now</button>
                        </div>
                    
                   

                </div>
            
                <div className="product-card">
                    <div className="product-image">
                        <div className="img"></div>
                        <div className="product-badge">Best Seller</div>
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
                        <div className="product-badge sale">Sale</div>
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
                        <div className="product-badge new">New</div>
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
