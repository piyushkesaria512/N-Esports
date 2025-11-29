import Image from 'next/image'
import React from 'react'

import Comments from './Comments'


const Post = () => {
    return (
        <>
            <div className='flex flex-col gap-4' >
                {/* User */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Image src="/images/N1.jpg" alt='' width={40} height={40} className='w-10 h-10 rounded-full' />
                        <span className='font-medium text-black' >Piyush Kesaria</span>
                    </div>
                    <Image src="/images/more.png" alt='' width={16} height={16} className='' />
                </div>
                {/* Description */}
                <div className="flex flex-col gap-4">
                    <div className="w-full min-h-96 relative">
                        <Image src="/images/N1post.jpg" alt='' fill className='object-cover rounded-md' />
                    </div>
                </div>
                {/* INTERACTION */}
                <div className="flex items-center justify-between text-sm my-4">
                    <div className="flex gap-8">
                        <div className="flex items-center gap-4 bg-slate-300 p-2 rounded-xl ">
                            <Image src="/images/like.png" alt='' width={16} height={16} className='cursor-pointer' />
                            <span className='text-gray-900' >|</span>
                            <span className='text-gray-900' >123
                                <span className='hidden md:inline' > Likes</span>
                            </span>
                        </div>
                        <div className="flex items-center gap-4 bg-slate-300 p-2 rounded-xl ">
                            <Image src="/images/comment.png" alt='' width={16} height={16} className='cursor-pointer' />
                            <span className='text-gray-900' >|</span>
                            <span className='text-gray-900 ' >123
                                <span className='hidden md:inline' > Comments</span>
                            </span>
                        </div>
                    </div>
                    <div className="">
                        <div className="flex items-center gap-4 bg-slate-300 p-2 rounded-xl ">
                            <Image src="/images/share.png" alt='' width={16} height={16} className='cursor-pointer' />
                            <span className='text-gray-900' >|</span>
                            <span className='text-gray-900' >123
                                <span className='hidden md:inline' > Share</span>
                            </span>
                        </div>
                    </div>
                </div>
                <Comments/>
            </div>
        </>
    )
}

export default Post