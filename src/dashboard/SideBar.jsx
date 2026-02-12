import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `flex items-center gap-4 px-5 py-4 rounded-xl text-base font-semibold tracking-wide transition-all duration-200
     ${
       isActive
         ? "bg-[#B11226] text-white shadow-lg"
         : "text-white/90 hover:bg-white/10 hover:text-white"
     }`;

  return (
    <>
      {/* MOBILE MENU BUTTON */}
      <button
        onClick={() => setOpen(true)}
        className="fixed md:hidden top-4 left-4 z-40 bg-[#0A1F44] text-white p-3 rounded-xl shadow-lg"
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* MOBILE OVERLAY */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed md:sticky top-0 z-50 h-screen w-72 
        bg-[#0A1F44] text-white p-8 flex flex-col
        transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0`}
      >
        {/* CLOSE BUTTON */}
        <button
          className="md:hidden absolute top-4 right-4"
          onClick={() => setOpen(false)}
        >
          <X className="w-6 h-6 text-white" />
        </button>

        {/* BRAND */}
        <div className="mb-14">
          <h1 className="text-3xl font-extrabold tracking-tight">
            <span className="text-[#0A1F44] bg-white px-2 py-1 rounded-md">
              <span className="text-[#0A1F44]">Tech</span>
              <span className="text-[#B11226]">cXel</span>
            </span>
          </h1>

          <p className="text-sm text-white/70 mt-3">
            Learning Dashboard
          </p>
        </div>

        {/* NAVIGATION */}
        <nav className="space-y-4 flex-1">

          <NavLink
            to="/dashboard"
            className={linkClass}
            onClick={() => setOpen(false)}
          >
            📊 Dashboard
          </NavLink>


          <NavLink
            to="/dashboard/class"
            className={linkClass}
            onClick={() => setOpen(false)}
          >
            🗓 Class Sessions
          </NavLink>

          <NavLink
            to="/dashboard/submission"
            className={linkClass}
            onClick={() => setOpen(false)}
          >
            📝 Submissions
          </NavLink>

          <NavLink
            to="/dashboard/community"
            className={linkClass}
            onClick={() => setOpen(false)}
          >
            💬 Community
          </NavLink>

          <NavLink
            to="/dashboard/certificates"
            className={linkClass}
            onClick={() => setOpen(false)}
          >
            🎓 Certificates
          </NavLink>

        </nav>

        {/* FOOTER */}
        <div className="pt-6 border-t border-white/10 text-sm text-white/60">
          © 2026 TechcXel
        </div>
      </aside>
    </>
  );
}
