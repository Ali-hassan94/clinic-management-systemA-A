// import React, { useState, useEffect } from "react";
// import "./Home.css";

// export default function Home() {
//   const [datad, setDatad] = useState([]);
//   const [lod, setLod] = useState(true);

//   useEffect(() => {
//     fetch("/DoctorData.json")
//       .then((res) => res.json())
//       .then((data) => {
//         setDatad(data.arrdata);
//         setLod(false);
//       })
//       .catch(() => setLod(false));
//   }, []);

//   if (lod) {
//     return <p className="text-center mt-10">Loading...</p>;
//   }

//   return (
//     <div>
     
//       <div className="h-60 w-full bg-red-500 flex flex-col items-center justify-center">
//         <h1 className="text-white text-3xl font-bold">Book Doctor</h1>
//         <h2 className="text-white text-xl">Appointment Easily</h2>
//         <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded shadow">
//           Find A Doctor
//         </button>
//       </div>
//       <div className="bg-yellow-500 min-h-[300px] w-full flex flex-wrap gap-6 p-6">
//         {datad.map((s1) => (
//           <div
//             key={s1.id}
//             className="bg-green-400 p-4 rounded shadow border border-black w-64"
//           >
//             <p className="font-bold">{s1.name}</p>
//             <h1>{s1.type}</h1>
//             <h1>{s1.place}</h1>
//             <h2>{s1.Appointment}</h2>

//             {s1.Address && (
//               <div className="mt-2 text-sm">
//                 <h1>{s1.Address.Street}</h1>
//                 <p>{s1.Address.City}</p>
//                 <p>{s1.Address.Hospital}</p>
//                 <h1>{s1.Address.Country}</h1>
//               </div>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }




//Singe State and display diff places

// import React, { useState, useEffect } from "react";

// export default function Home() {
//   const [cmsData, setCmsData] = useState(null); // 👈 naam change kiya
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetch("/Cdata.json")
//       .then((res) => res.json())
//       .then((data) => {
//         setCmsData(data.mainobj); // 👈 poora object store kiya
//         setLoading(false);
//       })
//       .catch((err) => console.error("Error loading JSON:", err));
//   }, []);

//   if (loading) {
//     return <h1 className="text-center mt-10">Loading...</h1>;
//   }

//   return (
//     <div className="bg-cyan-600 min-h-screen w-full p-6">
//       {/* Header */}
//       <header className="flex items-center mb-10">
//         <h1 className="text-[32px] font-bold text-white">Welcome to CMS</h1>
//         <img
//           src="dr4.jpg"
//           alt="doctor"
//           className="h-16 w-16 rounded-full ml-auto"
//         />
//       </header>

//       {/* Summary Cards */}
//       <div className="grid grid-cols-4 gap-6 mb-10">
//         <div className="p-6 bg-amber-900 text-white rounded">
//           Appointments Today: {cmsData.summary.appointmentsToday}
//         </div>
//         <div className="p-6 bg-amber-900 text-white rounded">
//           Total Patients: {cmsData.summary.totalPatients}
//         </div>
//         <div className="p-6 bg-amber-900 text-white rounded">
//           Pending Reports: {cmsData.summary.pendingReports}
//         </div>
//         <div className="p-6 bg-amber-900 text-white rounded">
//           Staff On Duty: {cmsData.summary.staffOnDuty}
//         </div>
//       </div>

//       {/* Today Appointments */}
//       <div className="bg-amber-100 p-6 rounded">
//         <h1 className="text-[30px] font-bold mb-4">Today Appointments</h1>
//         <table className="w-full border-collapse">
//           <thead>
//             <tr className="bg-amber-800 text-white text-center h-12 font-bold text-[18px]">
//               <td>Name</td>
//               <td>Time</td>
//               <td>Reason</td>
//               <td>Status</td>
//             </tr>
//           </thead>
//           <tbody>
//             {cmsData.appointments.map((t1, index) => (
//               <tr
//                 key={index}
//                 className="text-center bg-white border-b hover:bg-gray-100"
//               >
//                 <td className="py-2">{t1.name}</td>
//                 <td>{t1.time}</td>
//                 <td>{t1.reason}</td>
//                 <td>{t1.status}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Recent Patients */}
//       <div className="bg-white mt-10 p-6 rounded shadow">
//         <h1 className="text-[24px] font-bold mb-4">Recent Patients</h1>
//         <ul>
//           {cmsData.recentPatients.map((p, index) => (
//             <li key={index} className="py-2 border-b">
//               {p.name} – Last Visit: {p.lastVisit}
//             </li>
//           ))}
//         </ul>
//       </div>
//     </div>
//   );
// }



// Multiple State use fetch display dif plaes

import React, { useState, useEffect } from "react";

export default function Home() {
  const [summary, setSummary] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [recentPatients, setRecentPatients] = useState([]); // ✅ new state
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/Cdata.json")
      .then((res) => res.json())
      .then((data) => {
        setSummary(data.mainobj.summary);
        setAppointments(data.mainobj.appointments);
        setRecentPatients(data.mainobj.recentPatients); // ✅ set recent patients
        setLoading(false);
      })
      .catch((err) => console.error("Error loading JSON:", err));
  }, []);

  if (loading) {
    return <h1 className="text-center mt-10">Loading...</h1>;
  }

  return (
    <div className="bg-cyan-600 min-h-screen w-full p-6">
      {/* Header */}
      <header className="flex items-center mb-10">
        <h1 className="text-[32px] font-bold text-white">Welcome to CMS</h1>
        <img
          src="dr4.jpg"
          alt="doctor"
          className="h-16 w-16 rounded-full ml-auto"
        />
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-6 mb-10">
        <div className="p-6 bg-amber-900 text-white rounded">
          Appointments Today: {summary.appointmentsToday}
        </div>
        <div className="p-6 bg-amber-900 text-white rounded">
          Total Patients: {summary.totalPatients}
        </div>
        <div className="p-6 bg-amber-900 text-white rounded">
          Pending Reports: {summary.pendingReports}
        </div>
        <div className="p-6 bg-amber-900 text-white rounded">
          Staff On Duty: {summary.staffOnDuty}
        </div>
      </div>

      {/* Today Appointments */}
      <div className="bg-amber-100 p-6 rounded mb-10">
        <h1 className="text-[30px] font-bold mb-4">Today Appointments</h1>
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-amber-800 text-white text-center h-12 font-bold text-[18px]">
              <th>Name</th>
              <th>Time</th>
              <th>Reason</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((t1, index) => (
              <tr
                key={index}
                className="text-center bg-white border-b hover:bg-gray-100"
              >
                <td className="py-2">{t1.name}</td>
                <td>{t1.time}</td>
                <td>{t1.reason}</td>
                <td>{t1.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Recent Patients */}
      <div className="bg-amber-900 p-6 rounded text-white">
        <h2 className="text-[28px] font-bold mb-4">Recent Patients</h2>
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-green-700 h-12">
              <th>Name</th>
              <th>Last Visit</th>
            </tr>
          </thead>
          <tbody>
            {recentPatients.map((r1, index) => (
              <tr
                key={index}
                className="text-center bg-amber-100 text-black border-b"
              >
                <td className="py-2">{r1.name}</td>
                <td>{r1.lastVisit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
