import React, { useContext } from 'react'
import { BiMenu } from 'react-icons/bi'
import { GrNotification } from 'react-icons/gr'
import { MdEmail } from 'react-icons/md'
import { Link } from 'react-router'
import { FiSun, FiMoon } from "react-icons/fi";
import { ThemeContext } from '../../Contexts/ThemeContext'
import { ProfileContext } from '../../Contexts/ProfileContext'
import PersonRounded from '@mui/icons-material/PersonRounded'

export default function Header() {
    const { theme, toogleTheme, sidebarHandler } = useContext(ThemeContext);
    const { profile } = useContext(ProfileContext);
    return (
        <nav className={`flex md:flex-row whitespace-nowrap text-white bg-blue-500 md:p-2 md:gap-16 w-full shrink-0 sticky top-0 z-40 flex-col`}>
            <div className=' h-12 text-center flex items-center justify-center'>
                <h1 className='md:text-xl font-semibold'> کنترل پنل مدیریت</h1>
            </div>
            <aside className='h-12 w-full flex justify-between'>
                <button className='mr-4' onClick={sidebarHandler} aria-label='باز و بسته کردن منو'>
                    <BiMenu size={22} />
                </button>
                <div className='flex items-center'>
                    <button onClick={toogleTheme}>
                        {theme == 'light' ? (
                            <FiMoon size={20} />
                        ) : (
                            <FiSun size={20} />
                        )
                        }
                    </button>
                    <Link to='/' className='relative  p-3 h-full'>
                        <span className='absolute top-1 left-2 bg-green-600 p-0.5 text-xs rounded-sm z-10'>2</span>
                        <MdEmail size={18} className='relative top-1' />
                    </Link>
                    <Link to='/' className='relative  p-3 h-full'>
                        <span className='absolute top-1 left-2 bg-yellow-400 p-0.5 text-xs rounded-sm z-10'>2</span>
                        <GrNotification size={18} className='relative top-1' />
                    </Link>
                    <Link to='/profile' title='مشاهده پروفایل' className="flex gap-2 items-center p-3 h-full ">
                        {profile.avatar ? (
                            <img src={profile.avatar} alt={profile.fullName || 'تصویر پروفایل'} className='w-8 h-8 rounded-full object-cover' />
                        ) : (
                            <span className='w-8 h-8 rounded-full bg-white/20 text-white flex items-center justify-center shrink-0'>
                                <PersonRounded sx={{ fontSize: 18 }} />
                            </span>
                        )}
                        <h5 className='hidden md:block text-sm max-w-[160px] truncate'>{profile.fullName || 'کاربر'}</h5>
                    </Link>
                </div>
            </aside>
        </nav>
    )
}
