import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../api";
import { getToken } from "../../auth";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const EditAttraction = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const quillRef = useRef(null);
  const [attraction, setAttraction] = useState(null);
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const headers = { Authorization: `Bearer ${getToken()}` };

  useEffect(() => {
    API.get(`/attractions/${id}`, { headers })
      .then((res) => setAttraction(res.data))
      .catch((err) => console.error("❌ Error loading attraction:", err))
      .finally(() => setLoading(false));

    API.get("/places").then((res) => setPlaces(res.data));
  }, [id]);

  const handleUpdate = async () => {
    await API.put(
      `/attractions/${id}`,
      { ...attraction, place: attraction.place._id },
      { headers }
    );
    alert("Attraction updated");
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
  if (!attraction) return <p>Attraction not found</p>;

  return (
    <div className="edit-page">
      <h2>Edit Attraction</h2>
      <input
        value={attraction.name}
        onChange={(e) => setAttraction({ ...attraction, name: e.target.value })}
      />
      <ReactQuill
        value={attraction.description || ""}
        onChange={(val) => setAttraction({ ...attraction, description: val })}
        modules={getModules(quillRef)}
        forwardedRef={quillRef}
      />
      <input
        value={attraction.location || ""}
        onChange={(e) =>
          setAttraction({ ...attraction, location: e.target.value })
        }
      />
      <input
        value={attraction.image || ""}
        onChange={(e) =>
          setAttraction({ ...attraction, image: e.target.value })
        }
      />
      <select
        value={attraction.place?._id || ""}
        onChange={(e) =>
          setAttraction({ ...attraction, place: { _id: e.target.value } })
        }
      >
        <option value="">Select Place</option>
        {places.map((p) => (
          <option key={p._id} value={p._id}>
            {p.name}
          </option>
        ))}
      </select>
      <button onClick={handleUpdate}>Update</button>
    </div>
  );
};

export default EditAttraction;
