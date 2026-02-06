import React from 'react'
import Home from './page/Home';
import { Routes, Route } from 'react-router-dom'
import JobDetails from './component/JobDetails';
import Navbar from './component/Navbar';
import Footer from './component/Footer';

const App = () => {
  return (
    <div>
            <Navbar />

       <Routes>
     <Route path="/" element={<Home />} />
        <Route path = "/job/:id" element={<JobDetails />} />
        </Routes>
        <Footer />
    </div>
  )
}

export default App