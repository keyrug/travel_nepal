// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import "../styles/PlaceDetails.css";
// import { useParams } from "react-router-dom";
// import API from "../api";
// import AttractionCard from "../components/AttractionCard";
// const PlaceDetails = () => {
//   const { id } = useParams();
//   const [place, setPlace] = useState(null);

//   //   useEffect(() => {
//   //     API.get(`/places`).then((res) => {
//   //       const found = res.data.find((p) => p._id === id);
//   //       setPlace(found);
//   //     });
//   //   }, [id]);

//   useEffect(() => {
//     API.get(`/places/${id}`).then((res) => setPlace(res.data));
//   }, [id]);

//   return place ? (
//     <div className="place-details">
//       <h2>{place.name}</h2>
//       <img src={place.image} alt={place.name} className="place-image" />
//       <div
//         className="rich-description"
//         dangerouslySetInnerHTML={{ __html: place.description }}
//       />
//       {/* <div className="attractions">
//         {place.attractions.map((a) => (
//           <Link
//             to={`/attraction/${a._id}`}
//             key={a._id}
//             className="attraction-card"
//           >
//             <h4>{a.name}</h4>
//             <p>{a.description}</p>
//           </Link>
//         ))}
//       </div> */}
//       <div className="attractions">
//         {place.attractions?.length > 0 ? (
//           place.attractions.map((a) => (
//             <AttractionCard key={a._id} attraction={a} />
//           ))
//         ) : (
//           <p>No attractions found for this place.</p>
//         )}
//       </div>
//     </div>
//   ) : (
//     <p>Loading...</p>
//   );
// };

// export default PlaceDetails;

import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "../styles/PlaceDetails.css";
import API from "../api";
import AttractionCard from "../components/AttractionCard";

const PlaceDetails = () => {
  const { id } = useParams();
  const [place, setPlace] = useState(null);

  useEffect(() => {
    API.get(`/places/${id}`).then((res) => setPlace(res.data));
  }, [id]);

  return place ? (
    <div className="place-details">
      <h2>{place.name}</h2>

      <div className="image-wrapper">
        <img
          src={place.image || "/no-image.png"}
          alt={place.name}
          className="place-image"
        />
      </div>

      <div
        className="rich-description"
        dangerouslySetInnerHTML={{ __html: place.description }}
      />

      <div className="attractions">
        {place.attractions?.length > 0 ? (
          place.attractions.map((a) => (
            <AttractionCard key={a._id} attraction={a} />
          ))
        ) : (
          <div className="else-text">No attractions found for this place.</div>
        )}
      </div>
    </div>
  ) : (
    <div className="else-text">Loading...</div>
  );
};

export default PlaceDetails;
