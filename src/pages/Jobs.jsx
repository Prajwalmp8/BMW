import React from 'react';
import { Link, useLoaderData } from 'react-router-dom';


const Jobs = () => {
    const jobsdata = useLoaderData();
    return (
      <div className="jobs-container">
        {jobsdata.map((job) => (
          <Link key={job.id} to={`/jobs/${job.id}`}>
            <h3>{job.title}</h3>
            <h4>{job.department}</h4>
            <p><strong>Location:</strong> {job.location}</p>
            <p><strong>Type:</strong> {job.type}</p>
            <p>{job.description}</p>
          </Link>
        ))}
      </div>
    );
};

export default Jobs;

// Loader
export const jobsLoader = async () => {
    const res = await fetch("http://localhost:5000/jobs");
    return res.json();
};
