import React from 'react'

import Link from 'next/link'
import LeftMenu from '@/Components/LeftMenu'

const settings = () => {
    return (
        <div className="container-fluid bg-dark text-white">
            <div className=" bg-cyan-950">
                <h2 className="mb-4 p-1">Settings</h2>
            </div>
            <div className="row">

                {/* Sidebar */}
                <div className="col-auto p-0 ">
                    <LeftMenu />
                </div>

                {/* Main Content */}
                <div className="col py-4 px-4">

                    <div className="col-12 col-md-10 col-lg-8 mx-auto">


                        {/* Profile Section */}
                        <div className="card bg-black text-white mb-3">
                            <div className="card-body">
                                <h5 className="card-title">Profile</h5>
                                <Link
                                    href="/settings/edit-profile"
                                    className="d-block text-info text-decoration-none mt-2"
                                >
                                    Edit Profile →
                                </Link>
                            </div>
                        </div>

                        {/* Account Settings */}
                        <div className="card bg-black text-white mb-3">
                            <div className="card-body">
                                <h5 className="card-title">Account</h5>

                                <div className="form-check form-switch mt-2">
                                    <input className="form-check-input" type="checkbox" />
                                    <label className="form-check-label">
                                        Private Account
                                    </label>
                                </div>

                                <div className="form-check form-switch mt-2">
                                    <input className="form-check-input" type="checkbox" defaultChecked />
                                    <label className="form-check-label">
                                        Show Online Status
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Notifications */}
                        <div className="card bg-black text-white mb-3">
                            <div className="card-body">
                                <h5 className="card-title">Notifications</h5>

                                <div className="form-check mt-2">
                                    <input className="form-check-input" type="checkbox" defaultChecked />
                                    <label className="form-check-label">
                                        Message Notifications
                                    </label>
                                </div>

                                <div className="form-check mt-2">
                                    <input className="form-check-input" type="checkbox" />
                                    <label className="form-check-label">
                                        Email Notifications
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Security */}
                        <div className="card bg-black text-white mb-5">
                            <div className="card-body">
                                <h5 className="card-title">Security</h5>
                                <button className="btn btn-outline-info btn-sm mt-2">
                                    Change Password
                                </button>
                            </div>
                        </div>
                        {/* Logout (BOTTOM) */}
                        <div className="position-sticky bottom-0 bg-dark p-3 border-top">
                            <button className="btn btn-danger w-100">
                                Logout
                            </button>
                        </div>
                        {/* <div className="position-fixed bottom-0 start-0 w-100 bg-black p-3 border-top">
                            <div className="container">
                                <button className="btn btn-danger w-100">
                                    Logout
                                </button>
                            </div>
                        </div> */}
                    </div>
                </div>

            </div>
        </div>







        // <div className="flex container-fluid min-vh-100 bg-dark text-white">
        //     <div className="row justify-content-center">

        //         <div className="d-flex col-12 col-md-8 col-lg-6 py-4">
        //             <div className="">
        //                 <LeftMenu />
        //             </div>

        //             <h2 className="mb-4">Settings</h2>

        //             {/* Profile Section */}
        //             <div className="card bg-black text-white mb-3">
        //                 <div className="card-body">
        //                     <h5 className="card-title">Profile</h5>

        //                     <Link
        //                         href="/settings/edit-profile"
        //                         className="d-block text-info text-decoration-none mt-2"
        //                     >
        //                         Edit Profile →
        //                     </Link>
        //                 </div>
        //             </div>

        //             {/* Account Settings */}
        //             <div className="card bg-black text-white mb-3">
        //                 <div className="card-body">
        //                     <h5 className="card-title">Account</h5>

        //                     <div className="form-check form-switch mt-2">
        //                         <input className="form-check-input" type="checkbox" />
        //                         <label className="form-check-label">
        //                             Private Account
        //                         </label>
        //                     </div>

        //                     <div className="form-check form-switch mt-2">
        //                         <input className="form-check-input" type="checkbox" defaultChecked />
        //                         <label className="form-check-label">
        //                             Show Online Status
        //                         </label>
        //                     </div>
        //                 </div>
        //             </div>

        //             {/* Notifications */}
        //             <div className="card bg-black text-white mb-3">
        //                 <div className="card-body">
        //                     <h5 className="card-title">Notifications</h5>

        //                     <div className="form-check mt-2">
        //                         <input className="form-check-input" type="checkbox" defaultChecked />
        //                         <label className="form-check-label">
        //                             Message Notifications
        //                         </label>
        //                     </div>

        //                     <div className="form-check mt-2">
        //                         <input className="form-check-input" type="checkbox" />
        //                         <label className="form-check-label">
        //                             Email Notifications
        //                         </label>
        //                     </div>
        //                 </div>
        //             </div>

        //             {/* Security */}
        //             <div className="card bg-black text-white mb-5">
        //                 <div className="card-body">
        //                     <h5 className="card-title">Security</h5>

        //                     <button className="btn btn-outline-info btn-sm mt-2">
        //                         Change Password
        //                     </button>
        //                 </div>
        //             </div>

        //             {/* Logout (BOTTOM) */}
        //             <div className="position-fixed bottom-0 start-0 w-100 bg-black p-3 border-top">
        //                 <div className="container">
        //                     <button className="btn btn-danger w-100">
        //                         Logout
        //                     </button>
        //                 </div>
        //             </div>

        //         </div>
        //     </div>
        // </div>
    )
}

export default settings