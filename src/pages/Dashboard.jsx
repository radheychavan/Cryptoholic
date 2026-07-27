import { useEffect, useState } from "react";
import "../App.css";
import SearchBar from "../components/SearchBar";
import CryptoCard from "../components/CryptoCard";
import logo from "../assets/logo.jpeg";

function Dashboard() {
  const [coins, setCoins] = useState([]);
  const [filteredCoins, setFilteredCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const [user, setUser] = useState(null);

  const fetchUser = async () => {
    try {
      const response = await fetch(
        "http://localhost:3000/api/user/profile",
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );

      const data = await response.json();
      setUser(data);
    } catch (err) {
      console.error("User fetch error:", err);
    }
  };

const fetchCoins = async () => {
  try {
    setLoading(true);
    setError("");

    const response = await fetch("http://localhost:3000/api/coins");

    const data = await response.json();

    console.log("COINS RESPONSE:", data);

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch crypto data");
    }

    if (!Array.isArray(data)) {
      throw new Error("Backend did not return an array.");
    }

    setCoins(data);
    setFilteredCoins(data);
  } catch (err) {
    console.error(err);
    setError(err.message);
    setCoins([]);
    setFilteredCoins([]);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchCoins();
    fetchUser();
  }, []);

  useEffect(() => {
    const result = coins.filter(
      (coin) =>
        coin.name.toLowerCase().includes(search.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(search.toLowerCase())
    );

    setFilteredCoins(result);
  }, [search, coins]);
console.log(filteredCoins);
console.log(Array.isArray(filteredCoins));
  return (
    <div className="container">
      <div className="dashboard-header">
        <div className="dashboard-user-info">
          <h2 className="dashboard-welcome">
            Welcome {user?.username || "Loading..."}
          </h2>

          <h3 className="dashboard-balance">
            RC Balance: {user?.rc_balance || "0"}
          </h3>
        </div>

        <div className="dashboard-actions">
          <button
            className="portfolio-btn"
            onClick={() => (window.location.href = "/portfolio")}
          >
            Portfolio
          </button>
          <button
            className="dashboard-action-btn"
            onClick={() => (window.location.href = "/history")}
          >
            Transaction History
          </button>

          <button
            className="logout-btn"
            onClick={() => {
              localStorage.clear();
              window.location.href = "/login";
            }}
          >
            Logout
          </button>
        </div>
      </div>

<div className="logo-container">
  <img src={logo} alt="Cryptoholic Logo" className="logo" />
</div>
      <div className="controls">
        <SearchBar search={search} setSearch={setSearch} />

        <button onClick={fetchCoins} className="refresh-btn">
          Refresh
        </button>
      </div>

      {loading && <p className="loading">Loading crypto data...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <div className="grid">
         {Array.isArray(filteredCoins) &&
  filteredCoins.map((coin) => (
            <CryptoCard key={coin.id} coin={coin} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;