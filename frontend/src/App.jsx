import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "./store/slices/authSlice.js";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";


const TempDashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <div className="flex justify-between items-center max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold" >Welcome, {user?.name}!</h1>
        <button
          onClick={() => dispatch(logout())}
          className="px-4 py-2 bg-red-600 hover:bg-red-500 rounded-lg text-sm cursor-pointer"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

function App() {


  return (
    <BrowserRouter>
       <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <TempDashboard />
            </ProtectedRoute>
          }
        />
       </Routes>
    </BrowserRouter>
  )
}

export default App
