// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import Chat from "./components/Chat";
// import NewChat from "./components/NewChat";
// import UpdateChat from "./components/UpdateChat";
// import Signup from "./components/Signup";
// import Login from "./components/Login";
// import PrivateRoute from "./PrivateRoute";
// import ForgotPassword from "./components/ForgotPassword";

// import './App.css';

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/signup" element={<Signup />} />
//         <Route path="/login" element={<Login />} />

//         <Route
//           path="/chats"
//           element={
//             <PrivateRoute>
//               <Chat />
//             </PrivateRoute>
//           }
//         />
//         <Route
//           path="/newchat"
//           element={
//             <PrivateRoute>
//               <NewChat />
//             </PrivateRoute>
//           }
//         />
//         <Route
//           path="/update/:id"
//           element={
//             <PrivateRoute>
//               <UpdateChat />
//             </PrivateRoute>
//           }
//         />
//         <Route path="/forgot-password" element={<ForgotPassword />} />

//         <Route path="/" element={<Navigate to="/login" />} />
//         <Route path="*" element={<h2>404 Not Found</h2>} />
//       </Routes>
//     </BrowserRouter>
//   );
// }


// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Chat from "./components/Chat";
import NewChat from "./components/NewChat";
import UpdateChat from "./components/UpdateChat";
import Signup from "./components/Signup";
import Login from "./components/Login";
import PrivateRoute from "./PrivateRoute";
import ForgotPassword from "./components/ForgotPassword";

import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/chats"
          element={
            <PrivateRoute>
              <Chat />
            </PrivateRoute>
          }
        />
        <Route
          path="/newchat"
          element={
            <PrivateRoute>
              <NewChat />
            </PrivateRoute>
          }
        />
        <Route
          path="/update/:id"
          element={
            <PrivateRoute>
              <UpdateChat />
            </PrivateRoute>
          }
        />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="*" element={<h2>404 Not Found</h2>} />
      </Routes>
    </BrowserRouter>
  );
}
