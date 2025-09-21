import React from 'react'
import Navagate from './components/Navagate'
import {Route, createBrowserRouter, createRoutesFromElements, RouterProvider, } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Product from './pages/Product'
import Rootlayout from './layout/Rootlayout'
import Login from './pages/Login'
import Register from './pages/Register'
import Pagenofound from './components/Pagenofound'
import JobsLayout from './layout/JobsLayout'
import Jobs, { jobsLoader } from './pages/Jobs'
import JobDetails, { jobDetailsLoader } from './components/JobDetails'
import ContxeLayout from './layout/ContxeLayout'
import Contxetinfo from './components/Contxetinfo'
import Contxetfrom from './components/Contxetfrom'





const App = () => {
  const router=createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<Rootlayout/>}>
         <Route index element={<Home />}/>
        
        <Route path='Contxet' element={<ContxeLayout />}>
        <Route path='info' element={<Contxetinfo/>}/>
         <Route path='from' element={<Contxetfrom/>}/>
        </Route>

        <Route path='about' element={<About />}/>
        <Route path='product' element={<Product />}/>
        <Route path='Login' element={<Login/>}/>
        <Route path='Register' element={<Register/>}/>
        <Route path='Jobs' element={<JobsLayout/>}>
        <Route index element={<Jobs/>} loader={jobsLoader}/>
        <Route path=':id' element={<JobDetails/>} loader={jobDetailsLoader}/>
        </Route>
        <Route path='*' element={<Pagenofound/>}/>
      </Route>
    )
  )
  return (
   <RouterProvider router={router}/>
    
     
  )
}

export default App
