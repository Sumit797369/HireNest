import React, { useEffect, useState } from "react";
import JobCard from "../JobCatd";
import SearchBar from "../SearchBar";
// import SearchBar from './components/SearchBar'



function JobList() {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);

  const [filters, setFilters] = useState({
    role: "",
    type: "",
    location: ""
  });

  const [categories, setCategories] = useState([]);
  const [jobTypes, setJobTypes] = useState([]);
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    fetch("https://remotive.com/api/remote-jobs")
      .then(res => res.json())
      .then(data => {
        setJobs(data.jobs);
        setFilteredJobs(data.jobs);

        // unique values nikalna
        setCategories([...new Set(data.jobs.map(job => job.category))]);
        setJobTypes([...new Set(data.jobs.map(job => job.job_type))]);
        setLocations([...new Set(data.jobs.map(job => job.candidate_required_location))]);
      });
  }, []);

  const handleSearch = () => {
    let filtered = jobs;

    if (filters.role) {
      filtered = filtered.filter(job => job.category === filters.role);
    }

    if (filters.type) {
      filtered = filtered.filter(job => job.job_type === filters.type);
    }

    if (filters.location) {
      filtered = filtered.filter(job =>
        job.candidate_required_location.includes(filters.location)
      );
    }

    setFilteredJobs(filtered);
  };

  return (
    <>
      <SearchBar
        filters={filters}
        setFilters={setFilters}
        categories={categories}
        jobTypes={jobTypes}
        locations={locations}
        onSearch={handleSearch}
      />

      {filteredJobs.map(job => (
        <JobCard key={job.id} job={job} />
      ))}
    </>
  );
}

export default JobList;