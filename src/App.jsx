import React from 'react'
import Navbar from './components/Navbar'
import Header from './components/Header'
// import SearchBar from './components/SearchBar'
import JobCard from './components/JobCatd'
import JobList from './components/JobList'
import SearchBar from './components/SearchBar'


export default function App() {
  return (
    <div>
      <Navbar/>
      <Header/>
      {/* <SearchBar/> */}
      {/* <JobCard/> */}
      
      <JobList/>
    </div>
  )
}
