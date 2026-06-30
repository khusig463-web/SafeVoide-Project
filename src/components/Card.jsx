// import { useNavigate } from "react-router-dom";

// function Card({ title, icon, route, color }) {
//   const navigate = useNavigate();

//   return (
//     <div
//       onClick={() => navigate(route)}
//       style={{
//         width: "80%",
//         maxWidth: "400px",
//         padding: "20px",
//         borderRadius: "15px",
//         background: "white",
//         borderLeft: `10px solid ${color}`,
//         boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
//         cursor: "pointer",
//         transition: "0.3s",
//       }}
//       onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
//       onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
//     >
//       <h2 style={{ margin: 0 }}>
//         {icon} {title}
//       </h2>
//     </div>
//   );
// }

// export default Card;








import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css'; // CSS link kari

function Card({ title, description, icon, linkTo, bgClass }) {
  return (
    <Link to={linkTo} className={`custom-card ${bgClass}`}>
      <div>
        <div className="card-icon">{icon}</div>
        <h3 className="card-title">{title}</h3>
        <p className="card-desc">{description}</p>
      </div>
      <div className="card-link">Open Module →</div>
    </Link>
  );
}

export default Card;