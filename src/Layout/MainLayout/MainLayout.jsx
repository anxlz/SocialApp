import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../../components/Navbar/Navbar'

export default function MainLayout() {
  return (
    <>
        <Navbar/>
      <main className='min-h-[calc(100vh-65px)] px-5'>
      <Outlet/>
      </main>
    </>
  )
}