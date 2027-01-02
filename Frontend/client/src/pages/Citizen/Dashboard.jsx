
import { useEffect, useState } from "react";

import WelcomeBanner from "../../components/Dashboard/WelcomeBanner";
import StatCard from "../../components/Dashboard/StatCard";
import QuickActions from "../../components/Dashboard/QuickActions";
import LatestComplaint from "../../components/Dashboard/LatestComplaint";
import AISmartInsights from "../../components/Dashboard/AISmartInsights";
import RecentComplaints from "../../components/Dashboard/RecentComplaints";
import NotificationPanel from "../../components/Dashboard/NotificationPanel";
import ComplaintTimeline from "../../components/Dashboard/ComplaintTimeline";
import HelpfulTips from "../../components/Dashboard/HelpfulTips";

import { getMyComplaints } from "../../api/complaintApi";

const Dashboard = () => {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
  });

  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const { data } = await getMyComplaints();

      const complaintList = data.complaints || [];

      setComplaints(complaintList);

      setStats({
        total: complaintList.length,
        pending: complaintList.filter(
          (c) => c.status === "Pending"
        ).length,
        inProgress: complaintList.filter(
          (c) => c.status === "In Progress"
        ).length,
        resolved: complaintList.filter(
          (c) => c.status === "Resolved"
        ).length,
      });
    } catch (error) {
      console.error("Failed to fetch complaints:", error);
    }
  };

  return (
    <main className="min-h-screen w-full min-w-0 overflow-x-hidden bg-slate-100">

      <div className="w-full max-w-7xl mx-auto min-w-0 px-3 py-4 sm:px-5 sm:py-6 lg:px-8 lg:py-8">

        {/* Welcome Section */}
        <section className="w-full min-w-0">
          <WelcomeBanner />
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 min-[360px]:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-5 lg:gap-6 mt-5 sm:mt-8">

          <StatCard
            title="Total Complaints"
            value={stats.total}
            color="border-blue-600"
          />

          <StatCard
            title="Pending"
            value={stats.pending}
            color="border-red-500"
          />

          <StatCard
            title="In Progress"
            value={stats.inProgress}
            color="border-yellow-500"
          />

          <StatCard
            title="Resolved"
            value={stats.resolved}
            color="border-green-600"
          />

        </section>

        {/* Quick Actions */}
        <section className="mt-6 sm:mt-10 min-w-0">
          <QuickActions />
        </section>

        {/* Latest Complaint and AI Insights */}
        <section className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6 mt-6 sm:mt-10 min-w-0">

          <div className="min-w-0 xl:col-span-2">
            <LatestComplaint complaint={complaints[0]} />
          </div>

          <div className="min-w-0">
            <AISmartInsights complaints={complaints} />
          </div>

        </section>

        {/* Recent Complaints and Notifications */}
        <section className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6 mt-6 sm:mt-10 min-w-0">

          <div className="min-w-0 xl:col-span-2">
            <RecentComplaints complaints={complaints} />
          </div>

          <div className="min-w-0 space-y-4 sm:space-y-6">
            <NotificationPanel complaints={complaints} />
            <HelpfulTips />
          </div>

        </section>

        {/* Complaint Timeline */}
        <section className="mt-6 sm:mt-10 min-w-0">
          <ComplaintTimeline complaints={complaints} />
        </section>

      </div>
    </main>
  );
};

export default Dashboard;
