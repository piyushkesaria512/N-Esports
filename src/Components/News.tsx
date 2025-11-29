import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const News = () => {
    return (
        <div className='p-4 bg-white rounded-lg shadow-md text-sm flex flex-col gap-4' >
            {/* TOP */}
            <div className="flex justify-between items-center font-medium">
                <span className='text-gray-500' >News</span>
            </div>
            {/* USERS */}
            <div className="flex items-center justify-between">
                <div className=" flex items-center gap-4">
                    <Image src="/images/N5.jpg" alt={''} width={40} height={40} className='w-10 h-10 rounded-full object-cover' />
                    <span className=' text-dark font-semibold' >Prateek Singh</span>
                </div>
                <div className="flex gap-3 justify-end">
                    <button className='bg-blue-500 text-white text-xs px-2 py-1 rounded-md' >See all</button>
                </div>
            </div>
            {/* UPCOMING */}
            <div className="p-4 bg-slate-100 rounded-lg flex items-center gap-4 text-decoration-none">
                <Image src="/images/upcomingevents.png" alt='' width={40} height={40} className='w-10 h-10 bg-blue-400  object-cover' />
                <Link href="/" className='flex flex-col gap-1 text-sm' >
                <span className='text-gray-700 text-decoration-none' >Upcoming Events</span>
                <span className='text-gray-500' >See all </span>
                </Link>
            </div> 
        </div>
    )
}

export default News