import { useState, useMemo } from "react";

const SORT_FIELDS = { NAME: "name", COMPANY: "company" };
const SORT_DIR = { ASC: "asc", DESC: "desc" };

export default function Dashboard({ users, onUserClick }) {
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState(SORT_FIELDS.NAME);
  const [sortDir, setSortDir] = useState(SORT_DIR.ASC);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir((d) => (d === SORT_DIR.ASC ? SORT_DIR.DESC : SORT_DIR.ASC));
    } else {
      setSortField(field);
      setSortDir(SORT_DIR.ASC);
    }
  };

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q)
    );
  }, [users, search]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      const av =
        sortField === SORT_FIELDS.NAME
          ? a.name.toLowerCase()
          : a.company.name.toLowerCase();
      const bv =
        sortField === SORT_FIELDS.NAME
          ? b.name.toLowerCase()
          : b.company.name.toLowerCase();
      return sortDir === SORT_DIR.ASC
        ? av.localeCompare(bv)
        : bv.localeCompare(av);
    });
  }, [filtered, sortField, sortDir]);

  const SortIcon = ({ field }) => {
    if (sortField !== field) return <span className="sort-icon neutral">⇅</span>;
    return (
      <span className="sort-icon active">
        {sortDir === SORT_DIR.ASC ? "↑" : "↓"}
      </span>
    );
  };

  const getInitials = (name) =>
    name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();

  const avatarColors = [
    "#FF6B6B","#4ECDC4","#45B7D1","#96CEB4","#FFEAA7",
    "#DDA0DD","#98D8C8","#F7DC6F","#BB8FCE","#85C1E9",
  ];

  return (
    <div className="page dashboard-page">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          {/* Branding removed */}
          <div className="header-meta">
            <h1 className="dashboard-title">User Directory</h1>
            <span className="user-count-badge">{users.length} members</span>
          </div>
        </div>
        <div className="header-right">
          <div className="search-wrapper">
            <span className="search-icon">⌕</span>
            <input
              className="search-input"
              type="text"
              placeholder="Search by name or email…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoComplete="off"
            />
            {search && (
              <button className="clear-btn" onClick={() => setSearch("")}>
                ✕
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Stats Bar */}
      <div className="stats-bar">
        <div className="stat-chip">
          <span className="stat-num">{sorted.length}</span>
          <span className="stat-label">Results</span>
        </div>
        <div className="stat-chip">
          <span className="stat-num">{[...new Set(users.map((u) => u.company.name))].length}</span>
          <span className="stat-label">Companies</span>
        </div>
        <div className="stat-chip">
          <span className="stat-num">{[...new Set(users.map((u) => u.address.city))].length}</span>
          <span className="stat-label">Cities</span>
        </div>
      </div>

      {/* Table */}
      <div className="table-container">
        <table className="user-table">
          <thead>
            <tr>
              <th className="th-avatar"></th>
              <th
                className={`th-sortable ${sortField === SORT_FIELDS.NAME ? "active" : ""}`}
                onClick={() => handleSort(SORT_FIELDS.NAME)}
              >
                <span>Name</span>
                <SortIcon field={SORT_FIELDS.NAME} />
              </th>
              <th className="th-email">Email</th>
              <th className="th-phone">Phone</th>
              <th
                className={`th-sortable ${sortField === SORT_FIELDS.COMPANY ? "active" : ""}`}
                onClick={() => handleSort(SORT_FIELDS.COMPANY)}
              >
                <span>Company</span>
                <SortIcon field={SORT_FIELDS.COMPANY} />
              </th>
              <th className="th-action"></th>
            </tr>
          </thead>
          <tbody>
            {sorted.length === 0 ? (
              <tr>
                <td colSpan={6} className="empty-row">
                  <div className="empty-state">
                    <span className="empty-icon">◎</span>
                    <p>No users found for "<strong>{search}</strong>"</p>
                  </div>
                </td>
              </tr>
            ) : (
              sorted.map((user, idx) => (
                <tr
                  key={user.id}
                  className="user-row"
                  onClick={() => onUserClick(user.id)}
                  style={{ animationDelay: `${idx * 40}ms` }}
                >
                  <td className="td-avatar">
                    <div
                      className="avatar"
                      style={{
                        background: avatarColors[user.id % avatarColors.length],
                      }}
                    >
                      {getInitials(user.name)}
                    </div>
                  </td>
                  <td className="td-name">
                    <span className="name-text">{user.name}</span>
                    <span className="username-text">@{user.username}</span>
                  </td>
                  <td className="td-email">
                    <span className="email-link">{user.email.toLowerCase()}</span>
                  </td>
                  <td className="td-phone">
                    <span className="phone-text">{user.phone.split(" ")[0]}</span>
                  </td>
                  <td className="td-company">
                    <span className="company-badge">{user.company.name}</span>
                  </td>
                  <td className="td-action">
                    <span className="row-arrow">→</span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <footer className="dashboard-footer">
        {/* Footer text removed */}
      </footer>
    </div>
  );
}
