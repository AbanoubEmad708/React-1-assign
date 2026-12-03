import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass, faNewspaper } from '@fortawesome/free-solid-svg-icons'
import { NavLink, Outlet } from 'react-router'
import React, { useEffect, useState } from 'react'
import { postData } from '../../data'
import Articles from './Articles'

function Blog() {
    const [posts, setPosts] = useState([...postData.posts])
    return (
        <>
            <section>
                <div className="hero-section">
                    <div className='flex flex-col gap-3.5 justify-center bg-black min-h-100 items-center relative'>
                        <div className='relative z-1 flex flex-col items-center'>
                            <div className='mb-5 bg-amber-600/25 border border-amber-600/25 py-2 px-8 rounded-3xl text-amber-600 flex items-center relative'>
                                <span className='me-2'>مدونتنا</span>
                                <span><FontAwesomeIcon className='text-amber-600' icon={faNewspaper} /></span>
                                <span className='left-28 absolute inline-flex bg-amber-600 w-2 h-2 rounded-full opacity-75'></span>
                                <span className='left-28 absolute inline-flex bg-amber-600 w-2 h-2 animate-ping rounded-full opacity-75'></span>
                            </div>
                            <article>
                                <div className='text-center'>
                                    <h1 className='after:ml-1 after:content-["مقالاتنا"] after:text-amber-600 text-white text-7xl font-extrabold'>استكشف </h1>
                                    <p className='text-gray-500 text-[22px]'>اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث</p>
                                </div>
                            </article>
                        </div>
                        <div className='absolute z-0 inset-0 h-full w-full bg-[linear-gradient(to_right,#1E2939_1px,transparent_1px),linear-gradient(to_bottom,#1E2939_1px,transparent_1px)] bg-size-[50px_50px]'
                        ></div>
                    </div>
                </div>
            </section>
            <section>
                <div className="article-cards">
                    <div dir='rtl' className='bg-[#0A0A0A] overflow-auto p-5'>
                        <div className='flex gap-150'>
                            <div className='mr-3 bg-[#161616] flex items-center border-2 border-[#262626] duration-500 p-2 rounded-[10px] w-60 gap-9 focus-within:border-2 focus-within:border-amber-600/50'>
                                <input dir='rtl' className='placeholder:text-gray-500 focus:outline-0 text-gray-500' type="text" placeholder='ابحث في المقالات..' />
                                <FontAwesomeIcon className='text-gray-500' icon={faMagnifyingGlass} />
                            </div>
                            <div className='flex items-center gap-2'>
                                <NavLink to="/blog" className={function ({ isActive }) { return isActive ? "bg-[#FC5800] text-white border border-[#FC5800] font-medium rounded-2xl p-2" : "hover:border hover:border-amber-600/50 duration-300 bg-[#161616] border-[#262626] text-gray-400 p-2 rounded-2xl" }} >جميع المقالات</NavLink>
                                <NavLink to="/blog/light" className={function ({ isActive }) { return isActive ? "bg-[#FC5800] text-white border border-[#FC5800] font-medium rounded-2xl p-2" : "hover:border hover:border-amber-600/50 duration-300 bg-[#161616] border-[#262626] text-gray-400 p-2 rounded-2xl" }} >إضاءه</NavLink>
                                <NavLink to="/blog/portrait" className={function ({ isActive }) { return isActive ? "bg-[#FC5800] text-white border border-[#FC5800] font-medium rounded-2xl p-2" : "hover:border hover:border-amber-600/50 duration-300 bg-[#161616] border-[#262626] text-gray-400 p-2 rounded-2xl" }} >بورتريه</NavLink>
                                <NavLink to="/blog/nature" className={function ({ isActive }) { return isActive ? "bg-[#FC5800] text-white border border-[#FC5800] font-medium rounded-2xl p-2" : "hover:border hover:border-amber-600/50 duration-300 bg-[#161616] border-[#262626] text-gray-400 p-2 rounded-2xl" }} >  مناظر طبيعيه </NavLink>
                                <NavLink to="/blog/kits" className={function ({ isActive }) { return isActive ? "bg-[#FC5800] text-white border border-[#FC5800] font-medium rounded-2xl p-2" : "hover:border hover:border-amber-600/50 duration-300 bg-[#161616] border-[#262626] text-gray-400 p-2 rounded-2xl" }} >تقنيات</NavLink>
                                <NavLink to="/blog/insturments" className={function ({ isActive }) { return isActive ? "bg-[#FC5800] text-white border border-[#FC5800] font-medium rounded-2xl p-2" : "hover:border hover:border-amber-600/50 duration-300 bg-[#161616] border-[#262626] text-gray-400 p-2 rounded-2xl" }} >معدات</NavLink>
                            </div>
                        </div>
                        <div dir='rtl' className='flex gap-200 mx-3 my-5 items-center text-white '>
                            <span></span>
                            <span></span>
                        </div>
                        <div className='grid grid-cols-3'>
                            {posts.map(function (e) { return <Articles post={e} /> })}
                        </div>
                    </div>
                </div>
            </section >
        </>
    )
}

export default Blog
