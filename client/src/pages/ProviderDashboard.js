// import React from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// export default function ProviderDashboard() {
//   const { currentUser } = useAuth();
//   const navigate = useNavigate(); // ✅ must be inside the component

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Provider Dashboard</h1>

//       <h2>👋 Welcome, {currentUser?.name || "Provider"}!</h2>
//       <p>You are logged in as a provider.</p>
//       <h1>Provider Dashboard</h1>


//       <h3>Quick Actions</h3>
//       <ul style={{ listStyle: "none", padding: 0 }}>
//         <li style={{ margin: "10px 0" }}>
//           <Link to="/provider/my-services">📄 My Services</Link>
//         </li>
//         <li style={{ margin: "10px 0" }}>
//           {/* ✅ Use button with navigate for Add Service */}
//           <button
//             style={{
//               padding: "6px 12px",
//               cursor: "pointer",
//               backgroundColor: "#28a745",
//               color: "white",
//               border: "none",
//               borderRadius: "4px",
//             }}
//             onClick={() => navigate("/provider/add-services")}
//           >
//             ➕ Add New Service
//           </button>
//         </li>
//         <li style={{ margin: "10px 0" }}>
//           <Link to="/provider/bookings">📅 Manage Bookings</Link>
//         </li>
//       </ul>
//     </div>
//   );
// }