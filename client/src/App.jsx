import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Campaigns from "./pages/Campaigns";
import CreatePost from "./pages/CreatePost";
import Analytics from "./pages/Analytics";
import Profile from "./pages/Profile";
import Landing from "./pages/Landing";

import MainLayout from "./layout/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Dashboard />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/campaigns"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Campaigns />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/create-post"
          element={
            <ProtectedRoute>
              <MainLayout>
                <CreatePost />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/analytics"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Analytics />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Profile />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        {/* Catch All */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;



// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import Dashboard from "./pages/Dashboard";
// import Campaigns from "./pages/Campaigns";
// import CreatePost from "./pages/CreatePost";
// import Analytics from "./pages/Analytics";
// import Profile from "./pages/Profile";
// import Landing from "./pages/Landing";

// import MainLayout from "./layout/MainLayout";

// function App() {
//   const token = localStorage.getItem("token");

//   return (
//     <BrowserRouter>
//       <Routes>

//         {/* Public Routes */}
//         <Route path="/" element={<Landing />} />
//         <Route path="/login" element={token ? <Navigate to="/dashboard" /> : <Login />} />
//         <Route path="/register" element={<Register />} />

//         {/* Protected Routes */}
//         <Route
//           path="/dashboard"
//           element={
//             token ? (
//               <MainLayout>
//                 <Dashboard />
//               </MainLayout>
//             ) : (
//               <Navigate to="/login" />
//             )
//           }
//         />

//         <Route
//           path="/campaigns"
//           element={
//             token ? (
//               <MainLayout>
//                 <Campaigns />
//               </MainLayout>
//             ) : (
//               <Navigate to="/login" />
//             )
//           }
//         />

//         <Route
//           path="/create-post"
//           element={
//             token ? (
//               <MainLayout>
//                 <CreatePost />
//               </MainLayout>
//             ) : (
//               <Navigate to="/login" />
//             )
//           }
//         />

//         <Route
//           path="/analytics"
//           element={
//             token ? (
//               <MainLayout>
//                 <Analytics />
//               </MainLayout>
//             ) : (
//               <Navigate to="/login" />
//             )
//           }
//         />

//         <Route
//           path="/profile"
//           element={
//             token ? (
//               <MainLayout>
//                 <Profile />
//               </MainLayout>
//             ) : (
//               <Navigate to="/login" />
//             )
//           }
//         />

//         {/* Catch All */}
//         <Route path="*" element={<Navigate to="/" />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;