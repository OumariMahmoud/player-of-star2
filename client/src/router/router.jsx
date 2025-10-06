// src\routes\routes.jsx
import { Routes, Route } from "react-router-dom";
import LongIn from "../components/LongIn";
import Home from "../components/Home";
import Shop from "../components/Shop";
import Setting from "../components/Setting";
import GameOfLine from "../components/GameOfLine";
import WordGame from "../components/WordGame";
const AppRoutes = () => {
  return (
      <Routes>
      {/* her get component LongIn in Long in */}
        <Route path="/" element={<LongIn/>} />
        <Route path="/home" element={<Home/>} />
        <Route path="/shop" element={<Shop/>} />
        <Route path="/setting" element={<Setting/>} />
        <Route path="/GameOfLine" element={<GameOfLine/>} />
        <Route path="/wordGame" element={<WordGame/>} />
      </Routes>
  );
};

export default AppRoutes;
