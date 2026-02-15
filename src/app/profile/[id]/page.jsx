import Feeds from '@/Components/Feeds'
import LeftMenu from '@/Components/LeftMenu'
import RightMenu from '@/Components/RightMenu'
import Image from 'next/image'
import React from 'react'

const ProfilePage = () => {
    return (
        <div className=" text-white flex  gap-6 pt-6">
            <div className="hidden xl:block w-[20%]"><LeftMenu type="profile" /></div>
            <div className="w-full lg:w-[70%] xl:w-[50%]">
                <div className="flex flex-col gap-6" >
                    <div className="flex flex-col items-center justify-center">
                        <div className="w-full h-64 relative">
                            <Image src="/images/background.jpg" alt=' ' fill className=' rounded-md object-cover' />
                            <Image src="/images/N1.jpg" alt=' ' width={128} height={128} className=' w-32 h-32 rounded-full absolute left-0 right-0 m-auto -bottom-10 ring-4 ring-black object-cover' />
                        </div>
                    </div>
                    <div className="mt-20 mb-4   ">
                        <h1 className=' text-2xl font-medium  ' >Piyush Kesaria</h1>
                    </div>
                        
                    <Feeds />
                </div>
            </div>
            <div className="hidden lg:block w-[30%]">
                <RightMenu userId='test' />
            </div>
        </div>
    )
}

export default ProfilePage