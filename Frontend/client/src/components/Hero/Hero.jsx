import {
  FaArrowRight,
  FaClipboardCheck,
  FaSearchLocation,
  FaRobot,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-blue-600 text-white">

      <div className="max-w-7xl mx-auto px-6 py-24">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* LEFT */}

          <div>

            <span className="bg-blue-500/80 backdrop-blur-sm border border-blue-400/30 px-4 py-2 rounded-full text-sm inline-flex items-center gap-2 shadow-sm font-medium">
              🇮🇳 AI Powered Smart Governance
            </span>

            <h1 className="text-5xl lg:text-6xl font-extrabold mt-8 leading-tight tracking-tight">

              Public Grievance

              <br />

              Resolution

              <span className="text-yellow-400">
                {" "}System
              </span>

            </h1>

            <p className="mt-8 text-blue-100 text-lg leading-relaxed max-w-xl">

              Empowering citizens to report civic issues with instant AI triage,
              automated emergency hazard escalation, GPS location tracking,
              and real-time complaint monitoring.

            </p>

            <div className="flex flex-wrap gap-4 mt-10">

              <Link
                to="/login"
                className="bg-yellow-400 text-slate-950 px-8 py-4 rounded-xl font-bold hover:bg-yellow-300 hover:scale-105 active:scale-95 transition shadow-lg inline-flex items-center gap-2"
              >
                Raise Complaint <FaArrowRight className="text-sm" />
              </Link>

              <Link
                to="/login"
                className="border-2 border-white/80 text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-blue-900 active:scale-95 transition backdrop-blur-sm"
              >
                Track Status
              </Link>

            </div>

            <div className="flex flex-wrap gap-6 sm:gap-8 mt-12 text-sm sm:text-base font-medium">

              <div className="flex items-center gap-3">

                <FaRobot className="text-yellow-400 text-lg" />

                AI Auto-Prioritization

              </div>

              <div className="flex items-center gap-3">

                <FaSearchLocation className="text-yellow-400 text-lg" />

                GPS Geotagging

              </div>

              <div className="flex items-center gap-3">

                <FaClipboardCheck className="text-yellow-400 text-lg" />

                Fast Resolution

              </div>

            </div>

          </div>

          {/* RIGHT */}

          <div className="flex justify-center">

            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 to-blue-400 rounded-3xl blur-xl opacity-30 group-hover:opacity-60 transition duration-500"></div>
              <img
                src="/hero-civic.jpg"
                alt="AI Civic Grievance Resolution"
                className="relative rounded-3xl shadow-2xl w-full max-w-lg object-cover border-2 border-white/20 transform hover:scale-[1.01] transition duration-300"
              />
            </div>

          </div>

        </div>

      </div>

      {/* Floating Cards */}

      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 px-6 pb-14">

        <div className="bg-white text-black rounded-xl p-6 text-center shadow-xl">

          <h2 className="text-4xl font-bold text-blue-700">
            50K+
          </h2>

          <p>Citizens</p>

        </div>

        <div className="bg-white text-black rounded-xl p-6 text-center shadow-xl">

          <h2 className="text-4xl font-bold text-green-600">
            12K+
          </h2>

          <p>Resolved</p>

        </div>

        <div className="bg-white text-black rounded-xl p-6 text-center shadow-xl">

          <h2 className="text-4xl font-bold text-red-500">
            100+
          </h2>

          <p>Departments</p>

        </div>

        <div className="bg-white text-black rounded-xl p-6 text-center shadow-xl">

          <h2 className="text-4xl font-bold text-yellow-500">
            98%
          </h2>

          <p>Satisfaction</p>

        </div>

      </div>

    </section>
  );
};

export default Hero;