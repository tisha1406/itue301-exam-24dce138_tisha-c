
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

function BookParcelPage() {
  const { token } = useAuth();

  const [hubs, setHubs] = useState([]);
  const [hubsLoading, setHubsLoading] = useState(true);
  const [hubsError, setHubsError] = useState("");

  const [originHubId, setOriginHubId] = useState("");
  const [destinationCity, setDestinationCity] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [serviceType, setServiceType] = useState("standard");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [trackingId, setTrackingId] = useState("");

  // Fetch operational hubs on load
  useEffect(() => {
    let ignore = false;

    const fetchHubs = async () => {
      setHubsLoading(true);
      setHubsError("");

      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/hubs`,
          {
            headers: token
              ? { Authorization: `Bearer ${token}` }
              : undefined,
          }
        );

        if (!response.ok) {
          throw new Error("Unable to load hubs. Please try again.");
        }

        const data = await response.json();
        const operationalHubs = (data.hubs || []).filter(
          (hub) => hub.isOperational === true
        );

        if (!ignore) {
          setHubs(operationalHubs);
        }
      } catch {
        if (!ignore) {
          setHubs([]);
          setHubsError("Unable to load hubs. Please try again.");
        }
      } finally {
        if (!ignore) {
          setHubsLoading(false);
        }
      }
    };

    fetchHubs();

    return () => {
      ignore = true;
    };
  }, [token]);

  // Calculate charge dynamically
  const calculateCharge = () => {
    const weight = Number(weightKg);

    if (!weight || weight <= 0) return 0;

    let charge = 50 + 20 * weight;

    if (serviceType === "express") {
      charge = charge * 1.5;
    }

    return Math.round(charge);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setTrackingId("");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/parcels`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            originHubId,
            destinationCity,
            weightKg: Number(weightKg),
            serviceType,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Booking failed");
      }

      setTrackingId(data.parcel.trackingId);
      setMessage("Parcel booked successfully!");
      
      setOriginHubId("");
      setDestinationCity("");
      setWeightKg("");
      setServiceType("standard");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const isSuccess =
    message === "Parcel booked successfully!" || Boolean(trackingId);
  const hasOperationalHubs = hubs.length > 0;
  const isSubmitDisabled =
    loading ||
    hubsLoading ||
    Boolean(hubsError) ||
    !hasOperationalHubs ||
    !originHubId;

  return (
    <div className="page-container book-parcel-page">
      <div className="page-header">
        <span className="section-label">New Shipment</span>
        <h2 className="page-title">Book a Parcel</h2>
        <p className="page-subtitle">
          Select an operational origin hub and parcel specifications for instant fare calculation.
        </p>
      </div>

      <div className="card book-card">
        <form className="book-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label" htmlFor="origin-hub-id">
                Origin Hub
              </label>
              <select
                id="origin-hub-id"
                className="form-select"
                value={originHubId}
                onChange={(e) => setOriginHubId(e.target.value)}
                disabled={hubsLoading || Boolean(hubsError) || !hasOperationalHubs}
                required
              >
                {hubsLoading && (
                  <option value="">Loading available hubs...</option>
                )}
                {!hubsLoading && hubsError && (
                  <option value="">Unable to load hubs. Please try again.</option>
                )}
                {!hubsLoading && !hubsError && !hasOperationalHubs && (
                  <option value="">No operational hubs are currently available.</option>
                )}
                {!hubsLoading && !hubsError && hasOperationalHubs && (
                  <>
                    <option value="">Select an origin hub</option>
                    {hubs.map((hub) => (
                      <option key={hub._id} value={hub._id}>
                        {hub.name} — {hub.city}
                      </option>
                    ))}
                  </>
                )}
              </select>
              {hubsError && (
                <span className="field-feedback field-feedback--error">
                  {hubsError}
                </span>
              )}
              {!hubsLoading && !hubsError && !hasOperationalHubs && (
                <span className="field-feedback">
                  No operational hubs are currently available.
                </span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="destination-city">
                Destination City
              </label>
              <input
                id="destination-city"
                className="form-input"
                type="text"
                value={destinationCity}
                onChange={(e) => setDestinationCity(e.target.value)}
                placeholder="Enter destination city"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="weight-kg">
                Weight (kg)
              </label>
              <input
                id="weight-kg"
                className="form-input"
                type="number"
                min="0.1"
                max="30"
                step="0.1"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                placeholder="Enter parcel weight"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="service-type">
                Service Type
              </label>
              <select
                id="service-type"
                className="form-select"
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
              >
                <option value="standard">Standard</option>
                <option value="express">Express</option>
              </select>
            </div>
          </div>

          <div className="charge-summary">
            <div className="charge-summary-meta">
              <span className="charge-summary-label">Fare Estimate</span>
              <h3>Estimated Charge: ₹{calculateCharge()}</h3>
            </div>
            <span className="charge-note">
              {serviceType === "express"
                ? "Express priority tariff applied"
                : "Standard ground tariff"}
            </span>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-full"
            disabled={isSubmitDisabled}
          >
            {loading ? "Booking..." : "Book Parcel"}
          </button>
        </form>

        {(message || trackingId) && (
          <div className="book-feedback">
            {message && (
              <p className={`alert ${isSuccess ? "alert-success" : "alert-error"}`}>
                {message}
              </p>
            )}

            {trackingId && (
              <div className="tracking-banner">
                <span className="section-label">Booking Confirmed</span>
                <h3>
                  Your Tracking ID:{" "}
                  <span className="tracking-code">{trackingId}</span>
                </h3>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default BookParcelPage;
