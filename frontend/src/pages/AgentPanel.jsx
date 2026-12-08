
function AgentPanel() {
  return (
    <div className="page-container agent-panel">
      <div className="page-header">
        <span className="section-label">Operations Workspace</span>
        <h2 className="page-title">Agent Panel</h2>
        <p className="page-subtitle">
          Welcome to SwiftParcel Agent Dashboard.
        </p>
      </div>

      <div className="agent-grid">
        <section className="card agent-card">
          <div className="agent-card-header">
            <h3>Parcel Management</h3>
            <span className="agent-badge">Agent Access</span>
          </div>

          <p>
            Here agents can view assigned parcels and update
            their delivery status.
          </p>

          <div className="agent-note-box">
            <p>Agent tools will be available here.</p>
          </div>
        </section>

        <section className="card agent-card">
          <div className="agent-card-header">
            <h3>Delivery Lifecycle</h3>
            <span className="agent-badge">Status Guide</span>
          </div>

          <div className="workflow-list">
            <div className="workflow-item">
              <span className="status-pill status-pill--booked">booked</span>
              <span className="workflow-desc">Awaiting hub pickup</span>
            </div>
            <div className="workflow-item">
              <span className="status-pill status-pill--in-transit">
                in-transit
              </span>
              <span className="workflow-desc">En route between hubs</span>
            </div>
            <div className="workflow-item">
              <span className="status-pill status-pill--out-for-delivery">
                out-for-delivery
              </span>
              <span className="workflow-desc">Dispatched with courier</span>
            </div>
            <div className="workflow-item">
              <span className="status-pill status-pill--delivered">
                delivered
              </span>
              <span className="workflow-desc">Completed delivery</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default AgentPanel;
