import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './compontent/Header'
import React from 'react'
import Out from './compontent/Out'
import Home from './compontent/Home'
import Course from './compontent/Course'
import Notes from './compontent/Notes'
import Login from './compontent/login'
import dashboard from './compontent/Dashborad'
import Membership from './compontent/Membership'
import Footer from './compontent/Footer'
import{ createBrowserRouter, RouterProvider} from'react-router-dom'

function App() {
  
  const router=createBrowserRouter([{
    path:'/',
    element:<Out/>,
    children:[{
      path:'/header',
      elememt:<Header/>
    },
    {
          index: true,
          element: <Home />
        },{
      path:'/home',
      element:<Home/>
    },{
      path:'/course',
      element:<Course/>
    },{
      path:'/Notes',
      element:<Notes/>
    },{
      path:'/Membership',
      element:<Membership/>
    },{
      path:'/login',
      element:<Login/>
    },{
      path:'/dashboard',
      elememt:<dashborad/>
    }

  ]


  }])
   return <RouterProvider router={router}/>

}

export default App
