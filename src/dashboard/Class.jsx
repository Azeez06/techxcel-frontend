import { useEffect, useState } from "react";

export default function Class() {
  const [sessions, setSessions] = useState([]);

  const COURSE_START = new Date("2026-04-02"); // First Thursday
  const TOTAL_WEEKS = 11;
  const CLASS_DURATION_HOURS = 2;

  // 🔥 PASTE YOUR 11 LINKS HERE
  const MEET_LINKS = [
    "https://meet.google.com/week1",
    "https://meet.google.com/week2",
    "https://meet.google.com/week3",
    "https://meet.google.com/week4",
    "https://meet.google.com/week5",
    "https://meet.google.com/week6",
    "https://meet.google.com/week7",
    "https://meet.google.com/week8",
    "https://meet.google.com/week9",
    "https://meet.google.com/week10",
    "https://meet.google.com/week11",
  ];

  useEffect(() => {
    const generated = [];

    for (let i = 0; i < TOTAL_WEEKS; i++) {
      const date = new Date(COURSE_START);
      date.setDate(date.getDate() + i * 7);

      generated.push({
        week: i + 1,
        date,
        link: MEET_LINKS[i],
      });
    }

    setSessions(generated);
  }, []);

  const addToCalendar = (session) => {
    const start = session.date.toISOString().replace(/-|:|\.\d+/g, "");
    const endDate = new Date(session.date);
    endDate.setHours(endDate.getHours() + CLASS_DURATION_HOURS);
    const end = endDate.toISOString().replace(/-|:|\.\d+/g, "");

    const url = `
https://www.google.com/calendar/render?action=TEMPLATE
&text=Frontend Week ${session.week} Live Class
&dates=${start}/${end}
&details=Join class: ${session.link}
&location=Online
`.replace(/\n/g, "");

    window.open(url, "_blank");
  };

  return (
    <div className="p-8 bg-[#FAF7F2] min-h-screen">

      <h1 className="text-3xl font-extrabold text-[#0A1F44] mb-8">
        Frontend Live Class Calendar
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {sessions.map((session) => (
          <div
            key={session.week}
            className="bg-white rounded-2xl border border-gray-200 shadow-md p-6 hover:shadow-xl transition"
          >
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold text-[#0A1F44]">
                Week {session.week}
              </h3>

              <span className="bg-[#B11226] text-white text-xs px-3 py-1 rounded-full">
                Thursday
              </span>
            </div>

            <p className="text-gray-600 text-sm mb-4">
              {session.date.toDateString()}
            </p>

            <div className="flex gap-3">

              <a
                href={session.link}
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-[#0A1F44] text-white py-2 rounded-lg text-sm font-semibold text-center hover:bg-[#081630]"
              >
                Join Class
              </a>

              <button
                onClick={() => addToCalendar(session)}
                className="flex-1 border border-[#B11226] text-[#B11226] py-2 rounded-lg text-sm font-semibold hover:bg-[#B11226] hover:text-white transition"
              >
                Add to Calendar
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}
