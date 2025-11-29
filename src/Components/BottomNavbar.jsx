import React from 'react'
import Image from "next/image";

const BottomNavbar = () => {
    return (
        <div className='flex sm:hidden h-22   items-center justify-between'>
            <nav className="navbar fixed-bottom navbar-light bg-light p-2 h-20">
                <a className="navbar-brand" href="#">Home</a>
                <a className="navbar-brand" href="#">Explore</a>
                <a className="navbar-brand" href="#">Upload</a>
                <a className="navbar-brand" href="#">News</a>
                <a className="navbar-brand" href="#">Profile</a>
            </nav>
        </div>
    )
}

export default BottomNavbar