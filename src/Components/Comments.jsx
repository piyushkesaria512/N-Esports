"use client"

import Image from 'next/image'
import React from 'react'

const Comments = () => {
    return (
        <div className='' >
            {/* WRITE */}
            <div className='flex items-center gap-4' >
                <Image src="/images/phyne.png" alt='' width={32} height={32} className='w-8 h-8 rounded-full' />
                <div className=' flex-1 flex items-center  bg-slate-300 rounded-xl text-sm px-3 py-2 w-full' >
                    <input
                        type='text'
                        placeholder='Write a comment.....'
                        className='bg-transparent text-black outline-none flex-1'
                    />
                    <Image
                        src="/images/emoji.png"
                        alt=''
                        width={16}
                        height={16}
                        className='cursor-pointer ml-2'
                    />
                </div>
            </div>
            {/* COMMENTS */}
            <div className='' >
                {/* COMMENT */}
                <div className='flex gap-4 items-start justify-between mt-2' >
                    {/* AVATAR */}
                    <Image src="/images/phyne.png" alt='' width={40} height={40} className='w-10 h-10 rounded-full object-cover' />
                    {/* DESCRIPTION */}
                    <div className='flex flex-col gap-2 bg-gray-200 rounded-xs flex-1' >
                        <span className='font-medium' >phyne</span>
                        <p className='text-black' >
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia deserunt voluptate ex ullam illo repudiandae voluptas eius? Praesentium, recusandae aliquam?
                        </p>
                        <div className=" flex items-center gap-8 text-sm ms-2 mb-1 text-gray-500 mt-2">
                            <div className="flex items-center gap-4  ">
                                <Image src="/images/like.png" alt=' ' width={12} height={12} className='cursor-pointer w-4 h-4' />
                                <span className='text-gray-700' >|</span>
                                <span className='text-gray-700' >123</span>
                            </div>
                            <div className="text-black bold font-medium">Reply</div>
                        </div>
                    </div>
                    {/* ICON */}
                    <Image src="/images/more.png" alt=' ' width={16} height={16} className='cursor-pointer w-4 h-4 object-contain' />
                </div>
            </div>
        </div>
    )
}

export default Comments