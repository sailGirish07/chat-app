// import React, { useEffect, useState } from "react";
// import api from "../api";
// import { useNavigate } from "react-router-dom";
// import "../public/chat.css";

// export default function Chat() {
//   const [chats, setChats] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     api
//       .get("/chats")
//       .then((res) => setChats(res.data))
//       .catch((err) => {
//         console.error("Error while fetching chats", err);
//         if (err.response?.status === 401 || err.response?.status === 403) {
//           navigate("/login");
//         }
//       });
//   }, [navigate]);

//   const handleDelete = (id) => {
//     api
//       .delete(`/chats/${id}`)
//       .then(() => setChats((prev) => prev.filter((c) => c._id !== id)))
//       .catch((err) => console.log("Error deleting chat", err));
//   };

//   return (
//     <div className="chat-container">
//       <h1 className="chat-heading">All Chats</h1>
//       <button className="new-chat-btn" onClick={() => navigate("/newchat")}>
//         New Chat
//       </button>
//       <ul className="chat-list">
//         {chats.map((chat) => (
//           <li key={chat._id} className="chat-item">
//             <b>{chat.from}</b>
//             <p>{chat.msg}</p>
//             <p>To: {chat.to}</p>
//             {chat.createdAt && (
//               <p>
//                 <b>Sent at: {new Date(chat.createdAt).toLocaleString()}</b>
//               </p>
//             )}
//             <div className="chat-actions">
//               <button
//                 className="update-btn"
//                 onClick={() => navigate(`/update/${chat._id}`)}
//               >
//                 Update
//               </button>
//               <button
//                 className="delete-btn"
//                 onClick={() => handleDelete(chat._id)}
//               >
//                 Delete
//               </button>
//             </div>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }


import React, { useEffect, useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
import "../public/chat.css";

export default function Chat() {
  const [chats, setChats] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("/chats")
      .then((res) => setChats(res.data))
      .catch((err) => {
        console.error("Error while fetching chats", err);
        if (err.response?.status === 401 || err.response?.status === 403) {
          navigate("/login");
        }
      });
  }, [navigate]);

  const handleDelete = (id) => {
    api
      .delete(`/chats/${id}`)
      .then(() => setChats((prev) => prev.filter((c) => c._id !== id)))
      .catch((err) => console.log("Error deleting chat", err));
  };

  const handleLogout = () => {
    // remove token or user info
    localStorage.removeItem("token"); 
    // redirect to login
    navigate("/login");
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h1 className="chat-heading">All Chats</h1>
        <div>
          <button className="new-chat-btn" onClick={() => navigate("/newchat")}>
            New Chat
          </button>
        
        </div>
      </div>

      <ul className="chat-list">
        {chats.map((chat) => (
          <li key={chat._id} className="chat-item">
            <b>{chat.from}</b>
            <p>{chat.msg}</p>
            <p>To: {chat.to}</p>
            {chat.createdAt && (
              <p>
                <b>Sent at: {new Date(chat.createdAt).toLocaleString()}</b>
              </p>
            )}
            <div className="chat-actions">
              <button
                className="update-btn"
                onClick={() => navigate(`/update/${chat._id}`)}
              >
                Update
              </button>
              <button
                className="delete-btn"
                onClick={() => handleDelete(chat._id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
        <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
    </div>
  );
}

