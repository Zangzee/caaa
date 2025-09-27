import img from "../images/Rectangle 64.png"
import vector from "../images/Vector (1).png"
export default function Main6() {
  return (
    <div>
        <div className="Main6">
            <img src={img} alt="" />
            <div className="box">
                <h1>
                                Fresh Product Directly
                To Your Door With Free
                Delivery
                </h1>
                <p>There are many variations of passage Lorem Ipsum available, but te majority hav suffered alteration in some form, by injected humour</p>
                <div className="bt">
                <button>
                    <img src={vector} alt="" />
                    Free Delivery For All Order</button>
                <button>
                    <img src={vector} alt="" />
                    Only Fresh Food</button>
                </div>
                <button>Find Now</button>
            </div>
        </div>
    </div>
    
)
}

