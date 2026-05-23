import { useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { getAllJobs, getMatchedJobs } from "../api/jobs";
const MOCK_JOBS = [
  {
    id: 1,
    title: "Senior Java Backend Developer",
    company: "Infosys",
    location: "Bengaluru, IN",
    type: "Full-time",
    salary: "₹18-24 LPA",
    match: 97,
    tags: ["Spring Boot", "Microservices", "PostgreSQL", "Docker"],
    posted: "2h ago",
    description: "Build scalable microservices for our fintech platform. Experience with Spring Boot, REST APIs, and distributed systems required.",
    logo: "I",
    logoColor: "bg-blue-600",
  },
  {
    id: 2,
    title: "Full Stack Developer",
    company: "Wipro",
    location: "Remote",
    type: "Full-time",
    salary: "₹12-18 LPA",
    match: 91,
    tags: ["React", "Spring Boot", "MySQL", "AWS"],
    posted: "5h ago",
    description: "Join our product team to build modern web applications using React and Spring Boot. Strong problem-solving skills needed.",
    logo: "W",
    logoColor: "bg-violet-600",
  },
  {
    id: 3,
    title: "Java Developer — Fintech",
    company: "Razorpay",
    location: "Bengaluru, IN",
    type: "Full-time",
    salary: "₹20-30 LPA",
    match: 88,
    tags: ["Java", "Kafka", "Redis", "Spring"],
    posted: "1d ago",
    description: "Work on high-throughput payment systems processing millions of transactions. Experience with Java and distributed messaging preferred.",
    logo: "R",
    logoColor: "bg-blue-500",
  },
  {
    id: 4,
    title: "Backend Engineer",
    company: "Swiggy",
    location: "Bengaluru, IN",
    type: "Full-time",
    salary: "₹15-22 LPA",
    match: 84,
    tags: ["Spring Boot", "MongoDB", "Kubernetes", "gRPC"],
    posted: "2d ago",
    description: "Scale our food delivery platform to handle peak demand. You'll work on order management, logistics, and real-time tracking systems.",
    logo: "S",
    logoColor: "bg-orange-500",
  },
  {
    id: 5,
    title: "React Frontend Developer",
    company: "Freshworks",
    location: "Chennai, IN",
    type: "Hybrid",
    salary: "₹10-16 LPA",
    match: 79,
    tags: ["React", "TypeScript", "GraphQL", "Tailwind"],
    posted: "3d ago",
    description: "Build beautiful, performant UI for our CRM product used by 60,000+ businesses worldwide. Strong React and TypeScript skills required.",
    logo: "F",
    logoColor: "bg-green-600",
  },
  {
    id: 6,
    title: "Software Engineer — Platform",
    company: "CRED",
    location: "Bengaluru, IN",
    type: "Full-time",
    salary: "₹22-32 LPA",
    match: 74,
    tags: ["Java", "Go", "Kafka", "PostgreSQL"],
    posted: "4d ago",
    description: "Work on CRED's core platform powering credit card payments for millions of users. Focus on reliability, performance, and developer experience.",
    logo: "C",
    logoColor: "bg-pink-600",
  },
];

const FILTERS = ["All", "Full-time", "Remote", "Hybrid"];
const SORT_OPTIONS = ["Best match", "Newest", "Highest salary"];

function MatchRing({ score }) {
  const color = score >= 90 ? "#22c55e" : score >= 75 ? "#a78bfa" : "#f59e0b";
  const r = 20;
  const circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;
  return (
    <div className="relative flex items-center justify-center w-14 h-14">
      <svg width="56" height="56" viewBox="0 0 56 56" className="-rotate-90">
        <circle cx="28" cy="28" r={r} fill="none" stroke="#ffffff10" strokeWidth="4" />
        <circle cx="28" cy="28" r={r} fill="none" stroke={color} strokeWidth="4"
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round" />
      </svg>
      <span className="absolute text-xs font-bold" style={{ color }}>{score}%</span>
    </div>
  );
}

function JobCard({ job, onClick, isSelected }) {
  return (
    <div
      onClick={() => onClick(job)}
      className={`cursor-pointer rounded-2xl border p-5 transition-all duration-200 ${
        isSelected
          ? "border-violet-500/60 bg-violet-500/5"
          : "border-white/8 bg-white/[0.02] hover:border-white/20 hover:bg-white/5"
      }`}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl ${job.logoColor} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
            {job.logo}
          </div>
          <div>
            <h3 className="text-white font-semibold text-sm leading-tight">{job.title}</h3>
            <p className="text-white/40 text-xs mt-0.5">{job.company} · {job.location}</p>
          </div>
        </div>
        <MatchRing score={job.match} />
      </div>
      <div className="flex flex-wrap gap-1.5 mb-3">
        {job.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/50">{tag}</span>
        ))}
        {job.tags.length > 3 && <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/30">+{job.tags.length - 3}</span>}
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xs text-white/30 border border-white/10 px-2 py-0.5 rounded-full">{job.type}</span>
          <span className="text-xs text-violet-400 font-medium">{job.salary}</span>
        </div>
        <span className="text-xs text-white/25">{job.posted}</span>
      </div>
    </div>
  );
}

function NotificationToast({ job, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 4000);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="fixed top-6 right-6 z-50 bg-[#1a1a2e] border border-violet-500/30 rounded-2xl p-4 shadow-2xl flex items-center gap-3 animate-pulse max-w-sm">
      <div className="w-8 h-8 rounded-full bg-violet-500/20 flex items-center justify-center flex-shrink-0">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-white text-xs font-semibold">New job match!</p>
        <p className="text-white/50 text-xs truncate">{job.title} at {job.company}</p>
      </div>
      <button onClick={onClose} className="text-white/30 hover:text-white/60 flex-shrink-0">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>
  );
}

export default function JobFeed() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [selectedJob, setSelectedJob] = useState(MOCK_JOBS[0]);
  const [jobs, setJobs] = useState(MOCK_JOBS);

useEffect(() => {
  getMatchedJobs()
    .then(res => setJobs(res.data))
    .catch(() => getAllJobs().then(res => setJobs(res.data)));
}, []);
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("Best match");
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState(null);
  const [applied, setApplied] = useState([]);

  useEffect(() => {
    const t = setTimeout(() => setToast(MOCK_JOBS[2]), 3000);
    return () => clearTimeout(t);
  }, []);

  const filtered = jobs
    .filter((j) => filter === "All" || j.type === filter)
    .filter((j) =>
      search === "" ||
      j.title.toLowerCase().includes(search.toLowerCase()) ||
      j.company.toLowerCase().includes(search.toLowerCase()) ||
      j.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
    )
    .sort((a, b) => {
      if (sort === "Best match") return b.match - a.match;
      if (sort === "Newest") return a.posted.localeCompare(b.posted);
      return 0;
    });

  const handleApply = (jobId) => {
    setApplied((prev) => [...prev, jobId]);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex flex-col">
      {/* Navbar */}
      <nav className="border-b border-white/8 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-violet-500 rounded-lg flex items-center justify-center">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          </div>
          <span className="text-white font-semibold text-base tracking-tight">DevConnect</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search jobs, skills..."
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-violet-500/50 w-64 transition-all"
            />
            <svg className="absolute right-3 top-2.5 text-white/25" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </div>
          <button
            onClick={() => navigate("/profile")}
            className="w-8 h-8 rounded-full bg-violet-500/20 border border-violet-500/30 flex items-center justify-center text-violet-300 text-xs font-bold"
          >
            {user?.name?.[0] || "A"}
          </button>
          <button onClick={logout} className="text-white/30 hover:text-white/60 text-xs px-3 py-1.5 border border-white/10 rounded-lg transition-colors">
            Sign out
          </button>
        </div>
      </nav>

      <div className="flex flex-1 overflow-hidden">
        {/* Left — job list */}
        <div className="w-[420px] flex-shrink-0 border-r border-white/8 flex flex-col">
          {/* Filters */}
          <div className="p-4 border-b border-white/8 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-white/50 text-xs">{filtered.length} jobs matched your profile</p>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-lg text-white/60 text-xs px-2 py-1 focus:outline-none"
              >
                {SORT_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
            <div className="flex gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                    filter === f
                      ? "border-violet-500/60 bg-violet-500/10 text-violet-300"
                      : "border-white/10 text-white/40 hover:border-white/20"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          {/* Job list */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {filtered.length === 0 ? (
              <div className="text-center py-16 text-white/30 text-sm">No jobs found for "{search}"</div>
            ) : (
              filtered.map((job) => (
                <JobCard key={job.id} job={job} onClick={setSelectedJob} isSelected={selectedJob?.id === job.id} />
              ))
            )}
          </div>
        </div>

        {/* Right — job detail */}
        {selectedJob && (
          <div className="flex-1 overflow-y-auto p-8">
            <div className="max-w-2xl">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl ${selectedJob.logoColor} flex items-center justify-center text-white font-bold text-xl`}>
                    {selectedJob.logo}
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-white tracking-tight">{selectedJob.title}</h1>
                    <p className="text-white/50 text-sm mt-1">{selectedJob.company} · {selectedJob.location} · {selectedJob.posted}</p>
                  </div>
                </div>
                <MatchRing score={selectedJob.match} />
              </div>

              {/* Match explanation */}
              <div className="bg-violet-500/5 border border-violet-500/20 rounded-2xl p-4 mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                  <span className="text-violet-300 text-xs font-semibold">Why this is a {selectedJob.match}% match</span>
                </div>
                <p className="text-white/50 text-xs leading-relaxed">
                  Your Spring Boot, React, and PostgreSQL experience closely aligns with this role's requirements. Your Taskflow project demonstrates real-time systems expertise that directly maps to what {selectedJob.company} needs.
                </p>
              </div>

              {/* Meta */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { label: "Job type", value: selectedJob.type },
                  { label: "Salary", value: selectedJob.salary },
                  { label: "Location", value: selectedJob.location },
                ].map((m) => (
                  <div key={m.label} className="bg-white/3 border border-white/8 rounded-xl p-3">
                    <p className="text-white/30 text-xs mb-1">{m.label}</p>
                    <p className="text-white text-sm font-medium">{m.value}</p>
                  </div>
                ))}
              </div>

              {/* Description */}
              <div className="mb-6">
                <h2 className="text-white font-semibold mb-3 text-sm">About the role</h2>
                <p className="text-white/50 text-sm leading-relaxed">{selectedJob.description}</p>
              </div>

              {/* Skills */}
              <div className="mb-8">
                <h2 className="text-white font-semibold mb-3 text-sm">Required skills</h2>
                <div className="flex flex-wrap gap-2">
                  {selectedJob.tags.map((tag) => (
                    <span key={tag} className="text-sm px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/70">{tag}</span>
                  ))}
                </div>
              </div>

              {/* Apply */}
              {applied.includes(selectedJob.id) ? (
                <div className="flex items-center gap-3 bg-green-500/10 border border-green-500/20 rounded-2xl px-6 py-4">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  <div>
                    <p className="text-green-400 font-semibold text-sm">Application sent!</p>
                    <p className="text-green-400/60 text-xs">You'll hear back within 5-7 business days</p>
                  </div>
                </div>
              ) : (
                <div className="flex gap-3">
                  <button
                    onClick={() => handleApply(selectedJob.id)}
                    className="flex-1 bg-violet-600 hover:bg-violet-500 text-white font-semibold py-3 rounded-xl transition-all text-sm"
                  >
                    Apply now
                  </button>
                  <button className="px-6 py-3 border border-white/10 text-white/50 hover:border-white/30 hover:text-white/70 rounded-xl transition-all text-sm">
                    Save
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* WebSocket toast notification */}
      {toast && <NotificationToast job={toast} onClose={() => setToast(null)} />}
    </div>
  );
}