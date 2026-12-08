
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import ParcelCard from "../components/ParcelCard";

function MyParcelsPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  // Fetch customer's parcels when the page loads
  useEffect(() => {
    const fetchParcels = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/parcels/my`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.status === 401) {
          logout();
          navigate("/", { replace: true });
          return;
        }

        if (!response.ok) {
          throw new Error("Unable to load your parcels. Please try again.");
        }

        const data = await response.json();
        setParcels(data.parcels || []);
      } catch (err) {
        setError("Unable to load your parcels. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchParcels();
  }, [token, logout, navigate]);

  // Cancel a booked parcel
  const handleCancel = async (trackingId) => {
    const parcel = parcels.find(
      (item) => item.trackingId === trackingId
    );

    if (!parcel) return;

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/parcels/${parcel._id}/cancel`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 401) {
        logout();
        navigate("/", { replace: true });
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Cancellation failed");
      }

      // Update state without fetching all parcels again
      setParcels((previousParcels) =>
        previousParcels.map((item) =>
          item._id === parcel._id ? data.parcel : item
        )
      );
    } catch (err) {
      setError(err.message || "Unable to cancel parcel");
    }
  };

  // Filter only the already-fetched parcels
  const filteredParcels =
    filter === "all"
      ? parcels
      : parcels.filter((parcel) => parcel.status === filter);

  if (loading) {
    return (
      <div className="page-container my-parcels-page">
        <div className="state-card state-card--loading">
          <span className="spinner" aria-hidden="true" />
          <p>Loading your parcels...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container my-parcels-page">
      <div className="parcels-header-row">
        <div className="page-header">
          <span className="section-label">Shipment Overview</span>
          <h2 className="page-title">My Parcels</h2>
          <p className="page-subtitle">
            Monitor active dispatches, check charges, and manage booked parcels.
          </p>
        </div>

        <div className="parcels-toolbar">
          <div className="filter-group">
            <label className="filter-label" htmlFor="parcel-status-filter">
              Filter by Status:
            </label>

            <select
              id="parcel-status-filter"
              className="form-select filter-select"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">All</option>
              <option value="booked">Booked</option>
              <option value="in-transit">In Transit</option>
              <option value="out-for-delivery">Out for Delivery</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <span className="parcels-count-badge">
            {filteredParcels.length}{" "}
            {filteredParcels.length === 1 ? "parcel" : "parcels"}
          </span>
        </div>
      </div>

      {error && <p className="alert alert-error">{error}</p>}

      {filteredParcels.length === 0 ? (
        <div className="state-card state-card--empty">
          <p>No parcels found.</p>
          <span className="state-hint">
            {filter === "all"
              ? "Booked parcels will appear here once created."
              : "Try selecting another status filter to view more shipments."}
          </span>
        </div>
      ) : (
        <div className="parcels-grid">
          {filteredParcels.map((parcel) => (
            <ParcelCard
              key={parcel._id}
              trackingId={parcel.trackingId}
              destinationCity={parcel.destinationCity}
              weightKg={parcel.weightKg}
              serviceType={parcel.serviceType}
              status={parcel.status}
              charge={parcel.charge}
              onCancel={handleCancel}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default MyParcelsPage;
