import React from 'react'
import MobileMenu from './MobileMenu'
import Link from 'next/link'
import Image from "next/image";
import { ClerkLoaded, ClerkLoading, SignedIn, SignedOut, SignIn, UserButton } from '@clerk/nextjs';


const Navbar = () => {
  return (
    <div className='h-24 flex items-center justify-between'>
      {/* LEFT */}
      <div className=' lg:block w-[20%]'>
        <Link className='font-bold text-xl text-blue-600 text-decoration-none' href="/">NEPHY</Link>
      </div>
      {/* CENTER */}
      <div className='hidden md:flex w-[50%] text-sm items-center justify-between'>
        {/* LINKS */}
        <div className='flex gap-6 text-gray-500'>
          <Link href="/" className='flex gap-2 items-center text-light text-decoration-none' >
            <Image src="/images/home.png" alt="homepage" width={16} height={16} className='w-4 h-4' />
            <span>Homepage</span>
          </Link>
          <Link href="/" className='flex gap-2 items-center text-light text-decoration-none' >
            <Image src="/images/ESports.png" alt="ESports" width={20} height={20} className='w-5 h-5' />
            <span>ESports</span>
          </Link>
          <Link href="/" className='flex gap-2 items-center text-light text-decoration-none' >
            <Image src="/images/player.png" alt="Players" width={15} height={15} className='w-5 h-5' />
            <span>Players</span>
          </Link>
        </div>
        <div className='hidden lg:flex p-3 bg-slate-500 items-center rounded-xl' >
          <input type='text' placeholder='search...' className=' outline-none w-55 h-5  '  />
          <Image src="/images/search.png" alt='' className='text-white' width={25} height={25} />
        </div>
      </div>
      {/* RIGHT */}
      <div className='w-[30%] flex items-center gap-4 xl:gap-8 justify-end'>
        <ClerkLoading>
          <div
            className="inline-block h-8 w-8 rounded-full bg-current align-[-0.125em] text-surface opacity-0 motion-reduce:animate-[spinner-grow_1.5s_linear_infinite] dark:text-white animate-spin"
            role="status">
            <span
              className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]"
            >Loading...
            </span>
          </div>
        </ClerkLoading>
        <ClerkLoaded>
          <SignedIn>
            <div className='cursor-pointer'>
              <Image src="/images/people.png" alt=' ' width={20} height={20}/>
            </div>
            <div className='cursor-pointer'>
              <Image src="/images/messages.png" alt=' ' width={20} height={20}/>
            </div>
            <div className='cursor-pointer'>
              <Image src="/images/notifications.png" alt=' ' width={20} height={20}/>
            </div>
            <UserButton/>
          </SignedIn>
          <SignedOut>
            <div className='flex items-center gap-2 text-sm' >
              <Image src="/images/noAvatar.png" alt=' ' width={20} height={20}/>
              <Link href="/sign-in" >Login/Register</Link>
            </div>
          </SignedOut>
        </ClerkLoaded>
        <MobileMenu />
      </div>
    </div>
  )
}

export default Navbar