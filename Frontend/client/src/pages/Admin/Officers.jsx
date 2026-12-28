import { useEffect, useState } from "react";
import { getAllOfficers } from "../../api/adminApi";
import {
  FaUserShield,
  FaSearch,
  FaBuilding,
  FaEnvelope,
  FaPhone,
  FaCheckCircle,
  FaSpinner,
} from "react-icons/fa";

const Officers = () => {
  const [officers, setOfficers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedDept, setSelectedDept] = useState("All Departments");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOfficers();
  }, []);

  const loadOfficers = async () => {
    try {
      const res = await getAllOfficers();
      const list = res.data?.officers || [];
      setOfficers(list);
      setFiltered(list);
    } catch (err) {
      console.error("Failed to load officers:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let result = [...officers];

    if (search.trim() !== "") {
      const q = search.toLowerCase();
      result = result.filter(
        (o) =>
          o.fullName?.toLowerCase().includes(q) ||
          o.email?.toLowerCase().includes(q) ||
          o.phone?.includes(q) ||
          o.department?.toLowerCase().includes(q)
      );
    }

    if (selectedDept !== "All Departments") {
      result = result.filter((o) => o.department === selectedDept);
    }

    setFiltered(result);
  }, [search, selectedDept, officers]);

  const departments = [
    "All Departments",
    ...new Set(officers.map((o) => o.department).filter(Boolean)),
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
            Officer Management
          </h1>
          <p className="text-slate-500 mt-1">
            View field officers, manage department allocations, and verify jurisdictional workloads.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-200">
            <span className="text-xs text-slate-400 font-bold uppercase">Total Officers</span>
            <p className="text-xl font-bold text-blue-600">{officers.length}</p>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl shadow-sm p-4 md:p-6 mb-6 border border-slate-100 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
          <FaSearch className="absolute left-4 top-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search officer by name, email, department..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
        </div>

        <div className="w-full md:w-64">
          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="w-full p-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm text-slate-700 bg-white"
          >
            {departments.map((dept, index) => (
              <option key={index} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Officers Table */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <FaSpinner className="animate-spin text-3xl text-blue-600" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-sm text-slate-400">
          <FaUserShield className="text-5xl mx-auto mb-3 text-slate-300" />
          <p className="text-lg font-semibold text-slate-600">No officers found</p>
          <p className="text-sm mt-1">Try adjusting your search criteria or department filter.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-slate-100">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 uppercase text-xs tracking-wider">
                <tr>
                  <th className="p-4 pl-6">Officer</th>
                  <th className="p-4">Department</th>
                  <th className="p-4">Contact</th>
                  <th className="p-4">Designation</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filtered.map((officer) => (
                  <tr key={officer._id} className="hover:bg-slate-50/80 transition">
                    <td className="p-4 pl-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold flex items-center justify-center shadow-sm">
                          {officer.fullName?.charAt(0).toUpperCase() || "O"}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800">{officer.fullName}</p>
                          <p className="text-xs text-slate-400">ID: {officer.employeeId || officer._id.slice(-6)}</p>
                        </div>
                      </div>
                    </td>

                    <td className="p-4 font-medium text-slate-700">
                      <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 px-3 py-1 rounded-lg text-xs font-semibold">
                        <FaBuilding className="text-[10px]" />
                        {officer.department || "General Municipal"}
                      </span>
                    </td>

                    <td className="p-4">
                      <p className="text-slate-700 flex items-center gap-2 text-xs">
                        <FaEnvelope className="text-slate-400" /> {officer.email}
                      </p>
                      <p className="text-slate-500 flex items-center gap-2 text-xs mt-1">
                        <FaPhone className="text-slate-400" /> {officer.phone || "N/A"}
                      </p>
                    </td>

                    <td className="p-4 text-slate-600">
                      {officer.designation || "Field Inspection Officer"}
                    </td>

                    <td className="p-4">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">
                        <FaCheckCircle className="text-[10px]" /> Active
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

export default Officers;