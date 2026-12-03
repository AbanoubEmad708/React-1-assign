import React from 'react'
import { NavLink } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAngleLeft, faClock } from '@fortawesome/free-solid-svg-icons'
import { article1, article2, avatar1, avatar2, avatar3, avatar4, avatar5, avatar6, cameraPhoto, photoImages, phonePhoto } from '../../assets/images'
function Articles({post}) {
    const {...rest}=post
    return (
        <>
            <div className="card-container my-8 gap-4">
                <div className='group hover:-translate-y-2 duration-300 text-gray-600 bg-[#161616] block max-w-sm border overflow-hidden border-[#161616] rounded-2xl'>
                    <NavLink to="/" className="relative">
                        <span className='bg-[#161616] font-medium top-3 right-3 z-10 px-2 rounded-2xl text-white absolute'>{post.category}</span>
                        <img className="rounded-t-2xl group-hover:scale-105 duration-300" src={post.image} alt="article-img1" />
                    </NavLink>
                    <div className='flex flex-col rounded-b-2xl p-5 gap-2 bg-[#161616] '>
                        <div>
                            <ul className='flex gap-6'>
                                <li className='list-none'><span><FontAwesomeIcon icon={faClock} /></span> {post.readTime}</li>
                                <li className='list-disc'> {post.date} </li>
                            </ul>
                        </div>
                        <div>
                            <h3 className=' duration-300 group-hover:text-amber-600 text-[20px] w-80 text-white font-bold'>{post.title}</h3>
                            <p className='text-[#A1A1A1] text-[15px]'> {post.script} </p>
                        </div>
                        <div className='border-t py-2 flex items-center gap-40 border-t-gray-500 '>
                            <div className='flex p-2 items-center gap-3.5'>
                                <div className='w-8 h-8 rounded-full mt-2'>
                                    <img className='w-full rounded-full h-full' src={post.author.avatar} alt="avatar-1" />
                                </div>
                                <div className='flex flex-col'>
                                    <span className='text-[15px] text-white font-medium'> {post.author.name} </span>
                                    <span className='text-[12px] '> {post.author.role} </span>
                                </div>
                            </div>
                            <span className='group-hover:bg-amber-600 duration-300 bg-amber-600/25 w-10 h-10 rounded-full flex items-center justify-center'><FontAwesomeIcon className='group-hover:text-white text-amber-600' icon={faAngleLeft} /></span>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}

export default Articles
