export default function Carousel() {
    const slides = [
      { id: 1, title: "All You Need For", subtitle: "Perfect Breakfast", desc: "Start your day with the finest ingredients...", img: "https://via.placeholder.com/300" },
      { id: 2, title: "Delight in Every", subtitle: "Sweet Bite", desc: "Indulge in our delectable sweets and treats...", img: "https://via.placeholder.com/300" }
    ];
  
    return (
      <div>
        <h2>Carousel Management</h2>
        <button className="btn btn-primary mb-3">+ Create Slide</button>
        <div className="row">
          {slides.map(slide => (
            <div key={slide.id} className="col-md-6 mb-3">
              <div className="card">
                <img src={slide.img} className="card-img-top" alt={slide.title} />
                <div className="card-body">
                  <h5>{slide.title}</h5>
                  <p><b>{slide.subtitle}</b></p>
                  <p>{slide.desc}</p>
                  <button className="btn btn-info me-2">Edit</button>
                  <button className="btn btn-danger">Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  