function MobileApp() {
    return (
        <div className="mobile-app-section">
            <div className="container">
                <div className="content-section">
                    <div className="text-content">
                        <h2>Make your online shop sob ready with our mobile app</h2>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</p>
                        
                        <div className="download-buttons">
                            <button className="download-btn google-play">
                                <div className="btn-content">
                                    <div className="store-icon">📱</div>
                                    <div className="btn-text">
                                        <span className="small-text">GET IT ON</span>
                                        <span className="large-text">Google Play</span>
                                    </div>
                                </div>
                            </button>
                            
                            <button className="download-btn app-store">
                                <div className="btn-content">
                                    <div className="store-icon">🍎</div>
                                    <div className="btn-text">
                                        <span className="small-text">Download on the</span>
                                        <span className="large-text">App Store</span>
                                    </div>
                                </div>
                            </button>
                        </div>
                    </div>
                    
                    <div className="mobile-screens">
                        <div className="phone-screen left-screen">
                            <div className="screen-content">
                                <div className="search-header">
                                    <div className="back-arrow">←</div>
                                    <div className="search-bar">
                                        <input type="text" placeholder="Spicy chicken" />
                                    </div>
                                </div>
                                <div className="search-results">
                                    <p>Found 6 results</p>
                                    <div className="food-items">
                                        <div className="food-item">
                                            <div className="food-image"></div>
                                            <div className="food-info">
                                                <span className="food-name">Veggie tomato mix</span>
                                                <span className="food-price">₦1,900</span>
                                            </div>
                                        </div>
                                        <div className="food-item">
                                            <div className="food-image"></div>
                                            <div className="food-info">
                                                <span className="food-name">Fried chicken m.</span>
                                                <span className="food-price">₦2,100</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="phone-screen center-screen">
                            <div className="screen-content">
                                <div className="app-header">
                                    <div className="chef-icon">👨‍🍳</div>
                                    <h3>Food for Everyone</h3>
                                </div>
                                <div className="main-content">
                                    <div className="characters">
                                        <div className="character character-1">👨‍💼</div>
                                        <div className="character character-2">👨‍🎓</div>
                                    </div>
                                    <div className="rainbow-bg"></div>
                                </div>
                                <button className="get-started-btn">Get started</button>
                            </div>
                        </div>
                        
                        <div className="phone-screen right-screen">
                            <div className="screen-content">
                                <div className="profile-header">
                                    <div className="back-arrow">←</div>
                                    <h3>My profile</h3>
                                </div>
                                <div className="profile-content">
                                    <div className="personal-details">
                                        <h4>Personal details</h4>
                                        <button className="change-btn">change</button>
                                    </div>
                                    <div className="user-info">
                                        <p><strong>Marvis Ighedosa</strong></p>
                                        <p>marvis.ighedosa@gmail.com</p>
                                        <p>+234 9011039271</p>
                                        <p>No 15 uti street off ovie palace road effurun delta state</p>
                                    </div>
                                    <div className="profile-options">
                                        <div className="option">
                                            <span>Orders</span>
                                            <span>→</span>
                                        </div>
                                        <div className="option">
                                            <span>Pending reviews</span>
                                            <span>→</span>
                                        </div>
                                        <div className="option">
                                            <span>Faq</span>
                                            <span>→</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MobileApp;
