import React from 'react'
import './Loading.css'
export default function Loading() {
  return (
    <div className='bg-bgBody flex items-center justify-center min-h-screen text-colorText'>
        <div className="flex flex-col items-center space-y-4">
        
        <div className="w-16 h-16 border-4 border-t-blue-500 border-colorBorder rounded-full animate-spin-custom"></div>

        <div className="text-lg font-semibold">در حال بارگذاری...</div>
    </div>
    </div>
  )
}
