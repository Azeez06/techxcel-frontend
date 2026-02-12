import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Submission() {
  const [submissions, setSubmissions] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch logged-in user
  const fetchUser = async () => {
    try {
      const res = await api.get("/auth/me");
      setUser(res.data);
    } catch (err) {
      console.error(err);
    }
  };
useEffect(() => {
  api.get("/auth/me")
    .then(res => {
      console.log("Logged in user:", res.data);
    })
    .catch(console.error);
}, []);
  // Fetch submissions based on role
  const fetchSubmissions = async () => {
  try {
    const endpoint =
      user?.role === "admin"
        ? "/submissions/admin"   // ✅ correct
        : "/submissions/my";     // ✅ correct

    const res = await api.get(endpoint);
    setSubmissions(res.data);

  } catch (err) {
    console.error(err);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchUser();
  }, []);

  useEffect(() => {
    if (user) fetchSubmissions();
  }, [user]);

  if (loading) return <p>Loading...</p>;
  if (!user) return null;

  return (
    <div className="space-y-8">

      <h2 className="text-3xl font-bold text-[#0A1F44]">
        {user.role === "admin" ? "All Submissions" : "My Submissions"}
      </h2>

      {submissions.length === 0 && (
        <p className="text-gray-500">No submissions yet.</p>
      )}

      {user.role === "admin" ? (
        <AdminView
          submissions={submissions}
          refresh={fetchSubmissions}
        />
      ) : (
        <StudentView submissions={submissions} />
      )}
    </div>
  );
}



function StudentView({ submissions }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden border">

      {/* HEADER */}
      <div className="grid grid-cols-5 gap-6 px-6 py-4 bg-gray-50 text-sm font-semibold text-gray-600 border-b">
        <div>Assignment Name</div>
        <div>GitHub Submission</div>
        <div>Social Media</div>
        <div>Status</div>
        <div>Comment</div>
      </div>

      {/* ROWS */}
      {submissions.map((sub, index) => (
        <div
          key={sub.id}
          className={`grid grid-cols-5 gap-6 px-6 py-5 text-sm items-start 
            ${index !== submissions.length - 1 ? "border-b" : ""}
          `}
        >

          {/* Assignment Name */}
          <div>
            <p className="font-medium text-[#0A1F44]">
              Week {sub.week_number} Assignment
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {sub.title}
            </p>
          </div>

          {/* GitHub */}
          <div className="truncate">
            <a
              href={sub.github_link}
              target="_blank"
              className="text-[#0A1F44] hover:underline"
            >
              {sub.github_link}
            </a>
          </div>

          {/* Social */}
          <div className="truncate">
            <a
              href={sub.social_link}
              target="_blank"
              className="text-[#0A1F44] hover:underline"
            >
              {sub.social_link}
            </a>
          </div>

          {/* Status */}
          <div>
            <span
              className={`px-3 py-1 text-xs font-semibold rounded-md
                ${
                  sub.status === "graded"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }
              `}
            >
              {sub.status === "graded" ? "Marked" : "Pending"}
            </span>
          </div>

          {/* Comment */}
          <div className="text-gray-600">
            {sub.feedback ? sub.feedback : "— — —"}
          </div>

        </div>
      ))}

    </div>
  );
}



function AdminView({ submissions, refresh }) {
  const grade = async (id) => {
    const score = prompt("Enter Score:");
    const feedback = prompt("Enter Feedback:");

    if (!score) return;

    try {
      await api.put(`/submissions/admin/${id}/grade`, {
        score,
        feedback,
      });

      refresh();
    } catch (err) {
      console.error(err);
      alert("Grading failed");
    }
  };

  return (
    <div className="bg-white rounded-xl overflow-hidden border">

      {/* HEADER */}
      <div className="grid grid-cols-6 gap-6 px-6 py-4 bg-gray-50 text-sm font-semibold text-gray-600 border-b">
        <div>Student</div>
        <div>Assignment</div>
        <div>GitHub</div>
        <div>Social</div>
        <div>Status</div>
        <div>Action</div>
      </div>

      {submissions.map((sub, index) => (
        <div
          key={sub.id}
          className={`grid grid-cols-6 gap-6 px-6 py-5 text-sm items-start 
            ${index !== submissions.length - 1 ? "border-b" : ""}
          `}
        >

          {/* Student */}
          <div className="font-medium text-[#0A1F44]">
            {sub.full_name}
          </div>

          {/* Assignment */}
          <div>
            Week {sub.week_number}
            <p className="text-xs text-gray-500">{sub.title}</p>
          </div>

          {/* GitHub */}
          <div className="truncate">
            <a
              href={sub.github_link}
              target="_blank"
              className="text-[#0A1F44] hover:underline"
            >
              View Repo
            </a>
          </div>

          {/* Social */}
          <div>
            <a
              href={sub.social_link}
              target="_blank"
              className="text-[#0A1F44] hover:underline"
            >
              View Post
            </a>
          </div>

          {/* Status */}
          <div>
            <span
              className={`px-3 py-1 text-xs font-semibold rounded-md
                ${
                  sub.status === "graded"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }
              `}
            >
              {sub.status === "graded" ? "Marked" : "Pending"}
            </span>
          </div>

          {/* Action */}
          <div>
            {sub.status !== "graded" ? (
              <button
                onClick={() => grade(sub.id)}
                className="px-4 py-2 bg-[#B11226] text-white rounded-lg hover:opacity-90"
              >
                Mark
              </button>
            ) : (
              <div className="text-xs text-gray-600">
                Score: {sub.score}
              </div>
            )}
          </div>

        </div>
      ))}

    </div>
  );
}
