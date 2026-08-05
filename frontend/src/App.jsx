import Navbar from "./components/Navbar"
import Dashboard from "./pages/Dashboard"
import AddAsset from "./pages/AddAsset"
import Assets from "./pages/Assets"
import EditAsset from "./pages/EditAsset"
import {Routes, Route} from 'react-router';

function App() {

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/assets" element={<Assets />} />
        <Route path="/add-asset" element={<AddAsset />} />
        <Route path="/assets/edit/:id" element={<EditAsset />} />
      </Routes>
    </>
  );
}

export default App