import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function DashboardHome() {
  const [enrollments, setEnrollments] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const FRONTEND_ID = "e2552f0a-d5b1-4b81-9138-fbfd36f37e45";
  const BACKEND_ID = "fedc3dab-9914-4a50-8cb5-a2dfb0282ea4";
  const DATA_ID = "7c05eca2-affd-4afc-9ab9-cd452e173732";

  useEffect(() => {
    Promise.all([api.get("/dashboard"), api.get("/auth/me")])
      .then(([dashboardRes, userRes]) => {
        setEnrollments(dashboardRes.data.dashboard || []);
        setUser(userRes.data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const isFrontendUnlocked = enrollments.some(
    (c) => c.id === FRONTEND_ID && c.unlocked
  );

  const isBackendUnlocked = enrollments.some(
    (c) => c.id === BACKEND_ID && c.unlocked
  );

  const isDataUnlocked = enrollments.some(
    (c) => c.id === DATA_ID && c.unlocked
  );

  const enrolledPrograms =
    [isFrontendUnlocked, isBackendUnlocked, isDataUnlocked].filter(Boolean)
      .length;

  const completedWeeks = 0;
  const pointsEarned = 0;

  if (loading) return <p>Loading...</p>;

  const isNewUser = completedWeeks === 0;

  return (
    <div className="space-y-14">

      {/* HERO */}
      <div className="bg-[#0A1F44] rounded-3xl p-10 text-white relative overflow-hidden">

        <h2 className="text-3xl font-bold mb-3">
          Welcome back, {user?.full_name || "Developer"} 👋
        </h2>

        <p className="text-gray-200 text-lg">
          {isNewUser
            ? "Start your first week and begin your journey."
            : "Keep pushing. You're climbing higher."}
        </p>

        <button
          onClick={logout}
          className="absolute top-6 right-6 bg-[#B11226] px-5 py-2 rounded-xl text-sm font-semibold hover:opacity-90"
        >
          Logout
        </button>
      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-3 gap-8">
        <StatCard title="Enrolled Programs" value={enrolledPrograms} />
        <StatCard title="Completed Weeks" value={completedWeeks} />
        <StatCard title="Points Earned" value={pointsEarned} />
      </div>

      {/* PROGRAMS */}
      <section>
        <h3 className="text-2xl font-bold mb-6 text-[#0A1F44]">
          Your Programs
        </h3>

        <div className="grid md:grid-cols-3 gap-8">
          <CourseCard
            title="Frontend Development"
            unlocked={isFrontendUnlocked}
            link="/dashboard/courses/frontend"
          />
          <CourseCard
            title="Backend Development"
            unlocked={isBackendUnlocked}
            link="/dashboard/courses/backend"
          />
          <CourseCard
            title="Data Analysis"
            unlocked={isDataUnlocked}
            link="/dashboard/courses/data"
          />
        </div>
      </section>

      {/* LEADERBOARD */}
      <section>
        <h3 className="text-2xl font-bold mb-6 text-[#0A1F44]">
          Leaderboard
        </h3>

        <div className="grid md:grid-cols-3 gap-8">
          <LeaderCard name="Emmanuel" points={120} rank={1} />
          <LeaderCard name="Aisha" points={95} rank={2} />
          <LeaderCard name="Sanni" points={80} rank={3} />
        </div>
      </section>
    </div>
  );
}

/* COMPONENTS */

function StatCard({ title, value }) {
  return (
    <div className="bg-white rounded-3xl p-8 shadow-md border border-gray-100 hover:shadow-xl transition">
      <p className="text-gray-500 text-sm mb-3">{title}</p>
      <h4 className="text-4xl font-extrabold text-[#0A1F44]">
        {value}
      </h4>
    </div>
  );
}

function CourseCard({ title, unlocked, link }) {
  const Wrapper = unlocked ? Link : "div";

  return (
    <Wrapper
      to={link}
      className="rounded-3xl border bg-white shadow-md hover:shadow-xl transition relative"
    >
      <div className="h-24 bg-[#0A1F44] rounded-t-3xl" />

      <div className="p-6">
        <h4 className="font-bold text-lg text-[#0A1F44]">
          {title}
        </h4>

        <p className="text-sm text-gray-500 mt-2">
          10 Weeks Program
        </p>

        <div className="mt-5">
          {unlocked ? (
            <span className="bg-[#B11226]/10 text-[#B11226] px-4 py-1 rounded-full text-sm font-semibold">
              Active
            </span>
          ) : (
            <span className="bg-gray-100 text-gray-400 px-4 py-1 rounded-full text-sm font-semibold">
              Locked
            </span>
          )}
        </div>
      </div>

      {!unlocked && (
        <div className="absolute inset-0 bg-white/70 flex items-center justify-center text-[#B11226] font-bold rounded-3xl">
          Enroll to Unlock
        </div>
      )}
    </Wrapper>
  );
}

function LeaderCard({ name, points, rank }) {
  return (
    <div className="bg-white rounded-3xl p-8 shadow-md text-center border border-gray-100">
      <div className="w-14 h-14 mx-auto rounded-full bg-[#B11226] text-white flex items-center justify-center font-bold text-lg">
        {rank}
      </div>

      <h4 className="mt-5 font-bold text-lg text-[#0A1F44]">
        {name}
      </h4>

      <p className="text-gray-500 mt-2">
        {points} pts
      </p>
    </div>
  );
}
