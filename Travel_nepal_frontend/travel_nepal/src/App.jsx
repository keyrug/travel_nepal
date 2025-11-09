// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import PlaceDetails from "./pages/PlaceDetails";
// import AttractionDetails from "./pages/AttractionDetails";
// import AdminLogin from "./pages/AdminLogin";
// import ProtectedRoute from "./components/ProtectedRoute";
// import AdminDashboard from "./pages/AdminDashboard";
// import AdminRegister from "./pages/AdminRegister";

// const App = () => {
//   return (
//     <Router>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/place/:id" element={<PlaceDetails />} />
//         <Route path="/attraction/:id" element={<AttractionDetails />} />
//         <Route path="/admin/login" element={<AdminLogin />} />
//         <Route path="/admin/register" element={<AdminRegister />} />
//         <Route
//           path="/admin/dashboard"
//           element={
//             <ProtectedRoute>
//               <AdminDashboard />
//             </ProtectedRoute>
//           }
//         />
//       </Routes>
//     </Router>
//   );
// };

// export default App;

import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PlaceDetails from "./pages/PlaceDetails";
import AttractionDetails from "./pages/AttractionDetails";
import AdminLogin from "./pages/AdminLogin";
import AdminRegister from "./pages/AdminRegister";
import AdminDashboard from "./pages/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Places from "./pages/Places";
import Attractions from "./pages/Attractions";
import ListDashboard from "./pages/ListDashboard";
import EditAttraction from "./pages/adminEdit/EditAttraction";
import EditHotel from "./pages/adminEdit/EditHotel";
import EditPlace from "./pages/adminEdit/EditPlace";
import ScrollToTop from "./components/ScrollToTop";

const App = () => {
  return (
    <>
      <Navbar />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/places" element={<Places />} />
        <Route path="/attractions" element={<Attractions />} />
        <Route path="/place/:id" element={<PlaceDetails />} />
        <Route path="/attraction/:id" element={<AttractionDetails />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/register" element={<AdminRegister />} />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/list"
          element={
            <ProtectedRoute>
              <ListDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/places/edit/:id"
          element={
            <ProtectedRoute>
              <EditPlace />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/hotels/edit/:id"
          element={
            <ProtectedRoute>
              <EditHotel />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/attractions/edit/:id"
          element={
            <ProtectedRoute>
              <EditAttraction />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
};

export default App;
