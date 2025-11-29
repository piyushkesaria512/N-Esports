import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const UserMediaCard = ({userId}) => {
    return (
        <div className='p-4 bg-white rounded-lg shadow-md text-sm flex flex-col gap-4' >
            {/* TOP */}
            <div className="flex justify-beteween items-center font-medium gap-2">
                <span className='text-gray-500' >User Media</span>
                <Link href="/" className='text-blue-500 text-sm text-decoration-none' >See all</Link>
            </div>
            {/* BOTTOM */}
            <div className="flex gap-4 justify-between flex-wrap">
                <div className="relative w-1/5 h-24">
                    <Image src="/images/N2.jpg" alt='' fill className='object-cover rounded-md' />
                </div>
                <div className="relative w-1/5 h-24">
                    <Image src="/images/N2.jpg" alt='' fill className='object-cover rounded-md' />
                </div>
                <div className="relative w-1/5 h-24">
                    <Image src="/images/N2.jpg" alt='' fill className='object-cover rounded-md' />
                </div>
                <div className="relative w-1/5 h-24">
                    <Image src="/images/N2.jpg" alt='' fill className='object-cover rounded-md' />
                </div>
                <div className="relative w-1/5 h-24">
                    <Image src="/images/N2.jpg" alt='' fill className='object-cover rounded-md' />
                </div>
                <div className="relative w-1/5 h-24">
                    <Image src="/images/N2.jpg" alt='' fill className='object-cover rounded-md' />
                </div>
                <div className="relative w-1/5 h-24">
                    <Image src="/images/N2.jpg" alt='' fill className='object-cover rounded-md' />
                </div>
                <div className="relative w-1/5 h-24">
                    <Image src="/images/N2.jpg" alt='' fill className='object-cover rounded-md' />
                </div>

            </div>
        </div>
    )
}

export default UserMediaCard