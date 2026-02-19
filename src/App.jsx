import { Routes, Route } from "react-router-dom";
import Login from "./Login";
import Add from "./Add";
import List from "./List";
import View from "./View";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/add" element={<Add />} />
      <Route path="/list" element={<List />} />
      <Route path="/view/:id" element={<View />} />
    </Routes>
  );
}

export default App;
