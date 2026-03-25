export default function UserDetail({ user, onBack }) {
  if (!user) return null;

  const avatarColors = [
    "#FF6B6B","#4ECDC4","#45B7D1","#96CEB4","#FFEAA7",
    "#DDA0DD","#98D8C8","#F7DC6F","#BB8FCE","#85C1E9",
  ];
  const avatarColor = avatarColors[user.id % avatarColors.length];

  const getInitials = (name) =>
    name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();

  const InfoRow = ({ label, value, icon }) => (
    <div className="info-row">
      <span className="info-icon">{icon}</span>
      <div className="info-content">
        <span className="info-label">{label}</span>
        <span className="info-value">{value}</span>
      </div>
    </div>
  );

  const Card = ({ title, children, accent }) => (
    <div className="detail-card" style={{ "--accent": accent }}>
      <div className="card-header">
        <span className="card-title">{title}</span>
        <span className="card-accent-line"></span>
      </div>
      <div className="card-body">{children}</div>
    </div>
  );

  return (
    <div className="page detail-page">
      {/* Top Nav */}
      <nav className="detail-nav">
        {/* Branding removed */}
        <button className="back-btn" onClick={onBack}>
          <span className="back-arrow">←</span>
          <span>Back to Directory</span>
        </button>
      </nav>

      {/* Hero */}
      <div className="detail-hero">
        <div className="hero-content">
          <div className="hero-avatar" style={{ background: avatarColor }}>
            {getInitials(user.name)}
          </div>
          <div className="hero-info">
            <h1 className="hero-name">{user.name}</h1>
            <p className="hero-username">@{user.username}</p>
            <div className="hero-tags">
              <span className="hero-tag">{user.company.name}</span>
              <span className="hero-tag">{user.address.city}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="cards-grid">
        {/* Contact */}
        <Card title="Contact" accent="#4ECDC4">
          <InfoRow icon="✉" label="Email" value={user.email.toLowerCase()} />
          <InfoRow icon="☏" label="Phone" value={user.phone} />
          <InfoRow icon="◈" label="Website" value={user.website} />
        </Card>

        {/* Address */}
        <Card title="Location" accent="#45B7D1">
          <InfoRow icon="⌂" label="Street" value={`${user.address.street}, ${user.address.suite}`} />
          <InfoRow icon="◉" label="City" value={`${user.address.city}, ${user.address.zipcode}`} />
          <InfoRow
            icon="⊕"
            label="Coordinates"
            value={`${parseFloat(user.address.geo.lat).toFixed(4)}, ${parseFloat(user.address.geo.lng).toFixed(4)}`}
          />
        </Card>

        {/* Company */}
        <Card title="Company" accent="#FF6B6B">
          <InfoRow icon="▣" label="Name" value={user.company.name} />
          <InfoRow icon="❝" label="Catchphrase" value={user.company.catchPhrase} />
          <InfoRow icon="◆" label="Business" value={user.company.bs} />
        </Card>
      </div>

      <footer className="dashboard-footer">
        {/* Footer text removed */}
      </footer>
    </div>
  );
}
