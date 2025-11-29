import React from 'react'
import Image from 'next/image'
import Link from 'next/link'


const Ad = ({ size }) => {
    return (
        <div className="p-4 bg-white rounded-lg shadow-md text-sm">
            {/* TOP */}
            <div className="flex items-center justify-between text-gray-500 font-medium">
                <span>Sponserod Ads</span>
                <Image src="/images/more.png" alt='' width={16} height={16} />
            </div>
            {/* BOTTOM */}
            <div className={`flex flex-col mt-4 ${size === "sm" ? "gap-2" : "gap-4"}`}>
                <div className={`relative ${size === "sm" ? "h-24" : size === "md" ? "h-36" : "h-48"}`}>
                    <Image src="/images/N4.jpg" alt=' ' fill className='rounded-lg object-cover' />
                </div>
                <div className="flex items-center gap-4">
                    <Image src="/images/N5.jpg" alt='' width={24} height={24} className='rounded-full w-6 h-6 object-cover' />
                    <span className='text-blue-500 font-medium' >Grip your Controller</span>
                </div>
                <p className={`${size === "sm" ? "text-xs" : "text-sm"}  text-black`} >
                    {size === "sm" ? "Lorem ipsum dolor  sit amet consectetur adipisicing sit." : size === "md" ? "Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit exercitationem consectetur earum." : "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum fuga recusandae, consectetur eveniet dolore veritatis harum modi molestias? Laudantium, quia?"}
                </p>
                <button className='bg-gray-200 text-black p-2 text-xs rounded-lg' >
                    Learn more
                </button>
            </div>
        </div>
    )
}
// x
export default Ad