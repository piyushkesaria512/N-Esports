import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const FriendRequests = () => {
    return (
        <div className='p-4 bg-white rounded-lg shadow-md text-sm flex flex-col gap-4' >
            {/* TOP */}
            <div className="flex justify-beteween items-center font-medium gap-2">
                <span className='text-gray-500' >Friend Requests</span>
                <Link href="/" className='text-blue-500 text-sm text-decoration-none' >See all</Link>
            </div>
            {/* USERS */}
            <div className="flex items-center justify-between">
                <div className=" flex items-center gap-4">
                    <Image src="/images/N5.jpg" alt={''} width={40} height={40} className='w-10 h-10 rounded-full object-cover'/>
                    <span className=' text-dark font-semibold' >Prateek Singh</span>
                </div>
                <div className="flex gap-3 justify-end">
                    <Image src="/images/accept.png" alt='' width={30} height={20} className='cursor-pointer' />
                    <Image src="/images/reject.png" alt='' width={30} height={20} className='cursor-pointer' />
                </div>
            </div>
            <div className="flex items-center justify-between">
                <div className=" flex items-center gap-4">
                    <Image src="/images/N5.jpg" alt={''} width={40} height={40} className='w-10 h-10 rounded-full object-cover'/>
                    <span className=' text-dark font-semibold' >Prateek Singh</span>
                </div>
                <div className="flex gap-3 justify-end">
                    <Image src="/images/accept.png" alt='' width={30} height={20} className='cursor-pointer' />
                    <Image src="/images/reject.png" alt='' width={30} height={20} className='cursor-pointer' />
                </div>
            </div>
            <div className="flex items-center justify-between">
                <div className=" flex items-center gap-4">
                    <Image src="/images/N5.jpg" alt={''} width={40} height={40} className='w-10 h-10 rounded-full object-cover'/>
                    <span className=' text-dark font-semibold' >Prateek Singh</span>
                </div>
                <div className="flex gap-3 justify-end">
                    <Image src="/images/accept.png" alt='' width={30} height={20} className='cursor-pointer' />
                    <Image src="/images/reject.png" alt='' width={30} height={20} className='cursor-pointer' />
                </div>
            </div>
        </div>
    )
}

export default FriendRequests