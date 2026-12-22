import React from 'react'
import './App.css'
import { useRoutes } from 'react-router'
import routes from './routes'
import Sidebar from './Components/Sidebar/Sidebar'
import Header from './Components/Header/Header'
import { ThemeProvider } from './Contexts/ThemeContext'
import { ProfileProvider } from './Contexts/ProfileContext'
export default function App() {
  let Router = useRoutes(routes)
  return (
    <ThemeProvider>
      <ProfileProvider>
        <div className='flex flex-col min-h-screen bg-bgBody text-colorText'>
          <Header />
          <div className='flex flex-1 relative'>
            <Sidebar />
            <main className='flex-1 min-w-0 bg-bgBody'>
              {Router}
            </main>
          </div>
        </div>
      </ProfileProvider>
    </ThemeProvider>
  )
}
