import React from 'react'
// import dayjs from "dayjs"
// function JobCard() {
//     const skills=["JavaScript","React","Nodejs"];
//     const date1=dayjs(Date.now());
//     const diffInDays=date1.diff('2026-1-10','day')
//   return (
//     <div className='mx-40 mb-4'>
//       <div className='flex justify-between items-center px-6 py-4 bg-[#fffffff1] rounded-md border border-[#000000da] shadow-lg hover:bg-[#ffffffc2]  hover:scale-102'>
//         <div className='flex flex-col items-start gap-3'>
//             <h1 className='text-lg font-semibold'>Frontend Developer</h1>
//             <p>Full Time &#x2022; Fresher &#x2022; In-Office</p>
//             <div className="flex items-center gap-2">
//                 {skills.map((skill)=>(
//                     <p key={skill} className='text-gray-500 py-1 px-2 rounded-md border border-black'>{skill}</p>
//                 ))}
//             </div>
//         </div>
//         <div className='flex items-center gap-4'>
//             <p className='text-gray-500'>Posted {diffInDays} days ago</p>
//             <button className=' px-10 py-3 bg-[#060606] hover:bg-[#060606d1] font-bold text-white rounded-md'>Apply</button>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default JobCard
import dayjs from "dayjs";

function JobCard({ job }) {
  const diffInDays = dayjs().diff(dayjs(job.publication_date), "day");

  return (
    <div className="mx-40 mb-4">
      <div className="flex justify-between items-center px-6 py-4 bg-[#fffffff1] rounded-md border border-[#000000da] shadow-lg hover:bg-[#ffffffc2] hover:scale-102 transition">
        
        <div className="flex flex-col items-start gap-3">
          <h1 className="text-lg font-semibold">{job.title}</h1>

          <p>
            {job.job_type} &#x2022; {job.category} &#x2022;{" "}
            {job.candidate_required_location}
          </p>

          <div className="flex items-center gap-2 flex-wrap">
            {job.tags.slice(0, 4).map((skill) => (
              <p
                key={skill}
                className="text-gray-500 py-1 px-2 rounded-md border border-black text-sm"
              >
                {skill}
              </p>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <p className="text-gray-500">
            Posted {diffInDays} days ago
          </p>

          <a
            href={job.url}
            target="_blank"
            rel="noreferrer"
          >
            <button className="px-10 py-3 bg-[#060606] hover:bg-[#060606d1] font-bold text-white rounded-md">
              Apply
            </button>
          </a>
        </div>
      </div>
    </div>
  );
}

export default JobCard;
