
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import SidebarMenu from './components/SidebarMenu';
import Home from './components/Home';
import Destinations from './components/Destinations';
import Login from './components/Login';
import Register from './components/Register';
import About from './components/About';
import Logout from './components/Logout';
import SearchBar from './components/SearchBar';
import SearchResults from './components/SearchResults';
import Packages from './components/Packages';
import Booking from './components/Booking';
import Maldives from './components/Maldives';
import Blog from './components/Blog';
import Paris from './components/Paris';
import Rockies from './components/Rockies';
import Crud from './components/Crud';
import ExploreNorthIndia from './components/ExploreNorthIndia';
import ExploreSouthIndia from './components/ExploreSouthIndia';

function App() {
  return (
    <Router>
      <Navbar />
      
      <SidebarMenu />
      
    
      <Routes>
        <Route path="/logout" element={<Login/>}/>
        <Route path="/" element={<Home/>} />
        <Route path="/home" element={<Home/>}/>
        <Route path="/destinations" element={<Destinations/>}/>
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/packages" element={<Packages/>}/>
        <Route path="/search" element={<SearchResults />} /> 
        <Route path="/logout" element={<Login/>}/>
        <Route path="/booking/:id" element={<Booking />} />
        <Route path="/Blog/Maldives" element={<Maldives />} />
        <Route path="/Blog/Paris" element={<Paris />} />
        <Route path="/Blog/Rockies" element={<Rockies />} />
        <Route path="/Crud" element={<Crud/>}/>
        <Route path="/ExploreNorthIndia" element={<ExploreNorthIndia/>}/>
        <Route path="/ExploreSouthIndia" element={<ExploreSouthIndia/>}/>

      
      </Routes>
    </Router>
  );
}

export default App;
