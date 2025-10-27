// App.js
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/navbar';
import Home from './components/Home';
import Community from './components/Community';
import Donation from './components/Donation';
import Missing from './components/Missing';
import Map from './components/Map';
import Setting from './components/Setting';
import Volunteer from './components/Volunteer';
import Barter from './components/Barter';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/community" element={<Community />} />
          <Route path="/donation" element={<Donation />} />
          <Route path="/map" element={<Map />} />
          <Route path="/barter" element={<Barter />} />
          <Route path="/volunteer" element={<Volunteer />} />
          <Route path="/setting" element={<Setting />} />
          <Route path="/missing" element={<Missing />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;