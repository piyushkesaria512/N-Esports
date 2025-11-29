import Image from 'next/image'
import React from 'react'

const AddPosts = () => {
    return (
        <div className='p-4 bg-white rounded-lg shadow-md flex gap-4 justify-between text-sm' >
            {/* AVATAR */}
            <Image src="/images/phyne.png" alt='' width={80} height={100} className='w-20 h-25 object-cover rounded-full' />
            <div className='' ></div>
            {/* Posts */}
            <div className='flex-1' >
                {/* TEST INPUTS */}
                <div className='flex gap-4 text-black' >
                    <textarea placeholder={`What's your grind`} className=' flex-1 bg-slate-500 rounded-lg p-2' ></textarea>
                    <Image src="/images/emoji.png"  alt='' width={20} height={20} className='w-5 h-5 cursor-pointer self-end' />
                </div>
                {/* POSTS OPTIONS */}
                <div className='flex items-center gap-4 mt-4 text-gray-400 flex-wrap' >
                    <div className='flex items-center gap-2 cursor-pointer' >
                        <Image src="/images/addimage.png" alt='' className='' width={20} height={20} />
                        Photo
                    </div>
                    <div className='flex items-center gap-2 cursor-pointer' >
                        <Image src="/images/addVideo.png" alt='' className='' width={20} height={20} />
                        Video
                    </div>
                    <div className='flex items-center gap-2 cursor-pointer' >
                        <Image src="/images/addevent.png" alt='' className='' width={20} height={20} />
                        Event
                    </div>
                    <div className='flex items-center gap-2 cursor-pointer' >
                        <Image src="/images/poll.png" alt='' className='' width={20} height={20} />
                        Poll
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AddPosts