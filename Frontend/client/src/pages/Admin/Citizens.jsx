import { useEffect, useState } from "react";
import { getAllCitizens } from "../../api/adminApi";
import {
  FaUsers,
  FaSearch,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaSpinner,
  FaUserCheck,
} from "react-icons/fa";

const Citizens = () => {
  const [citizens, setCitizens] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCitizens();
  }, []);

  const loadCitizens = async () => {
    try {
      const res = await getAllCitizens();
      const list = res.data?.citizens || [];
      setCitizens(list);
      setFiltered(list);
    } catch (err) {
      console.error("Failed to load citizens:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (search.trim() === "") {
      setFiltered(citizens);
    } else {
      const q = search.toLowerCase();
      setFiltered(
        citizens.filter(
          (c) =>
            c.fullName?.toLowerCase().includes(q) ||
            c.email?.toLowerCase().includes(q) ||
            c.phone?.includes(q) ||
            c.address?.toLowerCase().includes(q)
        )
      );
    }
  }, [search, citizens]);

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
            Registered Citizens
          </h1>
          <p className="text-slate-500 mt-1">
            Directory of registered community members and civic complainants.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-200">
            <span className="text-xs text-slate-400 font-bold uppercase">Total Citizens</span>
            <p className="text-xl font-bold text-indigo-600">{citizens.length}</p>
          </div>
        </div>
      </div>

      {/* Search Input */}
      <div className="bg-white rounded-2xl shadow-sm p-4 md:p-6 mb-6 border border-slate-100">
        <div className="relative max-w-md">
          <FaSearch className="absolute left-4 top-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search citizen by name, email, phone, location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <FaSpinner className="animate-spin text-3xl text-blue-600" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-sm text-slate-400">
          <FaUsers className="text-5xl mx-auto mb-3 text-slate-300" />
          <p className="text-lg font-semibold text-slate-600">No citizens found</p>
          <p className="text-sm mt-1">Try modifying your search keywords.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-slate-100">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 uppercase text-xs tracking-wider">
                <tr>
                  <th className="p-4 pl-6">Citizen</th>
                  <th className="p-4">Contact Details</th>
                  <th className="p-4">Residential Location</th>
                  <th className="p-4">Registration Date</th>
                  <th className="p-4">Account Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filtered.map((c) => (
                  <tr key={c._id} className="hover:bg-slate-50/80 transition">
                    <td className="p-4 pl-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 text-white font-bold flex items-center justify-center shadow-sm">
                          {c.fullName?.charAt(0).toUpperCase() || "C"}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800">{c.fullName}</p>
                          <p className="text-xs text-slate-400">ID: {c._id.slice(-6)}</p>
                        </div>
                      </div>
                    </td>

                    <td className="p-4">
                      <p className="text-slate-700 flex items-center gap-2 text-xs">
                        <FaEnvelope className="text-slate-400" /> {c.email}
                      </p>
                      <p className="text-slate-500 flex items-center gap-2 text-xs mt-1">
                        <FaPhone className="text-slate-400" /> {c.phone || "N/A"}
                      </p>
                    </td>

                    <td className="p-4 text-slate-600 text-xs">
                      {c.address ? (
                        <span className="flex items-center gap-1.5">
                          <FaMapMarkerAlt className="text-red-400 shrink-0" />
                          {c.address}
                        </span>
                      ) : (
                        <span className="text-slate-400">Not provided</span>
                      )}
                    </td>

                    <td className="p-4 text-slate-500 text-xs">
                      <span className="flex items-center gap-1.5">
                        <FaCalendarAlt className="text-slate-400" />
                        {new Date(c.createdAt).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </td>

                    <td className="p-4">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">
                        <FaUserCheck className="text-[10px]" /> Verified Citizen
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Citizens;