import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../api";
import { getToken } from "../../auth";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const EditHotel = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const quillRef = useRef(null);
  const [hotel, setHotel] = useState(null);
  const [attractions, setAttractions] = useState([]);
  const [loading, setLoading] = useState(true);
  const headers = { Authorization: `Bearer ${getToken()}` };

  useEffect(() => {
    API.get(`/hotels/${id}`, { headers })
      .then((res) => setHotel(res.data))
      .catch((err) => console.error("❌ Error loading hotel:", err))
      .finally(() => setLoading(false));

    API.get("/attractions").then((res) => setAttractions(res.data));
  }, [id]);

  const handleUpdate = async () => {
    await API.put(
      `/hotels/${id}`,
      { ...hotel, attraction: hotel.attraction._id },
      { headers }
    );
    alert("Hotel updated");
    navigate("/admin/list");
  };

  const getModules = (editorRef) => ({
    toolbar: {
      container: [
        ["bold", "italic", "underline"],
        [{ list: "ordered" }, { list: "bullet" }],
        ["link", "image"],
        ["clean"],
      ],
      handlers: {
        image: () => {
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
        },
      },
    },
  });

  if (loading) return <p>Loading...</p>;
  if (!hotel) return <p>Hotel not found</p>;

  return (
    <div className="edit-page">
      <h2>Edit Hotel</h2>
      <input
        value={hotel.name}
        onChange={(e) => setHotel({ ...hotel, name: e.target.value })}
      />
      <ReactQuill
        value={hotel.description || ""}
        onChange={(val) => setHotel({ ...hotel, description: val })}
        modules={getModules(quillRef)}
        forwardedRef={quillRef}
      />
      <input
        value={hotel.location || ""}
        onChange={(e) => setHotel({ ...hotel, location: e.target.value })}
      />
      <input
        value={hotel.priceRange || ""}
        onChange={(e) => setHotel({ ...hotel, priceRange: e.target.value })}
      />
      <input
        value={hotel.contact || ""}
        onChange={(e) => setHotel({ ...hotel, contact: e.target.value })}
      />
      <input
        value={hotel.image || ""}
        onChange={(e) => setHotel({ ...hotel, image: e.target.value })}
      />
      <select
        value={hotel.attraction?._id || ""}
        onChange={(e) =>
          setHotel({ ...hotel, attraction: { _id: e.target.value } })
        }
      >
        <option value="">Select Attraction</option>
        {attractions.map((a) => (
          <option key={a._id} value={a._id}>
            {a.name}
          </option>
        ))}
      </select>
      <button onClick={handleUpdate}>Update</button>
    </div>
  );
};

export default EditHotel;
