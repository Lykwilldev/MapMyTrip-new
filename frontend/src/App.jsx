import React from "react"
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import ProtectedRoute from "./components/ProtectedRoute"
import HomeLoggedIn from "./pages/HomeLoggedIn"

import Register from "./pages/Register"
import NotFound from "./pages/NotFound"
import MyProfile from "./pages/MyProfile"
import Footer from "./components/footer"
import Profile from "./pages/Profile"
import HomeNotLogged from "./pages/HomeNotLogged";
import Edit from "./pages/Edit"
import CreateTrip from "./pages/CreateTrip"





function Logout() {
  localStorage.clear();
  return <Navigate to="/home" />;

}

function RegisterAndLogout() {
  localStorage.clear();
  return <Register />;
}



function App() {


  return (
    <BrowserRouter>


      <Routes>
        <Route path="/" element={<ProtectedRoute> <HomeLoggedIn /> </ProtectedRoute>} />
        <Route path="/myprofile" element={<ProtectedRoute> <MyProfile /> </ProtectedRoute>} />
        <Route path="/profile/:username" element = {<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/edit-profile" element={<ProtectedRoute><Edit /></ProtectedRoute>}></Route>
        
        <Route path="/home" element={<HomeNotLogged />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/register" element={<RegisterAndLogout />} />
        <Route path="/create-trip" element={<ProtectedRoute><CreateTrip /></ProtectedRoute>}></Route>
        <Route path="*" element={<NotFound />}></Route>

      </Routes>
      <Footer />



    </BrowserRouter>


  )
}

export default App;
