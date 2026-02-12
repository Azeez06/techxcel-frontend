import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../../api/axios";

/* FRONTEND COURSE WEEKS */
const weeks = [
  { id: 1, title: "Week 1 — Web & HTML Foundations", route: "Weekone" },
  { id: 2, title: "Week 2 — CSS Fundamentals", route: "Weektwo" },
  { id: 3, title: "Week 3 — Layouts & Responsive Design", route: "Weekthree" },
  { id: 4, title: "Week 4 — Advanced CSS & Mini Project", route: "Weekfour" },
  { id: 5, title: "Week 5 — JavaScript Fundamentals", route: "Weekfive" },
  { id: 6, title: "Week 6 — JavaScript & the DOM", route: "Weeksix" },
  { id: 7, title: "Week 7 — Modern JavaScript (ES6+)", route: "Weekseven" },
  { id: 8, title: "Week 8 — React Fundamentals", route: "Weekeight" },
  { id: 9, title: "Week 9 — React State & Routing", route: "Weeknine" },
  { id: 10, title: "Week 10 — Tailwind CSS & UI Systems", route: "Weekten" },
  { id: 11, title: "Week 11 — Final Project & Deployment", route: "Weekeleven" },
];

export default function FrontendCourse() {
  const [highestSubmittedWeek, setHighestSubmittedWeek] = useState(0);

  useEffect(() => {
    api.get("/submissions/my")
      .then(res => {
        if (!res.data.length) return;

        const highest = Math.max(
          ...res.data.map(s => s.week_number)
        );

        setHighestSubmittedWeek(highest);
      })
      .catch(console.error);
  }, []);

  const isUnlocked = (weekId) => {
    // Week 1 always unlocked
    if (weekId === 1) return true;

    // Unlock next week after submission
    return weekId <= highestSubmittedWeek + 1;
  };

  return (
    <section className="bg-[#FAF7F2] py-20">
      <div className="max-w-6xl mx-auto px-8">

        <h1 className="text-4xl font-extrabold text-[#0A1F44] mb-14">
          Frontend Development Course
        </h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {weeks.map((week) => {
            const unlocked = isUnlocked(week.id);

            return unlocked ? (
              <Link
                key={week.id}
                to={`/dashboard/courses/frontend/${week.route}`}
                className="group bg-white border border-gray-200 rounded-3xl p-7 hover:shadow-xl transition"
              >
                <h3 className="text-lg font-extrabold text-[#0A1F44] mb-3 group-hover:text-red-600 transition">
                  {week.title}
                </h3>

                <span className="inline-block mt-6 text-sm font-semibold text-red-600">
                  View week →
                </span>
              </Link>
            ) : (
              <div
                key={week.id}
                className="bg-gray-100 border rounded-3xl p-7 opacity-60 cursor-not-allowed relative"
              >
                <h3 className="text-lg font-extrabold text-gray-500 mb-3">
                  {week.title}
                </h3>

                <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-bold text-sm">
                  🔒 Locked
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
