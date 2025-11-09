import React, { useState, useEffect } from "react";
import "../styles/GoToTop.css";
const GoToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggle = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", toggle);
    return () => window.removeEventListener("scroll", toggle);
  }, []);

  return visible ? (
    <button
      className="go-to-top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      ⬆ Go to Top
    </button>
  ) : null;
};

export default GoToTop;
