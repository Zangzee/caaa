import { Link } from "react-router-dom";

function Header() {
    

    return (
        <div>
            <div className="header">
                <div className="logo">
                    <div className="img"></div>
                </div>
                <div className="box">
                    <ul>
                        <li><Link to="/" className="link"><h1>Home</h1></Link></li>
                        <li><Link to="/category" className="link"><h1>Category</h1></Link></li>
                        <li><Link to="/shop" className="link"><h1>Shop</h1></Link></li>
                        <li><Link to="/blog" className="link"><h1>Blog</h1></Link></li>
                        <li><Link to="/page" className="link"><h1>Page</h1></Link></li>
                    </ul>
                </div>
                <div className="box2">
                    <input type="search" placeholder="    Search..." />
                    <button id="btn1">🔎</button>
                    <button id="btn2">👤</button>
                    <button id="btn3">🛒</button>
                </div>
            </div>
        </div>
    );
}

export default Header;
