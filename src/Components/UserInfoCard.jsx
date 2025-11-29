import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const UserInfoCard = ({ userId }) => {
    return (
        <div className='p-4 bg-white rounded-lg shadow-md text-sm flex flex-col gap-4' >
            {/* TOP */}
            <div className="flex justify-between items-center font-medium gap-2">
                <span className='text-gray-500' >User Information</span>
                <Link href="/" className='text-blue-500 text-sm text-decoration-none' >See all</Link>
            </div>
            {/* BOTTOM */}
            <div className="flex flex-col gap-4 text-gray-500">
                <div className="flex items-center gap-2">
                    <span className='text-xl text-black' >Piyush Kesaria</span>
                    <span className='text-sm ' >@phyne529</span>
                </div>
                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident animi deleniti ullam.
                </p>
                <div className="flex items-center gap-2">
                    <Image src="/images/map.png" alt='' width={16} height={16} className='brightness-0' />
                    <span>Living in <b>Jhansi</b> </span>
                </div>
                <div className="flex items-center gap-2">
                    <Image src="/images/mindset.png" alt='' width={16} height={16} className='brightness-0' />
                    <span>IGL/Assaultar </span>
                </div>
                <div className="flex items-center gap-2">
                    <Image src="/images/group.png" alt='' width={18} height={18} className='brightness-0' />
                    <span>Currently at <b>NEPHY</b> </span>
                </div>
                <div className="flex items-center justify-between">
                    <div className="flex gap-1 items-center">
                        <Image src="/images/link.png" alt='' width={16} height={16} />
                        <Link href="https://nephy.in" className='text-blue-500 font-medium text-decoration-none' >nephy.in</Link>
                    </div>
                    <div className="flex gap-1 items-center">
                        <Image src="/images/date.png" alt='' width={16} height={16} />
                        <span>Joined November 2025</span>
                    </div>
                </div>
                <button
                    type="submit"
                    className="bg-blue-500 text-black px-4 py-1 rounded-md"
                >
                    Follow
                </button>

                <span className='text-red-400 self-end text-xs cursor-pointer' >Block User</span>
            </div>
        </div>
    )
}

export default UserInfoCard

