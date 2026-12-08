
function ParcelCard({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
}) {
  const validStatuses = new Set([
    "booked",
    "in-transit",
    "out-for-delivery",
    "delivered",
    "cancelled",
  ]);
  const statusClass = validStatuses.has(status)
    ? `status-pill status-pill--${status}`
    : "status-pill";

  return (
    <div className="parcel-card">
      <div className="parcel-card-header">
        <div className="parcel-id-block">
          <h3>
            <span className="parcel-field-label">Tracking ID</span>
            <span className="parcel-tracking-value">{trackingId}</span>
          </h3>
        </div>

        <div className="parcel-badges">
          {serviceType === "express" && (
            <span className="express-tag">EXPRESS</span>
          )}
          <span className={statusClass}>{status}</span>
        </div>
      </div>

      <div className="parcel-destination">
        <span className="parcel-field-label">Destination</span>
        <p className="parcel-destination-city">{destinationCity}</p>
      </div>

      <div className="parcel-meta-grid">
        <div className="parcel-meta-item">
          <span className="parcel-field-label">Weight</span>
          <span className="parcel-meta-value">{weightKg} kg</span>
        </div>
        <div className="parcel-meta-item">
          <span className="parcel-field-label">Service</span>
          <span className="parcel-meta-value">{serviceType}</span>
        </div>
        <div className="parcel-meta-item">
          <span className="parcel-field-label">Charge</span>
          <span className="parcel-meta-value">₹{charge}</span>
        </div>
      </div>

      {status === "booked" && (
        <div className="parcel-card-footer">
          <button
            type="button"
            className="btn btn-danger-outline btn-sm btn-full"
            onClick={() => onCancel(trackingId)}
          >
            Cancel Parcel
          </button>
        </div>
      )}
    </div>
  );
}

export default ParcelCard;
