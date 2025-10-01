import React, { useState, useEffect } from "react";
import {Link} from "react-router-dom";

export default function DoctorList() {
  const [dr, setDr] = useState("");
  const [nr, setNr] = useState([]);
  const [loading, setLoading] = useState(false);

  // Example: fetch data on mount
  useEffect(() => {
    setLoading(true);
    fetch("https://dummyjson.com/users") // Replace with real API endpoint
      .then((res) => res.json())
      .then((data) => {
        if (!data || data === "404") {
          setNr([]);
        } else {
          setNr(data);
        }
      })
      .catch(() => setNr([]))
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Searching for doctor:", dr);
    // you can filter nr state here if needed
  };

  return (
    <div className="min-h-screen bg-red-500">
      {/* Header */}
      <div className="h-20 w-full bg-green-500 flex items-center justify-center">
        <h1 className="font-bold text-[53px]">Doctor List</h1>
      </div>

      {/* Main Content */}
      <div className="flex h-[calc(100vh-80px)]">
        {/* Sidebar */}
        <aside className="w-1/4 bg-stone-500 p-4 flex flex-col gap-4">
          <form onSubmit={handleSearch}>
            <input
              value={dr}
              type="search"
              onChange={(e) => setDr(e.target.value)}
              placeholder="Search doctor by name or specialty..."
              className="w-full h-12 px-2 bg-zinc-300 text-blue-500 border rounded"
            />
          </form>

          <select className="h-10 bg-fuchsia-400 border rounded font-bold px-2">
            <option>Location</option>
            <option>City</option>
            <option>Hospital / Clinic</option>
            <option>Sahiwal</option>
            <option>Okara</option>
            <option>Lahore</option>
            <option>Karachi</option>
            <option>Islamabad</option>
            <option>Multan</option>
            <option>Faisalabad</option>
          </select>

          <div className="h-10 px-2 font-bold">
            {loading && <p>Loading...</p>}
            {!loading && nr.length === 0 && <p>No Data Found</p>}
            {!loading &&
              nr.length > 0 &&
              nr.map((doctor, i) => <h3 key={i}>{doctor.name}</h3>)}
          </div>

          <select className="h-10 bg-fuchsia-400 border rounded font-bold px-2">
            <option>Availability</option>
            <option>Morning</option>
            <option>Afternoon</option>
            <option>Evening</option>
            <option>Night</option>
            <option>Weekend</option>
            <option>All Days</option>
          </select>
        </aside>

        {/* Doctors Section */}
        <section className="w-3/4 bg-rose-500 p-6 overflow-y-auto">
          <div className="text-[47px] font-bold text-center mb-6">
            <h1>Available Doctors</h1>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {[
              { name: "Dr. Sarah", img: "/dr1.jpg", bg: "bg-green-400" },
              { name: "Dr. Ali", img: "/dr2.jpg", bg: "bg-pink-400" },
              { name: "Dr. Hassan", img: "/dr3.jpg", bg: "bg-green-400" },
              { name: "Dr. Amna", img: "/dr4.jpg", bg: "bg-pink-400" },
            ].map((doctor, index) => (
              <div
                key={index}
                className={`${doctor.bg} p-6 rounded shadow flex flex-col items-center`}
              >
                <h1 className="text-xl font-semibold mb-4">{doctor.name}</h1>
                <img
                  src={doctor.img}
                  alt={doctor.name}
                  className="w-32 h-32 object-cover rounded-full"
                />
                <button className="bg-cyan-50 border border-2 rounded-[12px] text-black shadow-md hover:bg-amber-700 hover:text-white transition duration-300 mt-4">
                  <Link to="/About">
                  Book Appointment
                  </Link>
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
