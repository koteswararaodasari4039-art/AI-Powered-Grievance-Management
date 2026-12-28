import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-14 pb-8">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

        {/* Project Info */}
        <div>
          <h2 className="text-2xl font-bold text-blue-400">
            AI Grievance
          </h2>

          <p className="mt-4 text-gray-400">
            AI Powered Public Grievance Resolution System developed to
            improve transparency, accountability and faster complaint
            resolution.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">
            Quick Links
          </h3>

          <ul className="space-y-3 text-gray-400">
            <li>
              <Link to="/"   onClick={() => window.scrollTo(0, 0)} className="hover:text-white transition">Home</Link>
            </li>
            <li>
              <Link to="/about"  onClick={() => window.scrollTo(0, 0)} className="hover:text-white transition">About</Link>
            </li>
            <li>
              <Link to="/submit-complaint"  onClick={() => window.scrollTo(0, 0)} className="hover:text-white transition">Raise Complaint</Link>
            </li>
            <li>
              <Link to="/track"  onClick={() => window.scrollTo(0, 0)}  className="hover:text-white transition">Track Grievance</Link>
            </li>
            <li>
              <Link to="/contact"  onClick={() => window.scrollTo(0, 0)} className="hover:text-white transition">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold mb-4">
            Contact
          </h3>

          <div className="space-y-4 text-gray-400">

            <p className="flex items-center gap-3">
              <FaMapMarkerAlt />
              Vijayawada,Andhra Pradesh
            </p>

            <p className="flex items-center gap-3">
              <FaPhone />
              +91 8106014039
            </p>

            <p className="flex items-center gap-3">
              <FaEnvelope />
              koteswararaodasari4039@gmail.com
            </p>

          </div>
        </div>

        {/* Social */}
        <div>

          <h3 className="text-xl font-semibold mb-4">
            Follow Us
          </h3>

          <div className="flex gap-5 text-2xl">

            <FaFacebook className="hover:text-blue-500 cursor-pointer" />

            <FaTwitter className="hover:text-sky-400 cursor-pointer" />

            <FaLinkedin className="hover:text-blue-400 cursor-pointer" />

            <FaInstagram className="hover:text-pink-500 cursor-pointer" />

          </div>

        </div>

      </div>

      <hr className="my-8 border-gray-700" />

      <div className="text-center text-gray-500">
        © 2026 AI Public Grievance Resolution System | All Rights Reserved
        <p className="mt-2 text-sm">
    Developed by <span className="font-semibold text-blue-500">Dasari Poorna Chandra Koteswara rao</span>
  </p>
      </div>

    </footer>
  );
};

export default Footer;