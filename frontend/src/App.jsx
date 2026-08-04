import Navbar from "./components/Navbar"
import Dashboard from "./pages/Dashboard"
import AddAsset from "./pages/AddAsset"
import Assets from "./pages/Assets"
import {Routes, Route} from 'react-router';

function App() {

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/assets" element={<Assets />} />
        <Route path="/add-asset" element={<AddAsset />} />
      </Routes>
    </>
  );
}

export default App