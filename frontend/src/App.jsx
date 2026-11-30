import { useState } from "react";

const initialUsers = [
  { name: "Admin", email: "admin@ucu.ac.ug", password: "admin123", role: "admin" },
  { name: "Student", email: "student@ucu.ac.ug", password: "student123", role: "student" },
];

const initialReports = [
  { id: 1, type: "found", title: "Keys with blue keyring", category: "Keys", description: "Keys found under a chair in N5B", privateDetails: "Inscription on back of keyring", date: "2026-11-20", location: "N5B", reporter: "student@ucu.ac.ug", status: "open" },
  { id: 2, type: "lost", title: "Black Laptop Charger", category: "Electronics", description: "Lost near Hamu Mukasa Library", privateDetails: "Brand: HP, scratch on side", date: "2026-11-21", location: "Hamu Mukasa Library", reporter: "student@ucu.ac.ug", status: "open" },
];

export default function App() {
  const [users, setUsers] = useState(initialUsers);
  const [reports, setReports] = useState(initialReports);
  const [claims, setClaims] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [page, setPage] = useState("login");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPass, setRegPass] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("All");
  const [filterLoc, setFilterLoc] = useState("All");
  const [filterType, setFilterType] = useState("All");
  const [formType, setFormType] = useState("lost");
  const [formTitle, setFormTitle] = useState("");
  const [formCat, setFormCat] = useState("Keys");
  const [formDesc, setFormDesc] = useState("");
  const [formDate, setFormDate] = useState("");
  const [formLoc, setFormLoc] = useState("N5B");
  const [formPrivate, setFormPrivate] = useState("");
  const [editId, setEditId] = useState(null);
  const [claimText, setClaimText] = useState("");
  const [claimFor, setClaimFor] = useState(null);

  function handleLogin() {
    setError(""); setSuccess("");
    const u = users.find((x) => x.email === loginEmail && x.password === loginPass);
    if (!u) return setError("Invalid email or password");
    setCurrentUser(u); setPage("home"); setSuccess("Welcome, " + u.name);
  }
  function handleRegister() {
    setError(""); setSuccess("");
    if (!regName || !regEmail || !regPass) return setError("Please fill all fields");
    if (users.find((x) => x.email === regEmail)) return setError("Email already registered");
    const nu = { name: regName, email: regEmail, password: regPass, role: "student" };
    setUsers([...users, nu]); setCurrentUser(nu); setPage("home");
    setSuccess("Account created. Welcome, " + regName);
  }
  function handleLogout() {
    setCurrentUser(null); setPage("login"); setLoginEmail(""); setLoginPass("");
  }
  function handleSaveReport() {
    if (!formTitle || !formDesc || !formDate) return setError("Please fill title, description and date");
    if (editId) {
      setReports(reports.map((r) => r.id === editId ? { ...r, type: formType, title: formTitle, category: formCat, description: formDesc, date: formDate, location: formLoc, privateDetails: formPrivate } : r));
      setSuccess("Report updated");
    } else {
      const nr = { id: Date.now(), type: formType, title: formTitle, category: formCat, description: formDesc, privateDetails: formPrivate, date: formDate, location: formLoc, reporter: currentUser.email, status: "open" };
      setReports([nr, ...reports]); setSuccess("Report created");
    }
    setEditId(null); setFormTitle(""); setFormDesc(""); setFormDate(""); setFormPrivate(""); setPage("home");
  }
  function startEdit(r) {
    setEditId(r.id); setFormType(r.type); setFormTitle(r.title); setFormCat(r.category);
    setFormDesc(r.description); setFormDate(r.date); setFormLoc(r.location); setFormPrivate(r.privateDetails); setPage("report");
  }
  function submitClaim(report) {
    if (!claimText) return setError("Please explain why it belongs to you");
    if (report.reporter === currentUser.email) return setError("You cannot claim your own found item");
    if (report.status === "returned") return setError("This item has already been returned");
    const nc = { id: Date.now(), reportId: report.id, claimant: currentUser.email, text: claimText, status: "pending", adminNote: "" };
    setClaims([...claims, nc]); setClaimText(""); setClaimFor(null); setSuccess("Claim submitted privately");
  }
  function reviewClaim(claim, decision, note) {
    if (decision === "approved") {
      if (claims.find((c) => c.reportId === claim.reportId && c.status === "approved")) return setError("Already one approved claim for this item");
      setClaims(claims.map((c) => c.id === claim.id ? { ...c, status: "approved", adminNote: note } : c));
    } else {
      setClaims(claims.map((c) => c.id === claim.id ? { ...c, status: "rejected", adminNote: note } : c));
    }
    setSuccess("Claim " + decision);
  }
  function confirmReturn(reportId) {
    setReports(reports.map((r) => r.id === reportId ? { ...r, status: "returned" } : r));
    setSuccess("Item marked as returned");
  }
  const filtered = reports.filter((r) => {
    if (search && !(r.title + " " + r.description).toLowerCase().includes(search.toLowerCase())) return false;
    if (filterCat !== "All" && r.category !== filterCat) return false;
    if (filterLoc !== "All" && r.location !== filterLoc) return false;
    if (filterType !== "All" && r.type !== filterType) return false;
    return true;
  });
  const input = { width: "100%", padding: 12, marginBottom: 10, borderRadius: 8, border: "1px solid #ccc", boxSizing: "border-box" };
  const btn = { width: "100%", padding: 12, background: "#2563eb", color: "white", border: "none", borderRadius: 8, cursor: "pointer" };

  if (!currentUser) {
    return (
      <div style={{ maxWidth: 420, margin: "30px auto", padding: 20, fontFamily: "Arial" }}>
        <h2>UCU Campus Lost and Found</h2>
        {error && <p style={{ color: "red" }}>{error}</p>}
        {success && <p style={{ color: "green" }}>{success}</p>}
        {page === "login" ? (
          <div>
            <h3>Sign In</h3>
            <input style={input} placeholder="Email" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} />
            <input style={input} type="password" placeholder="Password" value={loginPass} onChange={(e) => setLoginPass(e.target.value)} />
            <button style={btn} onClick={handleLogin}>Sign In</button>
            <p>Demo admin: admin@ucu.ac.ug / admin123</p>
            <p>Demo student: student@ucu.ac.ug / student123</p>
            <button style={{ ...btn, background: "#16a34a", marginTop: 10 }} onClick={() => setPage("register")}>Create Account</button>
          </div>
        ) : (
          <div>
            <h3>Create Account</h3>
            <input style={input} placeholder="Full Name" value={regName} onChange={(e) => setRegName(e.target.value)} />
            <input style={input} placeholder="Email" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} />
            <input style={input} type="password" placeholder="Password" value={regPass} onChange={(e) => setRegPass(e.target.value)} />
            <button style={btn} onClick={handleRegister}>Register</button>
            <button style={{ ...btn, background: "#666", marginTop: 10 }} onClick={() => setPage("login")}>Back to Login</button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: 16, fontFamily: "Arial" }}>
      <h2>UCU Campus Lost and Found</h2>
      <p>Logged in as {currentUser.name} ({currentUser.role}) | {currentUser.email}</p>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button onClick={() => setPage("home")}>Home / Search</button>
        <button onClick={() => { setEditId(null); setFormTitle(""); setFormDesc(""); setFormDate(""); setFormPrivate(""); setPage("report"); }}>Report Item</button>
        <button onClick={() => setPage("myclaims")}>My Claims</button>
        {currentUser.role === "admin" && <button onClick={() => setPage("admin")}>Admin Review</button>}
        <button onClick={handleLogout}>Logout</button>
      </div>
      {page === "home" && (
        <div>
          <h3>Search and Browse</h3>
          <input style={input} placeholder="Search by keyword..." value={search} onChange={(e) => setSearch(e.target.value)} />
          <div style={{ display: "flex", gap: 8 }}>
            <select value={filterType} onChange={(e) => setFilterType(e.target.value)}><option value="All">All Types</option><option value="lost">Lost</option><option value="found">Found</option></select>
            <select value={filterCat} onChange={(e) => setFilterCat(e.target.value)}><option value="All">All Categories</option><option>Keys</option><option>Electronics</option><option>Books</option><option>ID Cards</option></select>
            <select value={filterLoc} onChange={(e) => setFilterLoc(e.target.value)}><option value="All">All Locations</option><option>N5B</option><option>Hamu Mukasa Library</option><option>Touch of Class Restaurant</option></select>
          </div>
          {filtered.length === 0 && <p>No reports found.</p>}
          {filtered.map((r) => (
            <div key={r.id} style={{ border: "1px solid #ddd", padding: 12, marginTop: 12, borderRadius: 8 }}>
              <b>{r.title}</b> - {r.type} | {r.category} | {r.location} | {r.date} | <b>{r.status === "returned" ? "RETURNED" : "OPEN"}</b>
              <p>{r.description}</p>
              {(currentUser.email === r.reporter || currentUser.role === "admin") && <p style={{ background: "#fef3c7", padding: 8 }}><b>Private details (only you + admin):</b> {r.privateDetails}</p>}
              {currentUser.email === r.reporter && r.status !== "returned" && <button onClick={() => startEdit(r)}>Edit My Report</button>}
              {r.type === "found" && r.status !== "returned" && currentUser.email !== r.reporter && (
                <div style={{ marginTop: 8 }}>
                  {claimFor === r.id ? (
                    <div>
                      <input style={input} placeholder="Privately explain why it is yours..." value={claimText} onChange={(e) => setClaimText(e.target.value)} />
                      <button onClick={() => submitClaim(r)}>Submit Private Claim</button>
                    </div>
                  ) : <button onClick={() => setClaimFor(r.id)}>Claim This Item</button>}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      {page === "report" && (
        <div>
          <h3>{editId ? "Edit Report" : "Report Lost / Found Item"}</h3>
          <select style={input} value={formType} onChange={(e) => setFormType(e.target.value)}><option value="lost">Lost</option><option value="found">Found</option></select>
          <input style={input} placeholder="Title e.g. Keys with blue keyring" value={formTitle} onChange={(e) => setFormTitle(e.target.value)} />
          <select style={input} value={formCat} onChange={(e) => setFormCat(e.target.value)}><option>Keys</option><option>Electronics</option><option>Books</option><option>ID Cards</option></select>
          <input style={input} placeholder="Public description - do NOT put secret details here" value={formDesc} onChange={(e) => setFormDesc(e.target.value)} />
          <input style={input} type="date" value={formDate} onChange={(e) => setFormDate(e.target.value)} />
          <select style={input} value={formLoc} onChange={(e) => setFormLoc(e.target.value)}><option>N5B</option><option>Hamu Mukasa Library</option><option>Touch of Class Restaurant</option></select>
          <input style={input} placeholder="Private identifying details - only you + admin see this" value={formPrivate} onChange={(e) => setFormPrivate(e.target.value)} />
          <button style={btn} onClick={handleSaveReport}>{editId ? "Update Report" : "Submit Report"}</button>
        </div>
      )}
      {page === "myclaims" && (
        <div>
          <h3>My Claims</h3>
          {claims.filter((c) => c.claimant === currentUser.email).length === 0 && <p>You have no claims yet.</p>}
          {claims.filter((c) => c.claimant === currentUser.email).map((c) => (
            <div key={c.id} style={{ border: "1px solid #ddd", padding: 12, marginTop: 10 }}>
              <p>Item ID: {c.reportId} - Status: <b>{c.status}</b></p>
              <p>Your evidence: {c.text}</p>
              <p>Admin response: {c.adminNote || "Waiting for review"}</p>
            </div>
          ))}
        </div>
      )}
      {page === "admin" && currentUser.role === "admin" && (
        <div>
          <h3>Admin Review</h3>
          {claims.length === 0 && <p>No claims to review.</p>}
          {claims.map((c) => (
            <div key={c.id} style={{ border: "1px solid #ddd", padding: 12, marginTop: 10 }}>
              <p>Claim for Report ID {c.reportId} by {c.claimant} - Status: <b>{c.status}</b></p>
              <p>Private evidence: {c.text}</p>
              <button onClick={() => reviewClaim(c, "approved", "Approved for collection. Come to Lost and Found office.")}>Approve</button>{" "}
              <button onClick={() => reviewClaim(c, "rejected", "Evidence did not match.")}>Reject</button>{" "}
              <button onClick={() => confirmReturn(c.reportId)}>Confirm Returned</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}