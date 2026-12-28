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

      const complaints = data.complaints || [];

      setComplaints(complaints);

      setStats({
        total: complaints.length,
        pending: complaints.filter(
          (c) => c.status === "Pending"
        ).length,

        inProgress: complaints.filter(
          (c) => c.status === "In Progress"
        ).length,

        resolved: complaints.filter(
          (c) => c.status === "Resolved"
        ).length,
      });

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6 lg:p-8">

      <WelcomeBanner />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">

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

      </div>

      <div className="mt-10">
        <QuickActions />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-10">

        <div className="xl:col-span-2">
          <LatestComplaint complaint={complaints[0]} />
        </div>

        <AISmartInsights complaints={complaints}  />

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-10">

        <div className="xl:col-span-2">
          <RecentComplaints complaints={complaints} />
        </div>

        <div className="space-y-6">
          <NotificationPanel complaints={complaints} />
          <HelpfulTips />
        </div>
      </div>

      <div className="mt-10">
        <ComplaintTimeline complaints={complaints} />
      </div>

    </div>
  );
};

export default Dashboard;