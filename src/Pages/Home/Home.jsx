import React, { useState } from 'react'
import { Button } from '@heroui/react'
import { ArrowLeft, InfoCircle } from 'iconsax-reactjs'
import { NavLink } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPenNib, faFolderOpen, faUsers, faNewspaper, faAngleLeft, faArrowLeft, faGear, faUser, faMountainSun, faSliders } from '@fortawesome/free-solid-svg-icons'
import { Clock } from 'iconsax-reactjs'
import { postData } from '../../data'
import HomeArticles from './HomeArticles/HomeArticles'
function Home() {
    const [articles,setArticles]=useState([...postData.posts])
    const firstThree =articles.slice(0,3)
    return (
        <>
            <section>
                <div className="hero-section">
                    <div className="flex flex-col justify-center bg-black  items-center min-h-screen relative">
                        <div className='relative z-1 flex flex-col items-center'>
                            <div className='bg-amber-600/25 border border-amber-600/25 py-2 px-8 rounded-3xl text-white flex items-center relative'>
                                <span className='me-2'>مرحباً بك في عدسة</span>
                                <span className='left-41 absolute inline-flex bg-amber-600 w-2 h-2 rounded-full opacity-75'></span>
                                <span className='left-41 absolute inline-flex bg-amber-600 w-2 h-2 animate-ping rounded-full opacity-75'></span>
                            </div>
                            <article>
                                <div className='my-3.5 flex flex-col gap-4 items-center'>
                                    <div className='flex gap-2'>
                                        <h1 className='text-amber-600 text-7xl font-extrabold'>فن</h1>
                                        <h1 className="text-white text-7xl font-extrabold">اكتشف</h1>
                                    </div>
                                    <h1 className='text-white text-6xl font-bold'>التصوير الفوتوغرافي</h1>
                                    <p className='text-2xl font-light text-gray-400 text-center'>انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في
                                        <br /> .التصوير</p>
                                </div>
                            </article>
                        </div>
                        <div className='absolute z-0 inset-0 h-full w-full bg-[linear-gradient(to_right,#1E2939_1px,transparent_1px),linear-gradient(to_bottom,#1E2939_1px,transparent_1px)] bg-size-[70px_70px]'
                        ></div>
                        <div className='flex gap-2.5 my-3 items-center'>
                            <NavLink to='/about'><button className="duration-300 hover:bg-amber-600/25 hover:border-amber-600 hover:text-amber-600 relative text-white flex items-center gap-3 rounded-3xl z-0 bg-transparent border-gray-500 border text-2xl font-bold py-2 px-2.5"> اعرف المزيد<span><InfoCircle size="32" /></span>
                            </button></NavLink>
                            <NavLink to='/blog'><button className="relative text-white flex items-center gap-1.5 rounded-3xl z-0 bg-amber-600 text-2xl font-bold py-2 px-2.5"> <span><ArrowLeft size="32" color="#d9e3f0" /></span> استكشف المقالات
                            </button></NavLink>
                        </div>
                        <div className='mt-10 flex items-center gap-5'>
                            <div className='hover:scale-105 duration-300 flex flex-col items-center justify-center relative z-0 rounded-3xl w-50 h-30 gap-1 overflow-auto bg-[#161616] border border-[#242424] shadow[#161616]'>
                                <span><FontAwesomeIcon className='text-amber-600 text-3xl' icon={faPenNib} /></span>
                                <span className='text-amber-600 text-3xl font-bold'>6</span>
                                <span className='font-light text-gray-500'>كاتب</span>
                            </div>
                            <div className='hover:scale-105 duration-300 flex flex-col items-center justify-center relative z-0 rounded-3xl w-50 h-30 gap-1 overflow-auto bg-[#161616] border border-[#242424] shadow[#161616]'>
                                <span><FontAwesomeIcon className='text-amber-600 text-3xl' icon={faFolderOpen} /></span>
                                <span className='text-amber-600 text-3xl font-bold'>4</span>
                                <span className='font-light text-gray-500'>تصنيفات</span>
                            </div>
                            <div className='hover:scale-105 duration-300 flex flex-col items-center justify-center relative z-0 rounded-3xl w-50 h-30 gap-1 overflow-auto bg-[#161616] border border-[#242424] shadow[#161616]'>
                                <span><FontAwesomeIcon className='text-amber-600 text-3xl' icon={faUsers} /></span>
                                <span className='text-amber-600 text-3xl font-bold'>+10ألف</span>
                                <span className='font-light text-gray-500'>قارئ</span>
                            </div>
                            <div className='hover:scale-105 duration-300 flex flex-col items-center justify-center relative z-0 rounded-3xl w-50 h-30 gap-1 overflow-auto bg-[#161616] border border-[#242424] shadow[#161616]'>
                                <span><FontAwesomeIcon className='text-amber-600 text-3xl' icon={faNewspaper} /></span>
                                <span className='text-amber-600 text-3xl font-bold'>+50</span>
                                <span className='font-light text-gray-500'>مقالة</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section>
                <div className="articles">
                    <div dir='rtl' className='flex flex-col items-center justify-center bg-black text-white p-7'>
                        <div className='w-[90%] mb-10 group flex items-center gap-210'>
                            <div className='flex flex-col items-center gap-3.5'>
                                <div className='me-30 bg-amber-600/25 border border-amber-600/25 px-6 py-2 rounded-3xl text-white flex items-center relative'>
                                    <span className='ms-2'>مميز</span>
                                    <span className='left-15 absolute inline-flex bg-amber-600 w-2 h-2 rounded-full opacity-75'></span>
                                    <span className='left-15 absolute inline-flex bg-amber-600 w-2 h-2 animate-ping rounded-full opacity-75'></span>
                                </div>
                                <article>
                                    <div className='ms-3'>
                                        <h2 className='font-bold text-5xl'>مقالات مختارة </h2>
                                        <p className='text-gray-500 font-light'>محتوى منتقى لبدء رحلة تعلمك</p>
                                    </div>
                                </article>
                            </div>
                            <NavLink to='/blog'><Button className='mt-20 bg-amber-600 rounded-[10px]'> عرض الكل <span><FontAwesomeIcon icon={faAngleLeft} /></span></Button></NavLink>
                        </div>
                        {firstThree.map(function(e){return <HomeArticles key={e.id} art={e} />})}
                    </div>
                </div>
            </section>
            <section>
                <div className="discover">
                    <div dir='rtl' className='bg-[#111111] text-white flex justify-center items-center gap-4 flex-col text-center p-15'>
                        <div className='bg-amber-600/25 border border-amber-600/25 py-1 px-6 rounded-3xl text-amber-600 flex flex-col justify-center  items-center relative'>
                            <span className='ms-3'>التصنيفات</span>
                            <span className='left-25 absolute inline-flex bg-amber-600 w-2 h-2 rounded-full opacity-75'></span>
                            <span className='left-25 absolute inline-flex bg-amber-600 w-2 h-2 animate-ping rounded-full opacity-75'></span>
                        </div>
                        <article>
                            <div>
                                <h2 className='text-6xl font-bold text-white '>استكشف حسب الموضوع</h2>
                                <p className='text-gray-500'>اعثر على محتوى مصمم حسب اهتماماتك</p>
                            </div>
                        </article>
                        <div className='grid grid-cols-4 w-[80%] gap-5 p-5'>
                            <NavLink to="/blog" className='group/card duration-500 hover:bg-[#FD8D00] p-5 flex flex-wrap flex-col justify-center items-start rounded-3xl h-40 gap-1 overflow-auto bg-[#161616] border border-[#242424] shadow[#161616]'>
                                <div>
                                    <span className='bg-amber-600/15 group-hover/card:bg-[#FBAA33] border border-amber-600/15 rounded-2xl flex items-center justify-center px-3 py-3'><FontAwesomeIcon className='text-[20px] group-hover/card:text-white text-amber-600' icon={faGear} /></span>
                                </div>
                                <span className='text-white text-[18px] font-bold'>إضاءة</span>
                                <span className='font-light text-gray-500'>3 مقالة</span>
                                <div>
                                    <span className='hidden duration-500 group-hover/card:border-[#FF8600] group-hover/card:border group-hover/card:bg-[#FF9D33] group-hover/card:flex group-hover/card:items-center group-hover/card:justify-center group-hover/card:rounded-full group/span'><FontAwesomeIcon className='p-3 duration-500 group-hover/span:rounded-full' icon={faAngleLeft} /></span>
                                </div>
                            </NavLink>
                            <NavLink to="/blog" className='group/card duration-500 hover:bg-[#FD8D00] p-5 flex flex-wrap flex-col justify-center items-start rounded-3xl h-40 gap-1 overflow-auto bg-[#161616] border border-[#242424] shadow[#161616]'>
                                <div>
                                    <span className='bg-amber-600/15 border group-hover/card:bg-[#FBAA33] border-amber-600/15 rounded-2xl flex items-center justify-center px-3 py-3'><FontAwesomeIcon className='text-[20px] group-hover/card:text-white text-amber-600' icon={faUser} /></span>
                                </div>
                                <span className='text-white text-[18px] font-bold'>بورتريه</span>
                                <span className='font-light text-gray-500'>3 مقالة</span>
                                <div>
                                    <span className='hidden duration-500 group-hover/card:border-[#FF8600] group-hover/card:border group-hover/card:bg-[#FF9D33] group-hover/card:flex group-hover/card:items-center group-hover/card:justify-center group-hover/card:rounded-full group/span'><FontAwesomeIcon className='p-3 duration-500 group-hover/span:rounded-full' icon={faAngleLeft} /></span>
                                </div>
                            </NavLink>
                            <NavLink to="/blog" className='group/card duration-500 hover:bg-[#FD8D00] p-5 flex flex-wrap flex-col justify-center items-start rounded-3xl h-40 gap-1 overflow-auto bg-[#161616] border border-[#242424] shadow[#161616]'>
                                <div>
                                    <span className='bg-amber-600/15 group-hover/card:bg-[#FBAA33] rounded-2xl flex items-center justify-center px-3 py-3'><FontAwesomeIcon className='text-amber-600 group-hover/card:text-white text-[20px]' icon={faMountainSun} /></span>
                                </div>
                                <span className='text-white text-[18px] font-bold'>مناظر طبيعيه</span>
                                <span className='font-light text-gray-500'>2 مقالة</span>
                                <div>
                                    <span className='hidden duration-500 group-hover/card:border-[#FF8600] group-hover/card:border group-hover/card:bg-[#FF9D33] group-hover/card:flex group-hover/card:items-center group-hover/card:justify-center group-hover/card:rounded-full group/span'><FontAwesomeIcon className='p-3 duration-500 group-hover/span:rounded-full' icon={faAngleLeft} /></span>
                                </div>
                            </NavLink>
                            <NavLink to="/blog" className='group/card duration-500 hover:bg-[#FD8D00] p-5 flex flex-wrap flex-col justify-center items-start rounded-3xl h-40 gap-1 overflow-auto bg-[#161616] border border-[#242424] shadow[#161616]'>
                                <div>
                                    <span className='bg-amber-600/15 group-hover/card:bg-[#FBAA33] rounded-2xl flex items-center justify-center px-3 py-3'><FontAwesomeIcon className='text-[20px] group-hover/card:text-white text-amber-600' icon={faSliders} /></span>
                                </div>
                                <span className='text-white text-[18px] font-bold'>تقنيات</span>
                                <span className='font-light text-gray-500'>5 مقالة</span>
                                <div>
                                    <span className='hidden duration-500 group-hover/card:border-[#FF8600] group-hover/card:border group-hover/card:bg-[#FF9D33] group-hover/card:flex group-hover/card:items-center group-hover/card:justify-center group-hover/card:rounded-full group/span'><FontAwesomeIcon className='p-3 duration-500 group-hover/span:rounded-full' icon={faAngleLeft} /></span>
                                </div>
                            </NavLink>
                            <NavLink to="/blog" className='group/card duration-500 hover:bg-[#FD8D00] p-5 flex flex-wrap flex-col justify-center items-start relative z-0 rounded-3xl h-40 gap-1 overflow-auto bg-[#161616] border border-[#242424] shadow[#161616]'>
                                <div>
                                    <span className='bg-amber-600/15 duration-500 group-hover/card:bg-[#FBAA33] rounded-2xl flex items-center justify-center px-3 py-3'><FontAwesomeIcon className='text-[20px] group-hover/card:text-white text-amber-600' icon={faGear} /></span>
                                </div>
                                <span className='text-white text-[18px] font-bold'>معدات</span>
                                <span className='font-light text-gray-500'>3 مقالة</span>
                                <div>
                                    <span className='hidden duration-500 group-hover/card:border-[#FF8600] group-hover/card:border group-hover/card:bg-[#FF9D33] group-hover/card:flex group-hover/card:items-center group-hover/card:justify-center group-hover/card:rounded-full group/span'><FontAwesomeIcon className='p-3 duration-500 group-hover/span:rounded-full' icon={faAngleLeft} /></span>
                                </div>
                            </NavLink>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Home
