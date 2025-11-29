"use client";

import { SignIn } from '@clerk/nextjs'
import React from 'react';

export default function Page() {
    return (
        <div className=' h-[calc(100vh-96px)] flex items-center justify-center min-h-screen bg-black '>
            <div className="w-full max-w-md p-6  rounded-xl shadow-lg">
                <SignIn signUpUrl="/sign-up" />
            </div>

        </div>
    )
}