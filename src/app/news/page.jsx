'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'

const newsData = [
    {
        id: 1,
        title: "NEPHY Winter Championship Announced",
        category: "Tournament",
        date: "2026-11-10",
        content: "The biggest NEPHY winter tournament is coming with a prize pool of ₹5,00,000. Players from across the region can participate in Valorant and BGMI competitions.",
    },
    {
        id: 2,
        title: "New Organisation Partnership",
        category: "Announcement",
        date: "2026-01-15",
        content: "NEPHY officially partners with Phantom Esports to bring new training programs and tournaments for upcoming players.",
    },
    {
        id: 3,
        title: "Spring Invitational Event",
        category: "Event",
        date: "2026-03-05",
        content: "Top teams will compete in the Spring Invitational LAN event. Fans can watch live streams and attend meet & greet sessions.",
    },
    {
        id: 4,
        title: "Server Maintenance Update",
        category: "Announcement",
        date: "2026-02-01",
        content: "Scheduled maintenance will improve matchmaking performance and reduce latency issues across all regions.",
    },
]

const NewsPage = () => {
    const router = useRouter()

    const [search, setSearch] = useState("")
    const [category, setCategory] = useState("All")
    const [month, setMonth] = useState("All")
    const [expanded, setExpanded] = useState(null)

    const filteredNews = newsData.filter(news => {

        const matchesSearch = news.title.toLowerCase().includes(search.toLowerCase())

        const matchesCategory =
            category === "All" || news.category === category

        const matchesMonth =
            month === "All" ||
            new Date(news.date).getMonth() + 1 === Number(month)

        return matchesSearch && matchesCategory && matchesMonth
    })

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
                <h2 className="fw-bold mb-4 text-center">📰 Gaming News & Updates</h2>

                {/* FILTER BAR */}
                <div className="row g-3 mb-4">

                    {/* Search */}
                    <div className="col-md-4">
                        <input
                            type="text"
                            className="form-control bg-black text-white border-secondary"
                            placeholder="Search news..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    {/* Category */}
                    <div className="col-md-4">
                        <select
                            className="form-select bg-black text-white border-secondary"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            <option>All</option>
                            <option>Tournament</option>
                            <option>Announcement</option>
                            <option>Event</option>
                        </select>
                    </div>

                    {/* Month */}
                    <div className="col-md-4">
                        <select
                            className="form-select bg-black text-white border-secondary"
                            value={month}
                            onChange={(e) => setMonth(e.target.value)}
                        >
                            <option value="All">All Months</option>
                            <option value="1">January</option>
                            <option value="2">February</option>
                            <option value="3">March</option>
                            <option value="4">April</option>
                            <option value="5">May</option>
                            <option value="6">June</option>
                            <option value="7">July</option>
                            <option value="8">August</option>
                            <option value="9">September</option>
                            <option value="10">October</option>
                            <option value="11">November</option>
                            <option value="12">December</option>
                        </select>
                    </div>

                </div>

                {/* NEWS CARDS */}
                <div className="row g-4">

                    {filteredNews.length === 0 && (
                        <p className="text-center text-secondary">No news found</p>
                    )}

                    {filteredNews.map(news => (

                        <div className="col-lg-6" key={news.id}>

                            <div className="card bg-black text-white border-secondary shadow-lg h-100">

                                <div className="card-body d-flex flex-column">

                                    <span className="badge bg-info mb-2 align-self-start">
                                        {news.category}
                                    </span>

                                    <h5 className="card-title">{news.title}</h5>

                                    <small className="text-secondary mb-2">
                                        {new Date(news.date).toDateString()}
                                    </small>

                                    <p className="card-text">
                                        {expanded === news.id
                                            ? news.content
                                            : news.content.substring(0, 90) + "..."}
                                    </p>

                                    <button
                                        className="btn btn-outline-info btn-sm mt-auto"
                                        onClick={() =>
                                            setExpanded(expanded === news.id ? null : news.id)
                                        }
                                    >
                                        {expanded === news.id ? "Show Less" : "Read More"}
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </div>
    )
}

export default NewsPage
