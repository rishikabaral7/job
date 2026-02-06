import React from "react";
import { MapPinIcon } from "@heroicons/react/24/solid";
import { Link } from "react-router-dom";


const JobCard = ({ job }) => {
  return (
    <Link to={`/job/${job.id}`}>
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-300">
      <div className="flex items-center mb-4">
        <img
          src={job.companyLogo} 
          alt={job.company}
          className="w-12 h-12 mr-4 object-contain"
        />
        <div>
          <h2 className="text-lg font-bold">{job.title}</h2>
          <p className="text-[var(--color-para)] font-medium">{job.company} · <span className="text-[var(--color-para)] text-sm">{job.type}</span></p>
          <p className="flex items-center text-sm text-gray-500 mt-1">
  <MapPinIcon className="h-4 w-4 mr-1 text-gray-400" />
  {job.location}
</p>
        </div>
      </div>

      <p className="text-[var(--color-para)] text-sm mb-4">{job.description}</p>

      <div className="flex flex-wrap gap-2">
        <button className="bg-gray-300 text-[var(--color-secondary)] text-sm px-3 py-1 rounded hover:bg-gray-400 transition">
          Apply Now
        </button>
        <button className="bg-gray-300 text-[var(--color-secondary)] text-sm px-3 py-1 rounded hover:bg-gray-400 transition">
          {job.type}
        </button>
        <button className="bg-gray-300 text-[var(--color-secondary)] text-sm px-3 py-1 rounded hover:bg-gray-400 transition">
          {job.category}
        </button>
      </div>
    </div>
    </Link>
  );
};

export default JobCard;
