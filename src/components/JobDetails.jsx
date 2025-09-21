import React from 'react';
import { useLoaderData } from 'react-router-dom';

const JobDetails = () => {
  const jobDetails = useLoaderData();

  return (
    <div className='job'>
      <p><b>Job Tittle:</b>{jobDetails.title}</p>
       <p><b>Job department:</b>{jobDetails.department}</p>
        <p><b>Job Location:</b>{jobDetails.location}</p>
         <p><b>Job Time:</b>{jobDetails.type}</p>
   
          <p><b>Job  description:</b>{jobDetails. description}</p>
          
          <button className='float' onClick={() => alert(`You applied for ${jobDetails.title}`)}>Apply now</button>
      
    </div>
  );
};

export default JobDetails;
export const jobDetailsLoader = async ({ params }) => {
  const res = await fetch(`http://localhost:5000/jobs/${params.id}`);
  if (!res.ok) throw new Response("Job not found", { status: res.status });
  return res.json();
};

