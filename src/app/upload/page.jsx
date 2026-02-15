'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'


const UploadPage = () => {
    const router = useRouter() 

    const [file, setFile] = useState(null)
    const [preview, setPreview] = useState(null)

    const handleFileChange = (e) => {
        const selected = e.target.files[0]
        if (!selected) return

        setFile(selected)
        setPreview(URL.createObjectURL(selected))
    }

    return (
        <div className="container-fluid bg-dark text-white min-vh-100 py-4">
            {/* 🔹 HEADER */}
            <div className="container mb-4">
                <div className="d-flex align-items-center justify-content-between border-bottom border-secondary pb-2">

                    {/* Back Button */}
                    <button
                        className="btn btn-outline-light btn-sm"
                        onClick={() => router.back()}
                    >
                        ← Back
                    </button>

                    {/* Website Name */}
                    <h4
                        className="fw-bold m-0 text-center"
                        style={{ cursor: "pointer" }}
                        onClick={() => router.push('/')}
                    >
                        NEPHY
                    </h4>

                    {/* Empty space for balance */}
                    <div style={{ width: "70px" }}></div>

                </div>
            </div>

            <div className="container">

                {/* HEADER */}
                <h2 className="mb-4 text-center fw-bold">Upload Content</h2>

                <div className="row g-4">

                    {/* LEFT SIDE — UPLOAD */}
                    <div className="col-lg-6">

                        <div className="card bg-black text-white border-secondary shadow-lg">
                            <div className="card-body">

                                <h5 className="mb-3">Upload Photo / Video</h5>

                                {/* Upload Area */}
                                <label
                                    htmlFor="fileInput"
                                    className="w-100 border border-secondary rounded p-5 text-center"
                                    style={{ cursor: "pointer", background: "#0f0f0f" }}
                                >
                                    {!preview && (
                                        <>
                                            <p className="mb-1 fs-5">Click to upload</p>
                                            <small className="text-secondary">
                                                Supports JPG, PNG, MP4, MOV
                                            </small>
                                        </>
                                    )}

                                    {preview && (
                                        <div>
                                            {file?.type?.startsWith("video") ? (
                                                <video src={preview} controls className="w-100 rounded" />
                                            ) : (
                                                <img src={preview} alt="preview" className="img-fluid rounded" />
                                            )}
                                        </div>
                                    )}
                                </label>

                                <input
                                    id="fileInput"
                                    type="file"
                                    accept="image/*,video/*"
                                    className="form-control mt-3"
                                    onChange={handleFileChange}
                                />

                            </div>
                        </div>

                    </div>

                    {/* RIGHT SIDE — DETAILS */}
                    <div className="col-lg-6">

                        <div className="card bg-black text-white border-secondary shadow-lg">
                            <div className="card-body">

                                <h5 className="mb-3">Post Details</h5>

                                {/* Title */}
                                <div className="mb-3">
                                    <label className="form-label">Title</label>
                                    <input
                                        type="text"
                                        className="form-control bg-dark text-white border-secondary"
                                        placeholder="Amazing clutch moment..."
                                    />
                                </div>

                                {/* Description */}
                                <div className="mb-3">
                                    <label className="form-label">Description</label>
                                    <textarea
                                        rows="3"
                                        className="form-control bg-dark text-white border-secondary"
                                        placeholder="Describe your gameplay..."
                                    />
                                </div>

                                {/* Game Category */}
                                <div className="mb-3">
                                    <label className="form-label">Game</label>
                                    <select className="form-select bg-dark text-white border-secondary">
                                        <option>Valorant</option>
                                        <option>BGMI</option>
                                        <option>Call of Duty</option>
                                        <option>Fortnite</option>
                                        <option>Free Fire</option>
                                        <option>Other</option>
                                    </select>
                                </div>

                                {/* Tags */}
                                <div className="mb-3">
                                    <label className="form-label">Tags</label>
                                    <input
                                        type="text"
                                        className="form-control bg-dark text-white border-secondary"
                                        placeholder="#clutch #gaming #highlight"
                                    />
                                </div>

                                {/* Privacy */}
                                <div className="mb-3">
                                    <label className="form-label">Privacy</label>
                                    <select className="form-select bg-dark text-white border-secondary">
                                        <option>Public</option>
                                        <option>Followers Only</option>
                                        <option>Private</option>
                                    </select>
                                </div>

                                {/* Allow Comments */}
                                <div className="form-check form-switch mb-3">
                                    <input className="form-check-input" type="checkbox" defaultChecked />
                                    <label className="form-check-label">Allow Comments</label>
                                </div>

                                {/* Upload Progress */}
                                <div className="mb-3">
                                    <label className="form-label">Upload Progress</label>
                                    <div className="progress">
                                        <div className="progress-bar bg-info" style={{ width: "0%" }}>
                                            0%
                                        </div>
                                    </div>
                                </div>

                                {/* Submit */}
                                <button className="btn btn-primary w-100 fw-bold">
                                    Upload Post
                                </button>

                            </div>
                        </div>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default UploadPage
