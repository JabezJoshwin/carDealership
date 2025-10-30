import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { getCars, addCar, getAllBookings } from "../services/api";
import { useAuth } from "../context/AuthContext";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Dashboard.css";

const AdminDashboard = () => {
  const [cars, setCars] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [newCar, setNewCar] = useState({
    brand: "",
    name: "",
    imageUrl: "",
    price: "",
    power: "",
  });

  const { user } = useAuth();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [carsData, bookingsData] = await Promise.all([
        getCars(),
        getAllBookings(user.token),
      ]);
      setCars(carsData);
      setBookings(bookingsData);
    } catch (err) {
      toast.error("Failed to load data");
    }
  };

  const handleAddCar = async (e) => {
    e.preventDefault();
    try {
      await addCar({ ...newCar, price: Number(newCar.price) }, user.token);
      toast.success("Car added successfully!");
      setNewCar({ brand: "", name: "", imageUrl: "", price: "", power: "" });
      fetchData();
    } catch (err) {
      toast.error("Failed to add car");
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4 fw-bold">Admin Dashboard</h2>

      {/* Add Car Section */}
      <div className="card shadow-sm mb-5">
        <div className="card-body">
          <h4 className="card-title mb-3 text-primary">Add New Car</h4>
          <form
            className="row g-3"
            onSubmit={handleAddCar}
            autoComplete="off"
          >
            <div className="col-md-4">
              <input
                className="form-control"
                name="brand"
                placeholder="Brand"
                value={newCar.brand}
                onChange={(e) => setNewCar({ ...newCar, brand: e.target.value })}
                required
              />
            </div>
            <div className="col-md-4">
              <input
                className="form-control"
                name="name"
                placeholder="Model"
                value={newCar.name}
                onChange={(e) => setNewCar({ ...newCar, name: e.target.value })}
                required
              />
            </div>
            <div className="col-md-4">
              <input
                className="form-control"
                name="imageUrl"
                placeholder="Image URL"
                value={newCar.imageUrl}
                onChange={(e) =>
                  setNewCar({ ...newCar, imageUrl: e.target.value })
                }
                required
              />
            </div>
            <div className="col-md-4">
              <input
                className="form-control"
                name="price"
                placeholder="Price"
                type="number"
                value={newCar.price}
                onChange={(e) =>
                  setNewCar({ ...newCar, price: e.target.value })
                }
                required
              />
            </div>
            <div className="col-md-4">
              <input
                className="form-control"
                name="power"
                placeholder="Power"
                value={newCar.power}
                onChange={(e) =>
                  setNewCar({ ...newCar, power: e.target.value })
                }
                required
              />
            </div>
            <div className="col-md-4 d-grid">
              <button type="submit" className="btn btn-primary">
                Add Car
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Inventory Section */}
      <div className="mb-5">
        <h4 className="mb-3 text-success fw-semibold">Inventory</h4>
        <div className="row g-4">
          {cars.map((car) => (
            <div key={car._id} className="col-md-4 col-lg-3">
              <div className="card h-100 shadow-sm border-0">
                <img
                  src={car.imageUrl}
                  alt={car.name}
                  className="card-img-top rounded-top"
                  style={{ height: "180px", objectFit: "cover" }}
                />
                <div className="card-body text-center">
                  <h5 className="card-title">
                    {car.brand} {car.name}
                  </h5>
                  <p className="text-muted mb-1">
                    <strong>₹</strong> {car.price.toLocaleString()}
                  </p>
                  <span
                    className={`badge ${
                      car.available ? "bg-success" : "bg-danger"
                    }`}
                  >
                    {car.available ? "Available" : "Booked"}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bookings Section */}
      <div className="card shadow-sm mb-5">
        <div className="card-body">
          <h4 className="card-title text-info mb-3">Bookings</h4>
          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle">
              <thead className="table-primary">
                <tr>
                  <th>User</th>
                  <th>Car</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.length > 0 ? (
                  bookings.map((b) => (
                    <tr key={b._id}>
                      <td>{b.user?.name || "Unknown User"}</td>
                      <td>
                        {b.car?.brand} {b.car?.name}
                      </td>
                      <td>
                        {new Date(b.bookingDate).toLocaleDateString("en-IN")}
                      </td>
                      <td>
                        <span
                          className={`badge ${
                            b.status === "Confirmed"
                              ? "bg-success"
                              : b.status === "Pending"
                              ? "bg-warning text-dark"
                              : "bg-secondary"
                          }`}
                        >
                          {b.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center text-muted">
                      No bookings yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
