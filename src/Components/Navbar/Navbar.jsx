import { Button } from '@heroui/react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { Link, NavLink, Outlet } from 'react-router'
import { Logo } from '../../assets/images'
import React from 'react'
function Navbar() {
    return (
        <>
            <div dir='rtl' className='fixed z-10 top-0 left-0 right-0 flex justify-around items-center bg-[#161616] py-3'>
                <div className='flex gap-1'>
                    <NavLink to='/'><img src={Logo} alt="logo-image" className='w-10' /></NavLink>
                    <div className='flex flex-col'>
                        <h2 className='m-0 text-white'>عدسة</h2>
                        <p className=' m-0 text-amber-500 text-[10px]'>عالم التصوير الفوتوغرافي</p>
                    </div>
                </div>
                <ul className='list-none flex gap-4 border-2 border-[#262626] py-1 rounded-3xl'>
                    <li className='hover:text-white duration-300 ms-1 text-[20px] text-center text-gray-500'><NavLink className={function ({ isActive }) { return isActive ? "bg-amber-600 font-extra-bold text-white px-2 py-1.5 rounded-3xl" : "" }} to="/">الرئيسه</NavLink></li>
                    <li className='hover:text-white duration-300 text-[20px] text-center text-gray-500'><NavLink className={function ({ isActive }) { return isActive ? "bg-amber-600 font-extra-bold text-white px-2 py-1.5 rounded-3xl" : "" }} to="/blog">المدونه</NavLink></li>
                    <li className='hover:text-white duration-300 me-1.5 text-[20px] text-center text-gray-500'><NavLink className={function ({ isActive }) { return isActive ? "bg-amber-600 font-extra-bold text-white px-2 py-1.5 rounded-3xl" : "" }} to="/about">من نحن</NavLink></li>
                </ul>
                <div className='flex gap-3.5 items-center'>
                    <span className='text-gray-500 p-2.5 rounded-[10px] border-[#1F1F1F] hover:text-amber-600 hover:bg-[#161616] hover:border hover:border-[#1F1F1F] hover:rounded-[10px] hover:p-2.5 duration-300 '><FontAwesomeIcon className='' icon={faMagnifyingGlass} /></span>
                    <Button className='text-[15px] text-white rounded-3xl bg-amber-600 py-2.5 px-3.5 font-extrabold'><NavLink to="/blog">ابدأ القراءة</NavLink></Button>
                </div>
            </div>
            <div>
                <Outlet />
            </div>
        </>
    )
}

export default Navbar
