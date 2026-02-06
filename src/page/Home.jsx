import React from 'react'
import Hero from '../component/Hero'
import JobList from '../component/JobList'
import { Routes, Route } from 'react-router-dom'
const Home = () => {
  return (
    <div>
      <Hero/>
      <Routes>
        <Route path="/" element={<JobList />} />
        </Routes>
    </div>
  )
}

export default Home