import React, { useEffect, useState } from "react";

export default function About() {
  const [doctors, setDoctors] = useState([]);

  // Fetch doctors data
  useEffect(() => {
    fetch("/Alldoctor.json") // public folder me file rakho
      .then((res) => res.json())
      .then((data) => setDoctors(data))
      .catch((err) => console.error("Error fetching doctors:", err));
  }, []);

  return (
    <div className="bg-amber-100 min-h-screen w-full">
      {/* Heading */}
      <h1 className="font-bold text-[32px] text-center pt-10 px-6">
        Caring With Your Health with Compassion, Expertise and Trust
      </h1>

      {/* About sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-12 py-12">
        <div className="bg-amber-300 rounded-lg shadow-md p-6">
          <h1 className="text-[25px] font-bold mb-3">Who We Are</h1>
          <p>. Established in 2015</p>
          <p>. More than 20 experienced doctors</p>
          <p>. Over 15,000 patients treated</p>
          <p>. Specialize in Cardiology, Pediatrics, and General Medicine</p>
        </div>

        <div className="bg-amber-300 rounded-lg shadow-md p-6">
          <h1 className="text-[25px] font-bold mb-3">Our Mission & Vision</h1>
          <p>
            <b>Mission:</b> To provide affordable and high-quality healthcare
            with a personal touch.
          </p>
          <p>
            <b>Vision:</b> To be the most trusted clinic in our community by
            2030.
          </p>
        </div>

        <div className="bg-amber-300 rounded-lg shadow-md p-6 col-span-1 md:col-span-2">
          <h1 className="text-[25px] font-bold mb-3">Why Choose Us?</h1>
          <p>✔ 24/7 Emergency Support</p>
          <p>✔ Modern Equipment & Technology</p>
          <p>✔ Patient-First Approach</p>
          <p>✔ Affordable Treatments</p>
        </div>
      </div>

      {/* Doctors Section */}
      <div className="bg-blue-600 h-auto py-12 px-6">
        <h1 className="font-bold text-[32px] text-center text-white mb-10">
          Our Team and All Doctors
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-8">
          {doctors.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-lg shadow-md p-6 text-center"
            >
              <img
                src={doc.image}
                alt={doc.name}
                className="w-28 h-28 mx-auto rounded-full object-cover mb-4"
              />
              <h3 className="text-lg font-semibold">{doc.name}</h3>
              <p className="text-blue-600 font-medium">{doc.specialty}</p>
              <p className="text-gray-600 text-sm mt-1">
                Experience: {doc.experience}
              </p>
              <p className="text-gray-500 text-sm">
                Availability: {doc.availability}
              </p>
            </div>
          ))}
        </div> 
       </div>

    </div>
  );
}
