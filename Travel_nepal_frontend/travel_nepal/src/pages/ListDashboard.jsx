import React, { useEffect, useState } from "react";
import API from "../api";
import { getToken } from "../auth";
import { useNavigate } from "react-router-dom";
import "../styles/ListDashboard.css";

const ListDashboard = () => {
  const [type, setType] = useState("places");
  const [items, setItems] = useState([]);
  const [filterOptions, setFilterOptions] = useState([]);
  const [filterId, setFilterId] = useState("");
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const headers = { Authorization: `Bearer ${getToken()}` };

  const fetchItems = async () => {
    setLoading(true);
    try {
      const params = { page, search: query };
      if (type === "attractions" && filterId) params.place = filterId;
      if (type === "hotels" && filterId) params.attraction = filterId;

      const res = await API.get(`/${type}`, { params, headers });
      const data = Array.isArray(res.data)
        ? { items: res.data, totalPages: 1 }
        : res.data;

      setItems(data.items || []);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchFilterOptions = async () => {
    try {
      if (type === "attractions") {
        const res = await API.get("/places");
        setFilterOptions(res.data);
      } else if (type === "hotels") {
        const res = await API.get("/attractions");
        setFilterOptions(res.data);
      } else {
        setFilterOptions([]);
      }
    } catch (err) {
      console.error("Filter fetch error:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this item?")) return;
    try {
      await API.delete(`/${type}/${id}`, { headers });
      fetchItems();
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  useEffect(() => {
    fetchFilterOptions();
    setFilterId("");
    setQuery("");
    setSearch("");
    setPage(1);
  }, [type]);

  useEffect(() => {
    fetchItems();
  }, [type, page, query, filterId]);

  return (
    <div className="list-dashboard">
      <h2>Admin: Manage {type.charAt(0).toUpperCase() + type.slice(1)}</h2>

      <div className="controls">
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="places">Places</option>
          <option value="attractions">Attractions</option>
          <option value="hotels">Hotels</option>
        </select>

        {filterOptions.length > 0 && (
          <select
            value={filterId}
            onChange={(e) => setFilterId(e.target.value)}
          >
            <option value="">
              All {type === "attractions" ? "Places" : "Attractions"}
            </option>
            {filterOptions.map((opt) => (
              <option key={opt._id} value={opt._id}>
                {opt.name}
              </option>
            ))}
          </select>
        )}

        <input
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && setQuery(search)}
        />
        <button onClick={() => setQuery(search)}>Search</button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <div className="grid">
            {items.map((item) => (
              <div className="card" key={item._id}>
                <img
                  src={item.image || item.thumbnail}
                  alt={item.name}
                  className="card-image"
                />
                <h3>{item.name}</h3>
                <p>{item.location || "—"}</p>
                <div className="card-actions">
                  <button
                    onClick={() => navigate(`/admin/${type}/edit/${item._id}`)}
                  >
                    Edit
                  </button>
                  <button
                    className="delete"
                    onClick={() => handleDelete(item._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="pagination">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i + 1}
                className={page === i + 1 ? "active" : ""}
                onClick={() => setPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ListDashboard;
