import { useEffect, useState } from "react";
import "./App.css";
import api from "./api/api";

function App() {
  const [role, setRole] = useState(null);
  const [page, setPage] = useState("home");

  

  function logout() {
    setRole(null);
    setPage("home");
  }

  return (
    <div className="app">
      <Navbar role={role} page={page} setPage={setPage} logout={logout} />

      {page === "home" && <Home setPage={setPage} />}

      {page === "login" && <Login setRole={setRole} setPage={setPage} />}
      {page === "register" && <Register />}

      {role === "USER" && page === "user-dashboard" && <UserDashboard />}
      {role === "USER" && page === "book-ticket" && <BookTicket />}
      {role === "USER" && page === "my-tickets" && <MyTickets />}
      {role === "USER" && page === "profile" && <Profile />}

      {role === "ADMIN" && page === "admin-dashboard" && <AdminDashboard />}
      {role === "ADMIN" && page === "stations" && <ManageStations />}
      {role === "ADMIN" && page === "routes" && <ManageRoutes />}
      {role === "ADMIN" && page === "users" && <ManageUsers />}
    </div>
  );
}

function Navbar({ role, page, setPage, logout }) {
  return (
    <nav className="navbar">
      <div className="brand" onClick={() => setPage("home")}>
        <span className="logo">M</span>
        <span>MetroPass</span>
      </div>

      <div className="nav-links">
        {!role && (
          <>
            <button className={page === "home" ? "active" : ""} onClick={() => setPage("home")}>
              Home
            </button>
            <button className={page === "login" ? "active" : ""} onClick={() => setPage("login")}>
              Login
            </button>
            <button className="primary-small" onClick={() => setPage("register")}>
              Register
            </button>
          </>
        )}

        {role === "USER" && (
          <>
            <button onClick={() => setPage("user-dashboard")}>Dashboard</button>
            <button onClick={() => setPage("book-ticket")}>Book Ticket</button>
            <button onClick={() => setPage("my-tickets")}>My Tickets</button>
            <button onClick={() => setPage("profile")}>Profile</button>
            <button className="danger-small" onClick={logout}>Logout</button>
          </>
        )}

        {role === "ADMIN" && (
          <>
            <button onClick={() => setPage("admin-dashboard")}>Admin</button>
            <button onClick={() => setPage("stations")}>Stations</button>
            <button onClick={() => setPage("routes")}>Routes</button>
            <button onClick={() => setPage("users")}>Users</button>
            <button className="danger-small" onClick={logout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}

function Home({ setPage }) {
  return (
    <section className="hero">
      <div className="hero-text">
        <p className="tag">Fast • Secure • Smart Travel</p>
        <h1>Metro booking made simple.</h1>
        <p className="subtitle">
          Book tickets, manage routes, view stations, and travel smoothly across the city.
        </p>

        <div className="hero-actions">
          <button className="primary" onClick={() => setPage("login")}>
            Login
          </button>
          <button className="secondary" onClick={() => setPage("register")}>
            Create Account
          </button>
        </div>
      </div>

      <div className="ticket-card">
        <div className="ticket-header">
          <span>Metro Ticket</span>
          <strong>₹45</strong>
        </div>

        <div className="route">
          <div>
            <small>FROM</small>
            <h3>Central Station</h3>
          </div>
          <span className="line"></span>
          <div>
            <small>TO</small>
            <h3>Airport Metro</h3>
          </div>
        </div>

        <div className="ticket-footer">
          <span>Today</span>
          <span>Valid for 2 hours</span>
        </div>
      </div>
    </section>
  );
}
function Login({ setRole, setPage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleLogin(event) {
    event.preventDefault();

    try {
      const response = await api.post("/auth/login", {
        email: email,
        password: password,
      });

      const user = response.data;

      localStorage.setItem("token", user.token);
      localStorage.setItem("userId", user.userId);
      localStorage.setItem("email", user.email);
      localStorage.setItem("role", user.role);

      setRole(user.role);

      if (user.role === "ADMIN") {
        setPage("admin-dashboard");
      } else {
        setPage("user-dashboard");
      }
    } catch (error) {
      setMessage("Invalid email or password");
      console.log(error);
    }
  }

  return (
    <main className="page">
      <form className="form-card" onSubmit={handleLogin}>
        <h2>Login</h2>
        <p>Login using your backend account.</p>

        {message && <p className="error-message">{message}</p>}

        <label>Email</label>
        <input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        <button className="primary full" type="submit">
          Login
        </button>
      </form>
    </main>
  );
}

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("USER");
  const [message, setMessage] = useState("");

  async function handleRegister(event) {
    event.preventDefault();

    try {
      await api.post("/auth/register", {
        name: name,
        email: email,
        password: password,
        role: role,
      });

      setMessage("Account created successfully. You can login now.");
      setName("");
      setEmail("");
      setPassword("");
      setRole("USER");
    } catch (error) {
      setMessage("Registration failed. Email may already exist.");
      console.log(error);
    }
  }

  return (
    <main className="page">
      <form className="form-card" onSubmit={handleRegister}>
        <h2>Create Account</h2>
        <p>Register as a passenger or admin.</p>

        {message && <p className="success-message">{message}</p>}

        <label>Name</label>
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <label>Email</label>
        <input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Create password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        <label>Role</label>
        <select value={role} onChange={(event) => setRole(event.target.value)}>
          <option value="USER">USER</option>
          <option value="ADMIN">ADMIN</option>
        </select>

        <button className="primary full" type="submit">
          Register
        </button>
      </form>
    </main>
  );
}

function BookTicket() {
  const [stations, setStations] = useState([]);
  const [sourceStationId, setSourceStationId] = useState("");
  const [destinationStationId, setDestinationStationId] = useState("");
  const [ticket, setTicket] = useState(null);
  const [message, setMessage] = useState("");

  async function loadStations() {
    try {
      const response = await api.get("/stations");
      setStations(response.data);
    } catch (error) {
      console.log(error);
      setMessage("Failed to load stations");
    }
  }

  async function bookTicket(event) {
  event.preventDefault();

  try {

    // For now, use a dummy amount
    const amount = 50;

    // Create Razorpay order
    const orderResponse = await api.post("/payments/create-order", {
      amount: amount
    });

    const order = orderResponse.data;

    const options = {
      key: order.keyId,
      amount: order.amount,
      currency: order.currency,
      name: "MetroPass",
      description: "Metro Ticket Booking",
      order_id: order.orderId,

      handler: async function (response) {

        try {

          const ticketResponse = await api.post(
            "/payments/verify-and-book",
            {
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,

              sourceStationId: Number(sourceStationId),
              destinationStationId: Number(destinationStationId)
            }
          );

          setTicket(ticketResponse.data);
          setMessage("Ticket booked successfully!");

          setSourceStationId("");
          setDestinationStationId("");

        } catch (error) {

          console.log(error);
          setMessage("Payment verified but ticket booking failed");

        }
      }
    };

    const razorpay = new window.Razorpay(options);

    razorpay.open();

  } catch (error) {

    console.log(error);
    setMessage("Payment failed");

  }
}

  useEffect(() => {
    loadStations();
  }, []);

  return (
    <main className="page">
      <div className="form-card wide">
        <h2>Book Ticket</h2>
        <p>Select your journey details.</p>

        {message && <p className="success-message">{message}</p>}

        <form onSubmit={bookTicket}>
          <label>From Station</label>
          <select
            value={sourceStationId}
            onChange={(event) => setSourceStationId(event.target.value)}
          >
            <option value="">Select source station</option>
            {stations.map((station) => (
              <option key={station.stationId} value={station.stationId}>
                {station.name}
              </option>
            ))}
          </select>

          <label>To Station</label>
          <select
            value={destinationStationId}
            onChange={(event) => setDestinationStationId(event.target.value)}
          >
            <option value="">Select destination station</option>
            {stations.map((station) => (
              <option key={station.stationId} value={station.stationId}>
                {station.name}
              </option>
            ))}
          </select>

          <button className="primary full" type="submit">
            Book Ticket
          </button>
        </form>

       {ticket && (
  <div className="ticket-result">
    <h3>Ticket Confirmed</h3>

    <p><strong>Ticket ID:</strong> {ticket.ticketId}</p>
    <p><strong>From:</strong> {ticket.sourceStation}</p>
    <p><strong>To:</strong> {ticket.destinationStation}</p>
    <p><strong>Fare:</strong> ₹{ticket.fare}</p>
    <p><strong>Status:</strong> {ticket.status}</p>

    {ticket.qrCode && (
      <div className="qr-section">
        <h4>Metro Ticket QR Code</h4>

        <img
          src={`data:image/png;base64,${ticket.qrCode}`}
          alt="Metro QR Code"
          width="200"
        />
      </div>
    )}
  </div>
)}
      </div>
    </main>
  );
}
function UserDashboard() {
  return (
    <main className="dashboard">
      <PageTitle title="User Dashboard" text="Book tickets and manage your journeys." />

      <div className="stats-grid">
        <StatCard title="Active Tickets" value="2" />
        <StatCard title="Past Trips" value="14" />
        <StatCard title="Saved Routes" value="3" />
      </div>
    </main>
  );
}
function MyTickets() {
  return (
    <main className="dashboard">
      <PageTitle title="My Tickets" text="Your recent metro bookings." />

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Ticket ID</th>
              <th>Route</th>
              <th>Fare</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#T101</td>
              <td>Central → Airport</td>
              <td>₹45</td>
              <td><span className="badge success">Booked</span></td>
            </tr>
            <tr>
              <td>#T102</td>
              <td>City Square → Central</td>
              <td>₹25</td>
              <td><span className="badge success">Booked</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>
  );
}

function Profile() {
  return (
    <main className="page">
      <div className="form-card">
        <h2>My Profile</h2>

        <label>Name</label>
        <input defaultValue="Passenger User" />

        <label>Email</label>
        <input defaultValue="user@example.com" />

        <button className="primary full">Update Profile</button>
      </div>
    </main>
  );
}

function AdminDashboard() {
  return (
    <main className="dashboard">
      <PageTitle title="Admin Dashboard" text="Manage metro stations, routes, and users." />

      <div className="stats-grid">
        <StatCard title="Stations" value="12" />
        <StatCard title="Routes" value="8" />
        <StatCard title="Users" value="245" />
        <StatCard title="Tickets Booked" value="1,420" />
      </div>
    </main>
  );
}

function ManageStations() {
  const [stations, setStations] = useState([]);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  async function loadStations() {
    try {
      const response = await api.get("/stations");
      setStations(response.data);
    } catch (error) {
      console.log(error);
      setMessage("Failed to load stations");
    }
  }

  async function saveStation(event) {
    event.preventDefault();

    try {
      if (editingId) {
        await api.put(`/stations/${editingId}`, {
          name: name,
          address: address,
        });

        setMessage("Station updated successfully");
      } else {
        await api.post("/stations", {
          name: name,
          address: address,
        });

        setMessage("Station added successfully");
      }

      setName("");
      setAddress("");
      setEditingId(null);
      loadStations();
    } catch (error) {
      console.log(error);
      setMessage("Failed to save station");
    }
  }

  function startEdit(station) {
    setEditingId(station.stationId);
    setName(station.name);
    setAddress(station.address);
    setMessage("");
  }

  function cancelEdit() {
    setEditingId(null);
    setName("");
    setAddress("");
    setMessage("");
  }

  async function deleteStation(stationId) {
    const confirmDelete = window.confirm("Are you sure you want to delete this station?");

    if (!confirmDelete) {
      return;
    }

    try {
      await api.delete(`/stations/${stationId}`);
      setMessage("Station deleted successfully");
      loadStations();
    } catch (error) {
      console.log(error);
      setMessage("Failed to delete station");
    }
  }

  useEffect(() => {
    loadStations();
  }, []);

  return (
    <main className="dashboard">
      <PageTitle title="Manage Stations" text="Add, edit, or remove metro stations." />

      {message && <p className="success-message">{message}</p>}

      <div className="admin-layout">
        <form className="form-card" onSubmit={saveStation}>
          <h2>{editingId ? "Edit Station" : "Add Station"}</h2>

          <label>Station Name</label>
          <input
            placeholder="Station name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />

          <label>Address</label>
          <input
            placeholder="Station address"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
          />

          <button className="primary full" type="submit">
            {editingId ? "Update Station" : "Add Station"}
          </button>

          {editingId && (
            <button className="secondary full" type="button" onClick={cancelEdit}>
              Cancel Edit
            </button>
          )}
        </form>

        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Station</th>
                <th>Address</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {stations.map((station) => (
                <tr key={station.stationId}>
                  <td>{station.stationId}</td>
                  <td>{station.name}</td>
                  <td>{station.address}</td>
                  <td>
                    <div className="table-actions">
                      <button
                        className="edit-btn"
                        onClick={() => startEdit(station)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => deleteStation(station.stationId)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}

function ManageRoutes() {
  const [routes, setRoutes] = useState([]);
  const [stations, setStations] = useState([]);

  const [name, setName] = useState("");
  const [startStationId, setStartStationId] = useState("");
  const [endStationId, setEndStationId] = useState("");
  const [fare, setFare] = useState("");
  const [message, setMessage] = useState("");

  async function loadRoutes() {
    try {
      const response = await api.get("/routes");
      setRoutes(response.data);
    } catch (error) {
      console.log(error);
      setMessage("Failed to load routes");
    }
  }

  async function loadStations() {
    try {
      const response = await api.get("/stations");
      setStations(response.data);
    } catch (error) {
      console.log(error);
      setMessage("Failed to load stations");
    }
  }

  async function addRoute(event) {
    event.preventDefault();

    try {
      await api.post("/routes", {
        name: name,
        startStationId: Number(startStationId),
        endStationId: Number(endStationId),
        fare: Number(fare),
      });

      setMessage("Route added successfully");
      setName("");
      setStartStationId("");
      setEndStationId("");
      setFare("");
      loadRoutes();
    } catch (error) {
      console.log(error);
      setMessage("Failed to add route");
    }
  }
  async function deleteRoute(routeId) {
  const confirmDelete = window.confirm("Are you sure you want to delete this route?");

  if (!confirmDelete) {
    return;
  }

  try {
    await api.delete(`/routes/${routeId}`);
    setMessage("Route deleted successfully");
    loadRoutes();
  } catch (error) {
    console.log(error);
    setMessage("Failed to delete route");
  }
}

  useEffect(() => {
    loadStations();
    loadRoutes();
  }, []);

  return (
    <main className="dashboard">
      <PageTitle title="Manage Routes" text="Create and update metro routes." />

      {message && <p className="success-message">{message}</p>}

      <div className="admin-layout">
        <form className="form-card" onSubmit={addRoute}>
          <h2>Add Route</h2>

          <label>Route Name</label>
          <input
            placeholder="Central to Airport"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />

          <label>Start Station</label>
          <select
            value={startStationId}
            onChange={(event) => setStartStationId(event.target.value)}
          >
            <option value="">Select start station</option>
            {stations.map((station) => (
              <option key={station.stationId} value={station.stationId}>
                {station.name}
              </option>
            ))}
          </select>

          <label>End Station</label>
          <select
            value={endStationId}
            onChange={(event) => setEndStationId(event.target.value)}
          >
            <option value="">Select end station</option>
            {stations.map((station) => (
              <option key={station.stationId} value={station.stationId}>
                {station.name}
              </option>
            ))}
          </select>

          <label>Fare</label>
          <input
            type="number"
            placeholder="45"
            value={fare}
            onChange={(event) => setFare(event.target.value)}
          />

          <button className="primary full" type="submit">
            Add Route
          </button>
        </form>

        <div className="table-card">
          <table>
            <thead>
             <tr>
  <th>ID</th>
  <th>Route</th>
  <th>Start</th>
  <th>End</th>
  <th>Fare</th>
  <th>Action</th>
</tr>
            </thead>

            <tbody>
              {routes.map((route) => (
                <tr key={route.routeId}>
  <td>{route.routeId}</td>
  <td>{route.name}</td>
  <td>{route.startStation?.name}</td>
  <td>{route.endStation?.name}</td>
  <td>₹{route.fare}</td>
  <td>
    <button
      className="delete-btn"
      onClick={() => deleteRoute(route.routeId)}
    >
      Delete
    </button>
  </td>
</tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
function ManageUsers() {
  return (
    <main className="dashboard">
      <PageTitle title="Manage Users" text="View registered passengers and admins." />

      <DataTable
        columns={["ID", "Name", "Email", "Role"]}
        rows={[
          ["1", "Admin User", "admin@example.com", "ADMIN"],
          ["2", "Passenger User", "user@example.com", "USER"],
        ]}
      />
    </main>
  );
}

function PageTitle({ title, text }) {
  return (
    <div className="page-title">
      <h1>{title}</h1>
      <p>{text}</p>
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="stat-card">
      <p>{title}</p>
      <h2>{value}</h2>
    </div>
  );
}

function DataTable({ columns, rows }) {
  return (
    <div className="table-card">
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column}>{column}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;