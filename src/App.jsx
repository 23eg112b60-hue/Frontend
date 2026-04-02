import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import ViewSkills from "./pages/ViewSkills";
import Chat from "./pages/Chat";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <BrowserRouter>

      {/* Top Menu */}
      <Navbar />

      {/* Pages */}
      <Routes>
        <Route path="/" element={<Home />} />           {/* Home Page */}
        <Route path="/skills" element={<ViewSkills />} /> {/* Skills Page */}
        <Route path="/chat" element={<Chat />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;