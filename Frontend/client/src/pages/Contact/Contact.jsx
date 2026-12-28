import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaExclamationTriangle,
  FaPaperPlane,
  FaCheckCircle,
  FaQuestionCircle,
  FaChevronDown,
  FaChevronUp,
  FaBolt,
  FaShieldAlt,
} from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    category: "General Inquiry",
    subject: "",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);

    // Simulate sending message
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        category: "General Inquiry",
        subject: "",
        message: "",
      });
    }, 1000);
  };

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqs = [
    {
      q: "How does the system handle emergency hazards like a live wire breakdown?",
      a: "Our AI classification engine and keyword detector automatically detect emergency terms (wire breakdown, gas leak, open manhole, sparking transformer). The complaint is instantly tagged with 'High' priority, given an Emergency badge, and automatically sorted to the very top of all officer and admin dashboards for immediate dispatch.",
    },
    {
      q: "Can I track the status of my complaint without logging in?",
      a: "Yes! Use our public Track Status page (/track). Simply enter your Complaint ID (e.g. CMP-123456) to view real-time status updates, assigned officer details, and resolution history.",
    },
    {
      q: "How does the built-in Gemini AI Assistant help me?",
      a: "The citizen AI assistant guides you through identifying the responsible municipal department, checking typical SLA resolution windows, improving photo/video evidence quality, and drafting clear descriptions.",
    },
    {
      q: "What should I do if my grievance is not resolved within the SLA timeline?",
      a: "If a complaint exceeds its resolution deadline (48 hours for High priority, 3-5 days for Medium), it automatically triggers an escalation alert on the Administrator portal for supervisory review.",
    },
    {
      q: "Is there a direct phone number for immediate municipal emergencies?",
      a: "Yes, you can call the 24/7 Central Emergency Civic Line at 1916, or the Electricity Board hazard line at 1912 for snapped cables and electrical fires.",
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-900 text-white py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full mb-4">
            🏛️ Citizen Support & Redressal Helpdesk
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            We're Here to Help Resolve Your Civic Issues
          </h1>
          <p className="mt-4 text-blue-100 text-base sm:text-lg max-w-2xl mx-auto">
            Have questions about your complaint, need technical assistance, or wish to report a civic emergency? Reach out to our dedicated support teams.
          </p>
        </div>
      </section>

      {/* Emergency Hotlines Alert */}
      <section className="max-w-6xl mx-auto px-6 -mt-8 relative z-20">
        <div className="bg-gradient-to-r from-red-600 via-rose-600 to-red-700 text-white rounded-2xl shadow-xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-red-500/30">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center text-3xl shrink-0">
              <FaBolt className="text-yellow-300" />
            </div>
            <div>
              <span className="bg-black/20 text-white px-2.5 py-0.5 rounded-full text-xs font-black uppercase tracking-wider">
                Emergency Civic Hotlines
              </span>
              <h2 className="text-xl font-bold mt-1">Live Wire, Fire or Critical Safety Hazard?</h2>
              <p className="text-red-100 text-sm mt-0.5">
                For immediate life-safety emergencies, contact the 24/7 dedicated dispatch helplines directly:
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="tel:1912"
              className="bg-white text-red-600 hover:bg-red-50 px-4 py-2.5 rounded-xl font-bold text-sm shadow transition flex items-center gap-2"
            >
              <FaPhoneAlt /> Electricity / Wires: 1912
            </a>
            <a
              href="tel:1916"
              className="bg-red-900/60 hover:bg-red-900 border border-white/30 text-white px-4 py-2.5 rounded-xl font-bold text-sm transition flex items-center gap-2"
            >
              <FaPhoneAlt /> Municipal Control: 1916
            </a>
          </div>
        </div>
      </section>

      {/* Main Content: Contact Form + Info Cards */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Left Column: Contact Cards */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <div className="flex items-center gap-3 text-blue-600 mb-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-xl">
                  <FaMapMarkerAlt />
                </div>
                <h3 className="font-bold text-slate-800 text-lg">Central Secretariat</h3>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                Smart Governance & Public Grievance Directorate, <br />
                Municipal Administrative Complex, Block B, <br />
                Civic Center, New Delhi - 110001
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <div className="flex items-center gap-3 text-emerald-600 mb-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-xl">
                  <FaPhoneAlt />
                </div>
                <h3 className="font-bold text-slate-800 text-lg">Helplines</h3>
              </div>
              <p className="text-slate-600 text-sm">
                <strong>Toll-Free Support:</strong> 1800-111-2026 <br />
                <strong>Direct Officer Desk:</strong> +91 (011) 2345-6789 <br />
                <strong>Citizen Care WhatsApp:</strong> +91 98765 43210
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <div className="flex items-center gap-3 text-indigo-600 mb-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-xl">
                  <FaEnvelope />
                </div>
                <h3 className="font-bold text-slate-800 text-lg">Email Inquiries</h3>
              </div>
              <p className="text-slate-600 text-sm">
                <strong>General Support:</strong> support@smartgrievance.gov.in <br />
                <strong>Escalations:</strong> commissioner@smartgrievance.gov.in <br />
                <strong>Technical:</strong> tech-help@smartgrievance.gov.in
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <div className="flex items-center gap-3 text-amber-600 mb-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-xl">
                  <FaClock />
                </div>
                <h3 className="font-bold text-slate-800 text-lg">Working Hours</h3>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                <strong>Online Portal:</strong> 24 Hours / 7 Days a Week <br />
                <strong>Administrative Offices:</strong> Mon - Sat, 9:00 AM - 6:00 PM <br />
                <strong>Emergency Response Unit:</strong> Operates 24/7 without interruption
              </p>
            </div>
          </div>

          {/* Right Column: Contact & Message Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-lg border border-slate-200">
              <div className="mb-8">
                <span className="text-blue-600 font-bold uppercase text-xs tracking-wider">Send a Message</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 mt-1">
                  Citizen Feedback & Support Desk
                </h2>
                <p className="text-slate-500 text-sm mt-2">
                  Need assistance with an existing grievance or have feedback about municipal services? Fill out the form below.
                </p>
              </div>

              {submitted && (
                <div className="mb-6 p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-start gap-3">
                  <FaCheckCircle className="text-emerald-600 text-xl mt-0.5 shrink-0" />
                  <div>
                    <h4 className="font-bold text-base">Message Sent Successfully!</h4>
                    <p className="text-sm mt-0.5 text-emerald-700">
                      Thank you for contacting the Grievance Support Desk. Our team has received your inquiry and will respond within 24 hours.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Rajesh Kumar"
                      className="w-full border border-slate-300 rounded-xl px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="rajesh@example.com"
                      className="w-full border border-slate-300 rounded-xl px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full border border-slate-300 rounded-xl px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Inquiry Category *
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="w-full border border-slate-300 rounded-xl px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Complaint Status Follow-up">Complaint Status Follow-up</option>
                      <option value="Escalation Request">Officer Escalation Request</option>
                      <option value="Technical Issue">Portal / App Technical Issue</option>
                      <option value="Citizen Feedback">Citizen Feedback & Suggestion</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Subject / Complaint Reference ID *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Follow up on CMP-348219 regarding road repair"
                    className="w-full border border-slate-300 rounded-xl px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Message / Inquiry Details *
                  </label>
                  <textarea
                    rows={5}
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your inquiry or the assistance needed in detail..."
                    className="w-full border border-slate-300 rounded-xl p-4 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm leading-relaxed"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-slate-500">
                    🔒 Submissions are protected and routed directly to municipal supervisors.
                  </p>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold px-8 py-3.5 rounded-xl shadow-md transition duration-200 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {submitting ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        <FaPaperPlane />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions (FAQ) Accordion */}
      <section className="bg-slate-100 py-16 px-6 border-t border-slate-200">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-bold uppercase tracking-wider text-xs">Help & FAQs</span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-1">Frequently Asked Questions</h2>
            <p className="text-slate-600 text-sm mt-2">
              Common questions about complaint filing, AI priority detection, and resolution timelines.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden transition"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full p-5 text-left font-bold text-slate-800 flex items-center justify-between gap-4 hover:bg-slate-50 transition cursor-pointer"
                  >
                    <span className="flex items-center gap-3">
                      <FaQuestionCircle className="text-blue-600 shrink-0" />
                      <span>{faq.q}</span>
                    </span>
                    {isOpen ? (
                      <FaChevronUp className="text-slate-400 shrink-0" />
                    ) : (
                      <FaChevronDown className="text-slate-400 shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-slate-600 text-sm leading-relaxed border-t border-slate-100">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <p className="text-slate-600 text-sm">
              Looking for something else? Try chatting directly with our{" "}
              <Link to="/ai-assistant" className="text-blue-600 font-bold hover:underline">
                AI Grievance Assistant
              </Link>{" "}
              or file a new complaint on our{" "}
              <Link to="/submit-complaint" className="text-blue-600 font-bold hover:underline">
                Submission Portal
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;