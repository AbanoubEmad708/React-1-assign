import React from 'react'
import Navbar from '../Navbar/Navbar'
import Blog from '../../Pages/Blog/Blog'

function Notfound() {
    return (
        <>
        <div className='text-danger flex flex-col items-center relative top-64'>
        <h1 className='text-6xl font-extrabold'>NOT FOUND</h1>
        <h1 className='text-6xl font-extrabold'>ERROR 404</h1>
        </div>
        </>
    )
}

export default Notfound
