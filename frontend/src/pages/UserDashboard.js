import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { getCars, createBooking } from "../services/api";
import { useAuth } from "../context/AuthContext";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Dashboard.css";

const UserDashboard = () => {
  const [cars, setCars] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const data = await getCars();
      setCars(data);
    } catch (err) {
      toast.error("Failed to load cars");
    }
  };

  const handleBooking = async (carId) => {
    try {
      await createBooking({ carId, bookingDate: new Date() }, user.token);
      toast.success("Car booked successfully!");
      fetchCars();
    } catch (err) {
      toast.error(err.response?.data?.message || "Booking failed");
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4 fw-bold text-primary">
        Available Cars
      </h2>

      <div className="row g-4">
        {cars.length > 0 ? (
          cars.map((car) => (
            <div key={car._id} className="col-md-6 col-lg-4 col-xl-3">
              <div className="card car-card shadow-sm border-0 h-100">
                <img
                  src={car.imageUrl}
                  alt={car.name}
                  className="card-img-top rounded-top"
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title text-center fw-semibold mb-2">
                    {car.brand} {car.name}
                  </h5>
                  <p className="text-muted text-center mb-1">
                    Power: {car.power} bhp
                  </p>
                  <p className="text-center fw-bold text-success fs-5">
                    ₹{car.price.toLocaleString()}
                  </p>
                  <div className="mt-auto d-grid">
                    <button
                      onClick={() => handleBooking(car._id)}
                      disabled={!car.available}
                      className={`btn ${
                        car.available
                          ? "btn-primary"
                          : "btn-secondary text-light"
                      }`}
                    >
                      {car.available ? "Book Now" : "Not Available"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-muted mt-5">
            No cars available at the moment.
          </p>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
