import React from 'react'
import ProfileCard from './ProfileCard'
import Link from 'next/link'
import Image from 'next/image'
import Ad from './Ad'

const LeftMenu = ({type}) => {
    return (
        <div className="flex flex-col gap-6">
            {type==="home" && <ProfileCard/>  }
            <div className="p-4 bg-white rounded-lg shadow-md text-sm text-gray-500 flex flex-col gap-2">
                <Link href="/" className='flex items-center gap-4 p-2 rounded-lg hover:bg-slate-200 text-decoration-none' >
                    <Image src="/images/posts.png" alt='' width={24} height={24} className='' />
                    <span className='text-xl' >My Posts</span>
                </Link>
                <hr className='border-t-1 border-gray-50 w-30 self-center' />
                <Link href="/" className='flex items-center gap-4 p-2 rounded-lg hover:bg-slate-200 text-decoration-none' >
                    <Image src="/images/activity.png" alt='' width={24} height={24} className='' />
                    <span className='text-xl' >Activity</span>
                </Link>
                <hr className='border-t-1 border-gray-50 w-30 self-center' />
                <Link href="/" className='flex items-center gap-4 p-2 rounded-lg hover:bg-slate-200 text-decoration-none' >
                    <Image src="/images/events.png" alt='' width={24} height={24} className='' />
                    <span className='text-xl' >Events</span>
                </Link>
                <hr className='border-t-1 border-gray-50 w-30 self-center' />
                <Link href="/" className='flex items-center gap-4 p-2 rounded-lg hover:bg-slate-200 text-decoration-none' >
                    <Image src="/images/videos.png" alt='' width={24} height={24} className='' />
                    <span className='text-xl' >Live</span>
                </Link>
                <hr className='border-t-1 border-gray-50 w-30 self-center' />
                <Link href="/" className='flex items-center gap-4 p-2 rounded-lg hover:bg-slate-200 text-decoration-none' >
                    <Image src="/images/news.png" alt='' width={24} height={24} className='' />
                    <span className='text-xl' >News</span>
                </Link>
                <hr className='border-t-1 border-gray-50 w-30 self-center' />
                <Link href="/" className='flex items-center gap-4 p-2 rounded-lg hover:bg-slate-200 text-decoration-none' >
                    <Image src="/images/settings.png" alt='' width={24} height={24} className='' />
                    <span className='text-xl' >Settings</span>
                </Link>
                <hr className='border-t-1 border-gray-50 w-30 self-center' />
                <Link href="/" className='flex items-center gap-4 p-2 rounded-lg hover:bg-slate-200 text-decoration-none ' >
                    <Image src="/images/profile.png" alt='' width={24} height={24} className='' />
                    <span className='text-xl' >Profile</span>
                </Link>
                <hr className='border-t-1 border-gray-50 w-30 self-center' />
                <Link href="/" className='flex items-center gap-4 p-2 rounded-lg hover:bg-slate-200 text-decoration-none' >
                    <Image src="/images/org.png" alt='' width={24} height={24} className='' />
                    <span className='text-xl' >Oraganisation</span>
                </Link>
            </div>
            <Ad size="sm" />
        </div>
    )
}

export default LeftMenu