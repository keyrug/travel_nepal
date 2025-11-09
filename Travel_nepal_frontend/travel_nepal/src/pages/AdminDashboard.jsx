import React, { useState, useEffect, useRef } from "react";
import API from "../api";
import { getToken } from "../auth";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import Quill from "quill";
import "../styles/AdminDashboard.css";
import { Link } from "react-router-dom";
// Register fonts
const Font = Quill.import("formats/font");
Font.whitelist = ["sans", "serif", "monospace", "roboto", "arial", "times"];
Quill.register(Font, true);

const AdminDashboard = () => {
  const placeQuillRef = useRef(null);
  const attractionQuillRef = useRef(null);
  const hotelQuillRef = useRef(null);

  const [place, setPlace] = useState({ name: "", description: "", image: "" });
  const [attraction, setAttraction] = useState({
    name: "",
    description: "",
    location: "",
    placeId: "",
    image: "",
  });
  const [hotel, setHotel] = useState({
    name: "",
    description: "",
    location: "",
    priceRange: "",
    contact: "",
    attractionId: "",
    image: "",
  });

  const [places, setPlaces] = useState([]);
  const [attractions, setAttractions] = useState([]);

  useEffect(() => {
    API.get("/places").then((res) => setPlaces(res.data));
    API.get("/attractions").then((res) => setAttractions(res.data));
  }, []);

  const headers = { Authorization: `Bearer ${getToken()}` };

  const addPlace = async () => {
    await API.post("/places", place, { headers });
    alert("Place added");
  };

  const addAttraction = async () => {
    await API.post(
      "/attractions",
      { ...attraction, place: attraction.placeId },
      { headers }
    );
    alert("Attraction added");
  };

  const addHotel = async () => {
    await API.post(
      "/hotels",
      { ...hotel, attraction: hotel.attractionId },
      { headers }
    );
    alert("Hotel added");
  };

  const imageHandler = (editorRef) => {
    const input = document.createElement("input");
    input.setAttribute("type", "file");
    input.setAttribute("accept", "image/*");
    input.click();

    input.onchange = async () => {
      const file = input.files[0];
      const formData = new FormData();
      formData.append("image", file);

      const res = await fetch("http://localhost:5000/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      const editor = editorRef.current.getEditor();
      const range = editor.getSelection();
      editor.insertEmbed(range.index, "image", data.url);
    };
  };

  const getModules = (editorRef) => ({
    toolbar: {
      container: [
        [{ font: Font.whitelist }],
        [{ header: [1, 2, 3, false] }],
        ["bold", "italic", "underline", "strike"],
        [{ color: [] }, { background: [] }],
        [{ list: "ordered" }, { list: "bullet" }],
        ["link", "image"],
        ["clean"],
      ],
      handlers: {
        image: () => imageHandler(editorRef),
      },
    },
  });

  return (
    <div className="admin-dashboard">
      <h2>Admin Dashboard</h2>

      {/* Add Place */}
      <section>
        <h3>Add Place</h3>
        <input
          placeholder="Name"
          onChange={(e) => setPlace({ ...place, name: e.target.value })}
        />
        <ReactQuill
          ref={placeQuillRef}
          value={place.description}
          onChange={(val) => setPlace({ ...place, description: val })}
          modules={getModules(placeQuillRef)}
        />
        <input
          placeholder="Image URL"
          onChange={(e) => setPlace({ ...place, image: e.target.value })}
        />
        <button onClick={addPlace}>Add Place</button>
      </section>

      {/* Add Attraction */}
      <section>
        <h3>Add Attraction</h3>
        <input
          placeholder="Name"
          onChange={(e) =>
            setAttraction({ ...attraction, name: e.target.value })
          }
        />
        <ReactQuill
          ref={attractionQuillRef}
          value={attraction.description}
          onChange={(val) => setAttraction({ ...attraction, description: val })}
          modules={getModules(attractionQuillRef)}
        />
        <input
          placeholder="Location"
          onChange={(e) =>
            setAttraction({ ...attraction, location: e.target.value })
          }
        />
        <input
          placeholder="Image URL"
          onChange={(e) =>
            setAttraction({ ...attraction, image: e.target.value })
          }
        />

        <select
          onChange={(e) =>
            setAttraction({ ...attraction, placeId: e.target.value })
          }
        >
          <option value="">Select Place</option>
          {places.map((p) => (
            <option key={p._id} value={p._id}>
              {p.name}
            </option>
          ))}
        </select>
        <button onClick={addAttraction}>Add Attraction</button>
      </section>

      {/* Add Hotel */}
      <section>
        <h3>Add Hotel</h3>
        <input
          placeholder="Name"
          onChange={(e) => setHotel({ ...hotel, name: e.target.value })}
        />
        <ReactQuill
          ref={hotelQuillRef}
          value={hotel.description}
          onChange={(val) => setHotel({ ...hotel, description: val })}
          modules={getModules(hotelQuillRef)}
        />
        <input
          placeholder="Image URL"
          onChange={(e) => setHotel({ ...hotel, image: e.target.value })}
        />
        <input
          placeholder="Location"
          onChange={(e) => setHotel({ ...hotel, location: e.target.value })}
        />
        <input
          placeholder="Price Range"
          onChange={(e) => setHotel({ ...hotel, priceRange: e.target.value })}
        />
        <input
          placeholder="Contact"
          onChange={(e) => setHotel({ ...hotel, contact: e.target.value })}
        />
        <select
          onChange={(e) => setHotel({ ...hotel, attractionId: e.target.value })}
        >
          <option value="">Select Attraction</option>
          {attractions.map((a) => (
            <option key={a._id} value={a._id}>
              {a.name}
            </option>
          ))}
        </select>
        <button onClick={addHotel}>Add Hotel</button>
      </section>

      <div>
        <Link to="/admin/list" className="list-dashboard-link">
          📋 View & Manage All Entries
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
