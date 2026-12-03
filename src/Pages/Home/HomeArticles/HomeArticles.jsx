import React from 'react'
import { Button } from '@heroui/react'
import { ArrowLeft, InfoCircle } from 'iconsax-reactjs'
import { NavLink } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPenNib, faFolderOpen, faUsers, faNewspaper, faAngleLeft, faArrowLeft, faGear, faUser, faMountainSun, faSliders } from '@fortawesome/free-solid-svg-icons'
import { Clock } from 'iconsax-reactjs'

function HomeArticles({art}) {
    const {title,script,author,image,date,readTime,category}=art
    return (
        <>
            <div className="articles">
                <div dir='rtl' className='flex flex-col items-center justify-center bg-black text-white p-7'>
                    <div>
                        <div className="w-[90%] group duration-300 border-[#161616] hover:border hover:border-amber-600 rounded-2xl h-100 overflow-hidden bg-[#161616] text-white flex">
                            <div className='article-image duration-300 border-[#161616] group-hover:border-amber-600 group-hover:scale-105 overflow-auto rounded-s-2xl shrink w-[80%]' >
                                <img className='w-full h-full' src={image} alt="article-img-1" />
                            </div>
                            <div className='w-[90%] p-7'>
                                <div className='mb-35'>
                                    <div className='flex items-center gap-2'>
                                        <span className='bg-amber-600/25 border border-amber-600/25 rounded-2xl px-2 text-amber-600'>{category}</span>
                                        <div className='flex gap-2 items-center'>
                                            <span className='flex items-center text-gray-500 gap-1'><Clock /></span>
                                            <p className='text-gray-500'>{readTime}</p>
                                        </div>
                                    </div>
                                    <h1 className='my-2 duration-300 group-hover:text-amber-600 text-white text-4xl font-bold'>{title}</h1>
                                    <p className='w-150 text-[18px] text-[#969696]'>{script}</p>
                                </div>
                                <div className='flex items-center justify-between ms-3'>
                                    <div className='flex gap-2 items-center'>
                                        <div className='w-10 h-10 relative'>
                                            <img className='w-full h-10 rounded-full' src={author.avatar} alt="avatar-1" />
                                            <span className='absolute top-7/10 right-7.5 inline-flex bg-amber-600 w-3 h-3 rounded-full opacity-100'></span>
                                        </div>
                                        <div className='flex flex-col'>
                                            <span className='m-0 font-bold'>{author.name}</span>
                                            <span className='m-0 text-gray-500 text-[10px]'>{date}</span>
                                        </div>
                                    </div>
                                    <button className='font-bold text-amber-600'> اقرا المقال<FontAwesomeIcon className='ms-1 duration-300 group-hover:-translate-x-2' icon={faArrowLeft} /></button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default HomeArticles
