// // import React, { useEffect, useState } from "react";
// // import "../styles/AttractionDetails.css";
// // import { useParams } from "react-router-dom";
// // import API from "../api";

// // const AttractionDetails = () => {
// //   const { id } = useParams();
// //   const [attraction, setAttraction] = useState(null);
// //   useEffect(() => {
// //     API.get(`/attractions/${id}`).then((res) => setAttraction(res.data));
// //   }, [id]);
// //   return attraction ? (
// //     <div className="attraction-details">
// //       <h2>{attraction.name}</h2>
// //       <p>{attraction.description}</p>
// //       <h3>Nearby Hotels</h3>
// //       <ul>
// //         {attraction.nearbyHotels.map((h) => (
// //           <li key={h._id}>
// //             {h.name} - {h.priceRange}
// //           </li>
// //         ))}
// //       </ul>
// //       <h3>Nearby Attractions</h3>
// //       <ul>
// //         <ul>
// //           {attraction.nearbyAttractions.map((a) => (
// //             <li key={a._id}>{a.name}</li>
// //           ))}
// //         </ul>
// //       </ul>
// //     </div>
// //   ) : (
// //     <p>Loading...</p>
// //   );
// // };

// // export default AttractionDetails;

// import React, { useEffect, useState } from "react";
// import "../styles/AttractionDetails.css";
// import { useParams, Link } from "react-router-dom";
// import API from "../api";
// import AttractionCard from "../components/AttractionCard";
// import HotelCard from "../components/HotelCard";

// const AttractionDetails = () => {
//   const { id } = useParams();
//   const [attraction, setAttraction] = useState(null);

//   useEffect(() => {
//     API.get(`/attractions/${id}`).then((res) => setAttraction(res.data));
//   }, [id]);

//   return attraction ? (
//     <div className="attraction-details">
//       <h2>{attraction.name}</h2>
//       <p>{attraction.description}</p>
//       <p>
//         <strong>Place:</strong> {attraction.place?.name}
//       </p>

//       <h3>Nearby Hotels</h3>
//       <div className="hotels">
//         {attraction.nearbyHotels?.length > 0 ? (
//           attraction.nearbyHotels.map((hotel) => (
//             <HotelCard key={hotel._id} hotel={hotel} />
//           ))
//         ) : (
//           <p>No nearby hotels found.</p>
//         )}
//       </div>

//       <h3>Nearby Attractions</h3>
//       <div className="attractions">
//         {attraction.nearbyAttractions?.length > 0 ? (
//           attraction.nearbyAttractions.map((a) => (
//             <AttractionCard key={a._id} attraction={a} />
//           ))
//         ) : (
//           <p>No nearby attractions found.</p>
//         )}
//       </div>
//     </div>
//   ) : (
//     <p>Loading...</p>
//   );
// };

// export default AttractionDetails;

import React, { useEffect, useState } from "react";
import "../styles/AttractionDetails.css";
import { useParams } from "react-router-dom";
import API from "../api";
import AttractionCard from "../components/AttractionCard";
import HotelCard from "../components/HotelCard";
import SectionDivider from "../components/SectionDivider";

const AttractionDetails = () => {
  const { id } = useParams();
  const [attraction, setAttraction] = useState(null);

  useEffect(() => {
    API.get(`/attractions/${id}`).then((res) => setAttraction(res.data));
  }, [id]);

  return attraction ? (
    <div className="attraction-details">
      <h2>{attraction.name}</h2>

      <div className="image-wrapper">
        <img
          src={attraction.image || "/no-image.png"}
          alt={attraction.name}
          className="attraction-image"
        />
      </div>

      <div
        className="rich-description"
        dangerouslySetInnerHTML={{ __html: attraction.description }}
      />
      <p className="location">
        <strong>Tole:</strong> {attraction?.location}
      </p>
      <p className="location">
        <strong>Place:</strong> {attraction.place?.name}
      </p>

      <SectionDivider />
      <h4>Nearby Hotels</h4>
      <div className="hotels">
        {attraction.nearbyHotels?.length > 0 ? (
          attraction.nearbyHotels.map((hotel) => (
            <HotelCard key={hotel._id} hotel={hotel} />
          ))
        ) : (
          <div className="else-text">No nearby hotels found.</div>
        )}
      </div>
      <SectionDivider />
      <h4>Nearby Attractions</h4>
      <div className="attractions">
        {attraction.nearbyAttractions?.length > 0 ? (
          attraction.nearbyAttractions.map((a) => (
            <AttractionCard key={a._id} attraction={a} />
          ))
        ) : (
          <div className="else-text">No nearby attractions found.</div>
        )}
      </div>
    </div>
  ) : (
    <p>Loading...</p>
  );
};

export default AttractionDetails;
