import React, { useContext, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router'
import { BiClipboard, BiPlusCircle, BiUser } from 'react-icons/bi'
import { FiSettings } from 'react-icons/fi'
import { MdAddBox, MdDashboard, MdDiscount, MdInventory, MdKeyboardArrowDown, MdKeyboardArrowUp, MdShoppingCart } from 'react-icons/md'
import { CiViewList } from 'react-icons/ci'
import { GiPresent } from 'react-icons/gi'
import './SideBar.css'
import { ThemeContext } from '../../Contexts/ThemeContext'
import { ProfileContext } from '../../Contexts/ProfileContext'
import PersonRounded from '@mui/icons-material/PersonRounded'
import WorkOutlineRounded from '@mui/icons-material/WorkOutlineRounded'

// مدت زمانی که بعد از آخرین کلید فشرده شده صبر می‌کنیم تا سایدبار فیلتر شود
const SEARCH_DELAY = 2000

const menuItems = [
  {
    id: 'dashboard',
    title: 'داشبورد',
    icon: MdDashboard,
    path: '/',
    titleClass: 'text-sm',
  },
  {
    id: 'product',
    title: 'محصولات',
    icon: MdInventory,
    children: [
      { title: 'لیست محصولات', icon: CiViewList, path: '/product' },
      { title: 'افزودن محصول جدید', icon: MdAddBox, path: '/product/new' },
    ],
  },
  {
    id: 'orders',
    title: 'سفارشات',
    icon: MdShoppingCart,
    children: [
      { title: 'لیست سفارشات', icon: BiClipboard, path: '/orders' },
    ],
  },
  {
    id: 'discount-code',
    title: 'کدتخفیف',
    icon: MdDiscount,
    size: 14,
    children: [
      { title: 'لیست کد های تخفیف', icon: GiPresent, path: '/discounts', size: 14 },
      { title: 'افزودن کد تخفیف', icon: BiPlusCircle, path: '/discounts/new', size: 14 },
    ],
  },
  {
    id: 'settings',
    title: 'تنظیمات',
    icon: FiSettings,
    path: '/settings',
  },
  {
    id: 'profile',
    title: 'پروفایل',
    icon: BiUser,
    path: '/profile',
  },
]

// یکسان‌سازی حروف عربی/فارسی و حذف نیم‌فاصله برای جستجوی دقیق‌تر
const normalizeText = (text = '') =>
  text
    .toLowerCase()
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/\u200c/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

const matchesSearch = (title, query) => {
  const normalizedQuery = normalizeText(query)
  if (!normalizedQuery) return true

  const normalizedTitle = normalizeText(title)
  // مقایسه هم با فاصله و هم بدون فاصله (مثلاً «کد تخفیف» و «کدتخفیف»)
  return (
    normalizedTitle.includes(normalizedQuery) ||
    normalizedTitle.replace(/ /g, '').includes(normalizedQuery.replace(/ /g, ''))
  )
}

export default function Sidebar() {
  const { isSidebarOpen, sidebarHandler } = useContext(ThemeContext)
  const { profile } = useContext(ProfileContext)
  const [isShowDropDown, setIsShowDropDown] = useState(null)
  // مقدار داخل اینپوت جستجو
  const [searchQuery, setSearchQuery] = useState('')
  // مقداری که بعد از تمام شدن تایمر 5 ثانیه‌ای روی منو اعمال می‌شود
  const [appliedSearch, setAppliedSearch] = useState('')
  // نمایش لودینگ هنگام تایپ تا زمان اعمال جستجو
  const [isSearching, setIsSearching] = useState(false)

  const showDropDown = (itemID) => {
    if (itemID == null) {
      setIsShowDropDown(null)
    }
    else if (itemID == isShowDropDown) {
      setIsShowDropDown(null)
    }
    else {

      setIsShowDropDown(itemID)
    }
  }

  const handleSearchChange = (event) => {
    const value = event.target.value
    setSearchQuery(value)

    // اگر کاربر فیلد را خالی کند، لودینگ نمایش داده نمی‌شود و منو بلافاصله به حالت اول برمی‌گردد
    if (!value.trim()) {
      setAppliedSearch('')
      setIsSearching(false)
    } else {
      setIsSearching(true)
    }
  }

  useEffect(() => {
    const trimmedQuery = searchQuery.trim()
    if (!trimmedQuery) return

    // هر بار که کاربر تایپ می‌کند تایمر قبلی لغو و تایمر جدید 5 ثانیه‌ای شروع می‌شود
    const timeoutId = setTimeout(() => {
      setAppliedSearch(trimmedQuery)
      setIsSearching(false)
    }, SEARCH_DELAY)

    return () => clearTimeout(timeoutId)
  }, [searchQuery])

  const isFiltering = appliedSearch.trim().length > 0

  const filteredMenu = useMemo(() => {
    if (!isFiltering) return menuItems

    return menuItems.reduce((result, item) => {
      if (item.children) {
        const groupMatches = matchesSearch(item.title, appliedSearch)
        const matchingChildren = groupMatches
          ? item.children
          : item.children.filter((child) => matchesSearch(child.title, appliedSearch))

        if (groupMatches || matchingChildren.length > 0) {
          result.push({ ...item, children: matchingChildren })
        }
        return result
      }

      if (matchesSearch(item.title, appliedSearch)) {
        result.push(item)
      }
      return result
    }, [])
  }, [appliedSearch, isFiltering])

  return (
    <>
      {/* لایه تاریک پشت منو در موبایل؛ با کلیک روی آن منو بسته می‌شود */}
      {isSidebarOpen && (
        <div
          className='fixed inset-0 top-24 bg-black/50 z-20 md:hidden'
          onClick={sidebarHandler}
          aria-hidden='true'
        ></div>
      )}
      <div className={`${isSidebarOpen ? "flex" : "hidden"} fixed md:sticky top-24 md:top-16 right-0 z-30 flex-col w-full max-w-[230px] shrink-0 h-[calc(100vh-6rem)] md:h-[calc(100vh-4rem)] bg-[#222d32] text-white`}>
        <div
          className='flex flex-col h-full overflow-y-auto hide-scrollbar '
          onClick={(e) => {
            // در موبایل بعد از کلیک روی هر لینک، منو بسته شود
            if (window.innerWidth < 768 && e.target.closest('a')) sidebarHandler();
          }}
        >
        {/* کارت کاربر: تصویر، نام و سمت او؛ با کلیک به صفحه پروفایل می‌رود */}
        <Link
          to='/profile'
          title='مشاهده پروفایل'
          className='group flex gap-3 p-3 items-center hover:bg-[#1a2226] transition-colors duration-150'
        >
          {profile.avatar ? (
            <img
              src={profile.avatar}
              alt={profile.fullName || 'تصویر پروفایل'}
              className='w-12 h-12 rounded-full object-cover shrink-0 ring-2 ring-white/10 group-hover:ring-primary transition duration-150'
            />
          ) : (
            <span className='w-12 h-12 rounded-full bg-[#374850] text-gray-300 flex items-center justify-center shrink-0 ring-2 ring-white/10 group-hover:ring-primary transition duration-150'>
              <PersonRounded sx={{ fontSize: 26 }} />
            </span>
          )}
          <div className='flex flex-col gap-1 min-w-0'>
            <h5 className='text-sm font-semibold truncate text-white'>{profile.fullName || 'کاربر'}</h5>
            <span className='inline-flex items-center gap-1 text-xs text-gray-400 truncate'>
              <WorkOutlineRounded sx={{ fontSize: 14 }} className='text-primary shrink-0' />
              <span className='truncate'>{profile.role || 'بدون سمت'}</span>
            </span>
          </div>
        </Link>
        <form
          className={`input-icon relative p-3 ${isSearching ? 'input-icon-loading' : ''}`}
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder='جستجو'
            aria-label='جستجو در منو'
            aria-busy={isSearching}
            className='text-xs p-2 rounded-sm w-full bg-[#374850] pl-6'
          />
          {/* لودینگ هنگام تایپ؛ بعد از 5 ثانیه بدون تایپ، جستجو اعمال و لودینگ مخفی می‌شود */}
          {isSearching && (
            <span
              role='status'
              aria-label='در حال جستجو'
              className='absolute top-5 left-[21px] -translate-y-1/2 w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin'
            ></span>
          )}
          {isSearching && (
            <span className='mt-1 block text-[10px] text-gray-400' aria-live='polite'>
              در حال جستجو...
            </span>
          )}
        </form>
        <h5 className='bg-[#1a2226] text-[#4b646f] py-2 px-4'>منو</h5>
        <ul className='list-none'>
          {filteredMenu.map((item) => {
            const Icon = item.icon

            if (item.children) {
              // هنگام جستجو، گروه‌های دارای نتیجه به صورت خودکار باز می‌مانند
              const isOpen = isFiltering || isShowDropDown === item.id

              return (
                <li key={item.id} className='flex flex-col items-center w-full'>
                  <button
                    type='button'
                    className='w-full flex items-center py-3 pr-4 pl-2 hover:bg-[#1a2226] cursor-pointer'
                    onClick={() => {
                      if (!isFiltering) showDropDown(item.id)
                    }}
                    aria-expanded={isOpen}
                  >
                    <div className='flex gap-1 items-center'>
                      <Icon size={item.size || 16} />
                      <span className={`text-sm text-gray-400`}>{item.title}</span>
                    </div>
                    {isOpen ? (
                      <MdKeyboardArrowUp size={18} className='mr-auto' />
                    ) : (
                      <MdKeyboardArrowDown size={18} className='mr-auto' />
                    )}
                  </button>
                  <ul className={`list-none w-full bg-gray-800 ${isOpen ? "block" : "hidden"}`}>
                    {item.children.map((child) => {
                      const ChildIcon = child.icon
                      return (
                        <li key={child.path} className='flex items-center w-full'>
                          <Link to={child.path} className='w-full flex items-center py-3 pr-4 pl-2 hover:bg-[#1a2226] cursor-pointer'>
                            <div className='flex gap-1 items-center'>
                              <ChildIcon size={child.size || 16} />
                              <span className='text-sm text-gray-400'>{child.title}</span>
                            </div>
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </li>
              )
            }

            return (
              <li key={item.id} className='flex items-center py-3 pr-4 pl-2 hover:bg-[#1a2226] cursor-pointer w-full'>
                <Link to={item.path} className='w-full flex items-center'>
                  <div className='flex gap-1 items-center'>
                    <Icon size={item.size || 16} />
                    <span className={item.titleClass || 'text-sm text-gray-400'}>{item.title}</span>
                  </div>
                </Link>
              </li>
            )
          })}
          {filteredMenu.length === 0 && (
            <li className='px-4 py-6 text-center text-xs text-gray-400'>
              موردی یافت نشد
            </li>
          )}
        </ul>
      </div>
    </div>
    </>
  )
}
