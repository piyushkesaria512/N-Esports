import React from 'react'

const page = () => {
    return (
        <div className="container-fluid min-vh-100 bg-dark text-white">
            <div className="row justify-content-center">
                <div className="col-12 col-md-8 col-lg-6 py-4">

                    <h2 className="mb-4">Edit Profile</h2>

                    {/* Profile Picture */}
                    <div className="card bg-black text-white mb-3">
                        <div className="card-body">
                            <h5 className="card-title">Profile Picture</h5>
                            <input type="file" className="form-control mt-2" />
                        </div>
                    </div>

                    {/* Background Image */}
                    <div className="card bg-black text-white mb-3">
                        <div className="card-body">
                            <h5 className="card-title">Background Image</h5>
                            <input type="file" className="form-control mt-2" />
                        </div>
                    </div>

                    {/* Bio */}
                    <div className="card bg-black text-white mb-3">
                        <div className="card-body">
                            <h5 className="card-title">Bio</h5>
                            <textarea
                                className="form-control mt-2"
                                rows="4"
                                placeholder="Tell something about yourself..."
                            />
                        </div>
                    </div>

                    {/* Username */}
                    <div className="card bg-black text-white mb-4">
                        <div className="card-body">
                            <h5 className="card-title">Username</h5>
                            <input
                                type="text"
                                className="form-control mt-2"
                                placeholder="Your username"
                            />
                        </div>
                    </div>

                    {/* Save Button */}
                    <button className="btn btn-primary w-100">
                        Save Changes
                    </button>

                </div>
            </div>
        </div>
    )
}

export default page