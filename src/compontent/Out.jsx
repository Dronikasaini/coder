import React from 'react'
import{Outlet} from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
function Out() {
  return (
    <div>
        <Header/>
        <Outlet/>
        <footer/>
    </div>
  )
}

export default Out