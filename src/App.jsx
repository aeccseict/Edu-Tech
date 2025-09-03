import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Offers from "../pages/Offers";
import Creators from "../pages/Creators";

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/creators" element={<Creators />} />
      </Routes>
    </div>
  );
}

export default App;
