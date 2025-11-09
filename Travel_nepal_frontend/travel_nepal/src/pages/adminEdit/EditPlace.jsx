import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../api";
import { getToken } from "../../auth";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const EditPlace = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const quillRef = useRef(null);
  const [place, setPlace] = useState(null);
  const [loading, setLoading] = useState(true);
  const headers = { Authorization: `Bearer ${getToken()}` };

  useEffect(() => {
    API.get(`/places/${id}`, { headers })
      .then((res) => setPlace(res.data))
      .catch((err) => console.error("❌ Error loading place:", err))
      .finally(() => setLoading(false));
  }, [id]);

  const handleUpdate = async () => {
    await API.put(`/places/${id}`, place, { headers });
    alert("Place updated");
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
  if (!place) return <p>Place not found</p>;

  return (
    <div className="edit-page">
      <h2>Edit Place</h2>
      <input
        value={place.name}
        onChange={(e) => setPlace({ ...place, name: e.target.value })}
      />
      <ReactQuill
        value={place.description || ""}
        onChange={(val) => setPlace({ ...place, description: val })}
        modules={getModules(quillRef)}
        forwardedRef={quillRef}
      />
      <input
        value={place.image || ""}
        onChange={(e) => setPlace({ ...place, image: e.target.value })}
      />
      <button onClick={handleUpdate}>Update</button>
    </div>
  );
};

export default EditPlace;
