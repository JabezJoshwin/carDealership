import React from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Home.css";

const Home = () => {
  const featuredCars = [
    {
      name: "Lamborghini Huracán",
      image:
        "https://images.pexels.com/photos/27982155/pexels-photo-27982155.jpeg",
      price: "₹3.2 Cr",
      desc: "A masterpiece of design and performance with a V10 engine.",
    },
    {
      name: "Porsche 911 Turbo S",
      image:
        "https://assets.bwbx.io/images/users/iqjWHBFdfxIU/ijsxlvQB.bu8/v0/-1x-1.webp",
      price: "₹3.1 Cr",
      desc: "Iconic design meets unmatched engineering precision.",
    },
    {
      name: "Mercedes-AMG GT R",
      image:
        "https://media.autoexpress.co.uk/image/private/s--X-WVjvBW--/f_auto,t_content-image-full-desktop@1/v1562243774/autoexpress/2016/12/16c1050_001.jpg",
      price: "₹2.6 Cr",
      desc: "Track-ready power with luxury comfort for every drive.",
    },
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero d-flex flex-column justify-content-center align-items-center text-center text-light">
        <div className="hero-content">
          <h1 className="display-4 fw-bold mb-3 animate__animated animate__fadeInDown">
            Welcome to <span className="text-warning">Luxury Car Dealership</span>
          </h1>
          <p className="lead mb-4 animate__animated animate__fadeInUp">
            Experience the thrill of driving world-class cars. Book, buy, or
            explore our premium collection today.
          </p>
          <Link
            to="/dashboard"
            className="btn btn-lg btn-warning fw-semibold px-4 py-2 shadow"
          >
            Browse Cars
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-5 bg-light text-center">
        <div className="container">
          <h2 className="fw-bold mb-4 text-primary">Why Choose Us?</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="p-4 bg-white shadow-sm rounded h-100">
                <i className="bi bi-award text-warning fs-1 mb-3"></i>
                <h5 className="fw-semibold mb-2">Trusted Excellence</h5>
                <p className="text-muted">
                  Over a decade of delivering the most luxurious cars with
                  unmatched quality and service.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-4 bg-white shadow-sm rounded h-100">
                <i className="bi bi-car-front-fill text-warning fs-1 mb-3"></i>
                <h5 className="fw-semibold mb-2">Wide Collection</h5>
                <p className="text-muted">
                  Choose from a wide range of exotic brands — from Lamborghini
                  to Rolls Royce, all in one place.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-4 bg-white shadow-sm rounded h-100">
                <i className="bi bi-shield-check text-warning fs-1 mb-3"></i>
                <h5 className="fw-semibold mb-2">Secure Booking</h5>
                <p className="text-muted">
                  Your data and payments are encrypted and secure for a seamless
                  experience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="py-5 text-center">
        <div className="container">
          <h2 className="fw-bold text-primary mb-4">Featured Cars</h2>
          <div className="row g-4">
            {featuredCars.map((car, idx) => (
              <div className="col-md-4" key={idx}>
                <div className="card shadow-sm border-0 h-100">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="card-img-top"
                    style={{ height: "230px", objectFit: "cover" }}
                  />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title fw-bold">{car.name}</h5>
                    <p className="card-text text-muted">{car.desc}</p>
                    <p className="fw-semibold text-success fs-5">{car.price}</p>
                    <Link
                      to="/dashboard"
                      className="btn btn-primary mt-auto rounded-pill"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-5 bg-light text-center">
        <div className="container">
          <h2 className="fw-bold text-primary mb-4">What Our Clients Say</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="testimonial p-4 bg-white rounded shadow-sm h-100">
                <p className="fst-italic">
                  “Booking my Porsche was effortless! Amazing customer service
                  and prompt support.”
                </p>
                <h6 className="fw-bold mt-3 text-warning">– Rahul Sharma</h6>
              </div>
            </div>
            <div className="col-md-4">
              <div className="testimonial p-4 bg-white rounded shadow-sm h-100">
                <p className="fst-italic">
                  “The best car dealership I’ve ever worked with. Transparent,
                  trustworthy, and classy!”
                </p>
                <h6 className="fw-bold mt-3 text-warning">– Ananya Mehta</h6>
              </div>
            </div>
            <div className="col-md-4">
              <div className="testimonial p-4 bg-white rounded shadow-sm h-100">
                <p className="fst-italic">
                  “Booked my first Lamborghini here — the experience was
                  unforgettable. Highly recommended!”
                </p>
                <h6 className="fw-bold mt-3 text-warning">– Vikram Rao</h6>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact / CTA */}
      <section className="cta-section py-5 text-center text-light">
        <div className="container">
          <h2 className="fw-bold mb-3">Ready to Drive Your Dream?</h2>
          <p className="lead mb-4">
            Start your luxury journey with us today. Book, test-drive, and own
            the car that defines you.
          </p>
          <Link
            to="/dashboard"
            className="btn btn-lg btn-warning px-5 py-3 fw-semibold shadow"
          >
            Explore Cars
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
