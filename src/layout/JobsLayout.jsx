import React from 'react';
import { Outlet } from 'react-router-dom';


const JobsLayout = () => {
  return (
    <div className="jobslayout-container">
        <h1>Job Openings</h1>
        <p>List of the current job openings at BMW</p>
        <div className="outlet-wrapper">
          <Outlet/>
        </div>
    </div>
  )
}

export default JobsLayout;
