import React from 'react'
import dayjs from "dayjs";

function JobCard({ job }) {
  const diffInDays = dayjs().diff(dayjs(job.publication_date), "day");

  return (
    <div className="w-full max-w-5xl mx-auto mb-4">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 px-6 py-4 bg-[#fffffff1] rounded-md border border-[#000000da] shadow hover:bg-[#ffffffc2] transition">

        {/* Left Section */}
        <div className="flex flex-col gap-2 flex-1">
          <h1 className="text-lg font-semibold">{job.title}</h1>

          <p className="text-sm text-gray-700">
            {job.job_type} &#x2022; {job.category} &#x2022;{" "}
            {job.candidate_required_location}
          </p>

          <div className="flex flex-wrap gap-2">
            {job.tags.slice(0, 4).map((skill) => (
              <span
                key={skill}
                className="text-gray-500 py-1 px-2 rounded-md border border-black text-xs"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Right Section */}
        <div className="flex flex-col sm:flex-row lg:flex-row items-start sm:items-center gap-3">
          <p className="text-gray-500 text-sm">
            Posted {diffInDays} days ago
          </p>

          <a href={job.url} target="_blank" rel="noreferrer">
            <button className="px-8 py-2 bg-black hover:bg-black/80 font-bold text-white rounded-md">
              Apply
            </button>
          </a>
        </div>

      </div>
    </div>
  );
}

export default JobCard;