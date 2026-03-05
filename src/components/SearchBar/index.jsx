import React from 'react'

function SearchBar({ filters, setFilters, categories, jobTypes, locations, onSearch }) {

  return (
    <div className="flex gap-3 sm:gap-4 my-10 justify-center px-4 sm:px-6 lg:px-10 flex-wrap">

      {/* Job Role */}
      <select
        className="w-full sm:w-64 py-3 pl-4 bg-[#F2F3F5] font-semibold border border-black rounded-md"
        value={filters?.role || ""}
        onChange={(e) => setFilters({ ...filters, role: e.target.value })}
      >
        <option value="">Job Role</option>
        {categories?.map((cat) => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>

      {/* Job Type */}
      <select
        className="w-full sm:w-64 py-3 pl-4 bg-[#F2F3F5] font-semibold border border-black rounded-md"
        value={filters?.type}
        onChange={(e) => setFilters({ ...filters, type: e.target.value })}
      >
        <option value="">Job Type</option>
        {jobTypes?.map((type) => (
          <option key={type} value={type}>{type}</option>
        ))}
      </select>

      {/* Location */}
      <select
        className="w-full sm:w-64 py-3 pl-4 bg-[#F2F3F5] font-semibold border border-black rounded-md"
        value={filters?.location}
        onChange={(e) => setFilters({ ...filters, location: e.target.value })}
      >
        <option value="">Location</option>
        {locations?.map((loc) => (
          <option key={loc} value={loc}>{loc}</option>
        ))}
      </select>

      <button
        onClick={onSearch}
        className="w-full sm:w-40 py-3 bg-[#060606] hover:bg-[#060606d1] font-bold text-white rounded-md"
      >
        Search
      </button>

    </div>
  );
}

export default SearchBar;