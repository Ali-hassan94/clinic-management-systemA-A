import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-blue-600 text-white shadow-md flex justify-between items-center px-8 py-4">
  
      <nav className="flex gap-6">
        <Link to="/">Home</Link>
        <Link to="/appointment">Appointment</Link>
        <Link to="/doctors">Doctors</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/doctorlist">Doctors List</Link>
      </nav>

  
      <div>
        <Link to="/login">Login</Link>
      </div>
    </header>
  );
}
