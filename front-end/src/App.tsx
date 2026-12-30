import { BrowserRouter, Route, Routes } from "react-router";
import { HomePage } from "./home/home.page";
import "./index.css";
import { Details } from "./details/details.page";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/:id" element={<Details />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
