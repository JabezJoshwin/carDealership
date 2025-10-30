import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { getMyBookings, cancelBooking } from '../services/api';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    (async () => {
      try {
        const data = await getMyBookings(user?.token);
        setBookings(data || []);
      } catch (err) {
        toast.error('Failed to load bookings');
      }
    })();
  }, [user]);

  const handleCancel = async (id) => {
    try {
      await cancelBooking(id, user.token);
      toast.success('Booking cancelled');
      // refresh list
      const data = await getMyBookings(user?.token);
      setBookings(data || []);
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to cancel booking');
    }
  };

  return (
    <div className="dashboard">
      <h2>My Bookings</h2>
      <div className="bookings-table">
        <table>
          <thead><tr><th>Car</th><th>Date</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            {bookings.map(b => (
              <tr key={b._id}>
                <td>{b.car?.brand} {b.car?.name}</td>
                <td>{new Date(b.bookingDate).toLocaleDateString()}</td>
                <td>{b.status}</td>
                <td>
                  {b.status !== 'cancelled' ? (
                    <button onClick={() => handleCancel(b._id)}>Cancel</button>
                  ) : (
                    <span>—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {bookings.length === 0 && <p>You have no bookings yet.</p>}
      </div>
    </div>
  );
};

export default MyBookings;
