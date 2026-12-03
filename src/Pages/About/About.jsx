import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFolderOpen, faPenNib, faUsers, faNewspaper, faBook, faBookOpen, } from '@fortawesome/free-solid-svg-icons'
import { NavLink } from 'react-router'
import { InfoCircle, ArrowLeft } from 'iconsax-reactjs'
import { postData } from '../../data'

function About() {
    return (
        <>
            <section>
                <div className="hero-section">
                    <div className="flex flex-col justify-center bg-black  items-center min-h-screen relative">
                        <div className='relative z-1 flex flex-col items-center'>
                            <div className='bg-amber-600/25 border border-amber-600/25 text-amber-600 py-2 px-8 rounded-3xl flex items-center relative'>
                                <span className='me-2'>من نحن</span>
                                <span className='left-25 absolute inline-flex bg-amber-600 w-2 h-2 rounded-full opacity-75'></span>
                                <span className='left-25 absolute inline-flex bg-amber-600 w-2 h-2 animate-ping rounded-full opacity-75'></span>
                            </div>
                            <article>
                                <div className='my-3.5 flex flex-col gap-4 items-center'>
                                    <h1 className='text-white text-6xl font-bold'>مهمتنا هي الإعلام والإلهام</h1>
                                    <p className='text-[20px] w-195 font-light text-[#A1A1A1] text-center'> مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة</p>
                                </div>
                            </article>
                        </div>
                        <div className='absolute z-0 inset-0 h-full w-full bg-[linear-gradient(to_right,#1E2939_1px,transparent_1px),linear-gradient(to_bottom,#1E2939_1px,transparent_1px)] bg-size-[70px_70px]'
                        ></div>
                        <div className='mt-10 flex items-center gap-5'>
                            <div className='hover:scale-105 duration-300 flex flex-col items-center justify-center relative z-0 rounded-3xl w-50 h-30 gap-1 overflow-auto bg-[#161616] border border-[#242424] shadow[#161616]'>
                                <span><FontAwesomeIcon className='text-amber-600 text-3xl' icon={faBookOpen} /></span>
                                <span className='text-amber-600 text-3xl font-bold'>+15</span>
                                <span className='font-light text-gray-500'> تصنيف </span>
                            </div>
                            <div className='hover:scale-105 duration-300 flex flex-col items-center justify-center relative z-0 rounded-3xl w-50 h-30 gap-1 overflow-auto bg-[#161616] border border-[#242424] shadow[#161616]'>
                                <span><FontAwesomeIcon className='text-amber-600 text-3xl' icon={faPenNib} /></span>
                                <span className='text-amber-600 text-3xl font-bold'>+50</span>
                                <span className='font-light text-gray-500'>كاتب خبير </span>
                            </div>
                            <div className='hover:scale-105 duration-300 flex flex-col items-center justify-center relative z-0 rounded-3xl w-50 h-30 gap-1 overflow-auto bg-[#161616] border border-[#242424] shadow[#161616]'>
                                <span><FontAwesomeIcon className='text-amber-600 text-3xl' icon={faNewspaper} /></span>
                                <span className='text-amber-600 text-3xl font-bold'>+500</span>
                                <span className='font-light text-gray-500'> مقالة منشورة </span>
                            </div>
                            <div className='hover:scale-105 duration-300 flex flex-col items-center justify-center relative z-0 rounded-3xl w-50 h-30 gap-1 overflow-auto bg-[#161616] border border-[#242424] shadow[#161616]'>
                                <span><FontAwesomeIcon className='text-amber-600 text-3xl' icon={faUsers} /></span>
                                <span className='text-amber-600 text-3xl font-bold'>+2 مليون</span>
                                <span className='font-light text-gray-500'>قارئ شهرياً</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default About

export function Values() {
    <>
        <div className='bg-[#161616]'>
            <div className='hover:scale-105 duration-300 flex flex-col items-center justify-center relative z-0 rounded-3xl w-50 h-30 gap-1 overflow-auto bg-[#161616] border border-[#242424] shadow[#161616]'>
                <span><FontAwesomeIcon className='text-amber-600 text-3xl' icon={faUsers} /></span>
                <span className='text-amber-600 text-3xl font-bold'>+2 مليون</span>
                <span className='font-light text-gray-500'>قارئ شهرياً</span>
            </div>
        </div>
    </>
}
