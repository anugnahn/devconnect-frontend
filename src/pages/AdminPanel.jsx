import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const MOCK_USERS = [
  { id: 1, name: "Anugna H N", email: "anugna64@gmail.com", role: "DEVELOPER", status: "active", joined: "12 May 2026", matches: 12 },
  { id: 2, name: "Rahul Sharma", email: "rahul@gmail.com", role: "DEVELOPER", status: "active", joined: "10 May 2026", matches: 8 },
  { id: 3, name: "Priya Nair", email: "priya@wipro.com", role: "RECRUITER", status: "active", joined: "8 May 2026", matches: 0 },
  { id: 4, name: "Karan Mehta", email: "karan@infosys.com", role: "RECRUITER", status: "suspended", joined: "5 May 2026", matches: 0 },
  { id: 5, name: "Divya Reddy", email: "divya@gmail.com", role: "DEVELOPER", status: "active", joined: "3 May 2026", matches: 5 },
  { id: 6, name: "Sai Patel", email: "sai@razorpay.com", role: "RECRUITER", status: "active", joined: "1 May 2026", matches: 0 },
];

const MOCK_JOBS = [
  { id: 1, title: "Senior Java Backend Developer", company: "Infosys", status: "active", applicants: 24, posted: "2d ago" },
  { id: 2, title: "Full Stack Engineer", company: "Wipro", status: "active", applicants: 11, posted: "5d ago" },
  { id: 3, title: "DevOps Engineer", company: "Razorpay", status: "flagged", applicants: 36, posted: "12d ago" },
  { id: 4, title: "React Developer", company: "CRED", status: "active", applicants: 7, posted: "1d ago" },
];

const ACTIVITY = [
  { id: 1, text: "Anugna H N applied to Senior Java Backend Developer", time: "2m ago", type: "apply" },
  { id: 2, text: "Priya Nair posted Full Stack Engineer at Wipro", time: "1h ago", type: "post" },
  { id: 3, text: "Rahul Sharma matched 91% with Full Stack Engineer", time: "3h ago", type: "match" },
  { id: 4, text: "Karan Mehta account suspended by admin", time: "5h ago", type: "suspend" },
  { id: 5, text: "New user Sai Patel registered as Recruiter", time: "8h ago", type: "register" },
  { id: 6, text: "DevOps Engineer flagged for review", time: "1d ago", type: "flag" },
];

const ACTIVITY_COLORS = {
  apply: "bg-blue-500/20 text-blue-400",
  post: "bg-violet-500/20 text-violet-400",
  match: "bg-green-500/20 text-green-400",
  suspend: "bg-red-500/20 text-red-400",
  register: "bg-amber-500/20 text-amber-400",
  flag: "bg-orange-500/20 text-orange-400",
};

const ACTIVITY_ICONS = {
  apply: "📨", post: "📋", match: "🤖", suspend: "🚫", register: "👤", flag: "⚠️",
};

export default function AdminPanel() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState("overview");
  const [users, setUsers] = useState(MOCK_USERS);
  const [jobs, setJobs] = useState(MOCK_JOBS);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");

  const toggleUserStatus = (id) => {
    setUsers((prev) => prev.map((u) => u.id === id ? { ...u, status: u.status === "active" ? "suspended" : "active" } : u));
  };

  const toggleJobStatus = (id) => {
    setJobs((prev) => prev.map((j) => j.id === id ? { ...j, status: j.status === "active" ? "flagged" : "active" } : j));
  };

  const filteredUsers = users
    .filter((u) => roleFilter === "All" || u.role === roleFilter)
    .filter((u) => search === "" || u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()));

  const stats = [
    { label: "Total users", value: users.length, sub: `+2 this week`, color: "text-white" },
    { label: "Developers", value: users.filter((u) => u.role === "DEVELOPER").length, sub: "registered", color: "text-violet-400" },
    { label: "Recruiters", value: users.filter((u) => u.role === "RECRUITER").length, sub: "registered", color: "text-blue-400" },
    { label: "Active jobs", value: jobs.filter((j) => j.status === "active").length, sub: `${jobs.filter(j => j.status === "flagged").length} flagged`, color: "text-green-400" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Navbar */}
      <nav className="border-b border-white/8 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-violet-500 rounded-lg flex items-center justify-center">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          </div>
          <span className="text-white font-semibold tracking-tight">DevConnect</span>
          <span className="text-xs ml-2 px-2 py-0.5 border border-red-500/30 text-red-400 rounded-full bg-red-500/10">Admin</span>
        </div>
        <div className="flex items-center gap-3">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search users..."
            className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-violet-500/50 w-52 transition-all" />
          <button onClick={logout} className="text-white/30 hover:text-white/60 text-xs px-3 py-1.5 border border-white/10 rounded-lg transition-colors">Sign out</button>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {stats.map((s) => (
            <div key={s.label} className="bg-white/[0.03] border border-white/8 rounded-2xl p-5">
              <p className="text-white/40 text-xs mb-2">{s.label}</p>
              <p className={`text-3xl font-bold mb-1 ${s.color}`}>{s.value}</p>
              <p className="text-white/25 text-xs">{s.sub}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 bg-white/3 border border-white/8 rounded-xl p-1 w-fit">
          {["overview", "users", "jobs"].map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize ${tab === t ? "bg-white/10 text-white" : "text-white/40 hover:text-white/60"}`}>
              {t}
            </button>
          ))}
        </div>

        {/* Overview */}
        {tab === "overview" && (
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2">
              <h2 className="text-white font-semibold mb-4 text-sm">Recent activity</h2>
              <div className="space-y-2">
                {ACTIVITY.map((item) => (
                  <div key={item.id} className="bg-white/[0.03] border border-white/8 rounded-xl p-3.5 flex items-center gap-3">
                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0 ${ACTIVITY_COLORS[item.type]}`}>
                      {ACTIVITY_ICONS[item.type]}
                    </span>
                    <p className="text-white/60 text-sm flex-1">{item.text}</p>
                    <span className="text-white/25 text-xs flex-shrink-0">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-white font-semibold mb-4 text-sm">Platform health</h2>
              <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-5 space-y-4">
                {[
                  { label: "API uptime", value: "99.9%", color: "bg-green-500" },
                  { label: "Match accuracy", value: "94%", color: "bg-violet-500" },
                  { label: "Active sessions", value: "87%", color: "bg-blue-500" },
                  { label: "Job fill rate", value: "72%", color: "bg-amber-500" },
                ].map((m) => (
                  <div key={m.label}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-white/50 text-xs">{m.label}</span>
                      <span className="text-white text-xs font-medium">{m.value}</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div className={`h-full ${m.color} rounded-full`} style={{ width: m.value }} />
                    </div>
                  </div>
                ))}
                <div className="pt-3 border-t border-white/8">
                  <p className="text-white/25 text-xs text-center">All systems operational ✓</p>
                </div>
              </div>

              <h2 className="text-white font-semibold mb-4 text-sm mt-6">User breakdown</h2>
              <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-white/50 text-xs">Developers</span>
                  <span className="text-violet-400 text-xs font-medium">{users.filter(u => u.role === "DEVELOPER").length}</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden mb-4">
                  <div className="h-full bg-violet-500 rounded-full" style={{ width: `${(users.filter(u => u.role === "DEVELOPER").length / users.length) * 100}%` }} />
                </div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-white/50 text-xs">Recruiters</span>
                  <span className="text-blue-400 text-xs font-medium">{users.filter(u => u.role === "RECRUITER").length}</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: `${(users.filter(u => u.role === "RECRUITER").length / users.length) * 100}%` }} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Users */}
        {tab === "users" && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white font-semibold">All users</h2>
              <div className="flex gap-2">
                {["All", "DEVELOPER", "RECRUITER"].map((r) => (
                  <button key={r} onClick={() => setRoleFilter(r)}
                    className={`text-xs px-3 py-1.5 rounded-full border transition-all ${roleFilter === r ? "border-violet-500/60 bg-violet-500/10 text-violet-300" : "border-white/10 text-white/40 hover:border-white/20"}`}>
                    {r === "All" ? "All" : r.charAt(0) + r.slice(1).toLowerCase()}
                  </button>
                ))}
              </div>
            </div>
            <div className="bg-white/[0.03] border border-white/8 rounded-2xl overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/8">
                    {["User", "Role", "Status", "Joined", "Matches", "Action"].map((h) => (
                      <th key={h} className="text-left text-white/30 text-xs font-medium px-5 py-3 uppercase tracking-widest">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="border-b border-white/5 hover:bg-white/3 transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                            {user.name[0]}
                          </div>
                          <div>
                            <p className="text-white text-sm font-medium">{user.name}</p>
                            <p className="text-white/30 text-xs">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`text-xs px-2.5 py-1 rounded-full border ${user.role === "DEVELOPER" ? "bg-violet-500/10 border-violet-500/20 text-violet-400" : "bg-blue-500/10 border-blue-500/20 text-blue-400"}`}>
                          {user.role.charAt(0) + user.role.slice(1).toLowerCase()}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`text-xs px-2.5 py-1 rounded-full border ${user.status === "active" ? "bg-green-500/10 border-green-500/20 text-green-400" : "bg-red-500/10 border-red-500/20 text-red-400"}`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-white/40 text-xs">{user.joined}</td>
                      <td className="px-5 py-4 text-white/60 text-sm">{user.matches}</td>
                      <td className="px-5 py-4">
                        <button onClick={() => toggleUserStatus(user.id)}
                          className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${user.status === "active" ? "border-red-500/20 text-red-400 hover:bg-red-500/10" : "border-green-500/20 text-green-400 hover:bg-green-500/10"}`}>
                          {user.status === "active" ? "Suspend" : "Activate"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Jobs */}
        {tab === "jobs" && (
          <div>
            <h2 className="text-white font-semibold mb-4">All job listings</h2>
            <div className="space-y-3">
              {jobs.map((job) => (
                <div key={job.id} className="bg-white/[0.03] border border-white/8 rounded-2xl p-5 flex items-center justify-between hover:border-white/15 transition-all">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-white font-semibold text-sm">{job.title}</p>
                      {job.status === "flagged" && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400">⚠ Flagged</span>
                      )}
                    </div>
                    <p className="text-white/40 text-xs">{job.company} · {job.posted}</p>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <p className="text-white font-semibold">{job.applicants}</p>
                      <p className="text-white/30 text-xs">applicants</p>
                    </div>
                    <button onClick={() => toggleJobStatus(job.id)}
                      className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${job.status === "active" ? "border-orange-500/20 text-orange-400 hover:bg-orange-500/10" : "border-green-500/20 text-green-400 hover:bg-green-500/10"}`}>
                      {job.status === "active" ? "Flag" : "Approve"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}