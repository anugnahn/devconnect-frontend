import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const MOCK_JOBS = [
  {
    id: 1, title: "Senior Java Backend Developer", status: "active",
    applicants: 24, matches: 18, posted: "2d ago",
    tags: ["Spring Boot", "PostgreSQL", "Docker"],
  },
  {
    id: 2, title: "Full Stack Engineer", status: "active",
    applicants: 11, matches: 7, posted: "5d ago",
    tags: ["React", "Spring Boot", "AWS"],
  },
  {
    id: 3, title: "DevOps Engineer", status: "closed",
    applicants: 36, matches: 29, posted: "12d ago",
    tags: ["Kubernetes", "CI/CD", "Linux"],
  },
];

const MOCK_APPLICANTS = [
  { id: 1, name: "Anugna H N", title: "Java Full Stack Developer", match: 97, skills: ["Spring Boot", "React", "PostgreSQL", "WebSocket"], location: "Bengaluru", status: "new", jobId: 1 },
  { id: 2, name: "Rahul Sharma", title: "Backend Developer", match: 91, skills: ["Java", "Spring Boot", "MySQL", "Docker"], location: "Hyderabad", status: "reviewed", jobId: 1 },
  { id: 3, name: "Priya Nair", title: "Full Stack Developer", match: 88, skills: ["React", "Node.js", "MongoDB", "AWS"], location: "Chennai", status: "shortlisted", jobId: 2 },
  { id: 4, name: "Karan Mehta", title: "Software Engineer", match: 84, skills: ["Java", "Kafka", "Redis", "Spring"], location: "Pune", status: "new", jobId: 1 },
  { id: 5, name: "Divya Reddy", title: "Frontend Developer", match: 79, skills: ["React", "TypeScript", "Tailwind", "GraphQL"], location: "Bengaluru", status: "reviewed", jobId: 2 },
];

const STATUS_COLORS = {
  new: { bg: "bg-blue-500/10", border: "border-blue-500/20", text: "text-blue-400" },
  reviewed: { bg: "bg-amber-500/10", border: "border-amber-500/20", text: "text-amber-400" },
  shortlisted: { bg: "bg-green-500/10", border: "border-green-500/20", text: "text-green-400" },
  rejected: { bg: "bg-red-500/10", border: "border-red-500/20", text: "text-red-400" },
};

const EXPERIENCE_OPTIONS = ["0-1 years", "1-3 years", "3-5 years", "5+ years"];
const JOB_TYPES = ["Full-time", "Part-time", "Contract", "Remote", "Hybrid"];

function MatchRing({ score }) {
  const color = score >= 90 ? "#22c55e" : score >= 75 ? "#a78bfa" : "#f59e0b";
  const r = 16, circ = 2 * Math.PI * r, dash = (score / 100) * circ;
  return (
    <div className="relative flex items-center justify-center w-10 h-10">
      <svg width="40" height="40" viewBox="0 0 40 40" className="-rotate-90">
        <circle cx="20" cy="20" r={r} fill="none" stroke="#ffffff10" strokeWidth="3.5" />
        <circle cx="20" cy="20" r={r} fill="none" stroke={color} strokeWidth="3.5"
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round" />
      </svg>
      <span className="absolute text-[10px] font-bold" style={{ color }}>{score}%</span>
    </div>
  );
}

export default function RecruiterDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState("overview");
  const [selectedJob, setSelectedJob] = useState(null);
  const [applicants, setApplicants] = useState(MOCK_APPLICANTS);
  const [showPostJob, setShowPostJob] = useState(false);
  const [jobs, setJobs] = useState(MOCK_JOBS);
  const [jobForm, setJobForm] = useState({
    title: "", company: "", location: "", type: "Full-time",
    salary: "", experience: "0-1 years", description: "", tags: "",
  });
  const [postSuccess, setPostSuccess] = useState(false);

  const filteredApplicants = selectedJob
    ? applicants.filter((a) => a.jobId === selectedJob)
    : applicants;

  const updateStatus = (id, status) => {
    setApplicants((prev) => prev.map((a) => a.id === id ? { ...a, status } : a));
  };

  const handlePostJob = (e) => {
    e.preventDefault();
    const newJob = {
      id: jobs.length + 1,
      title: jobForm.title,
      status: "active",
      applicants: 0,
      matches: 0,
      posted: "just now",
      tags: jobForm.tags.split(",").map((t) => t.trim()).filter(Boolean).slice(0, 3),
    };
    setJobs((prev) => [newJob, ...prev]);
    setPostSuccess(true);
    setTimeout(() => { setPostSuccess(false); setShowPostJob(false); setJobForm({ title: "", company: "", location: "", type: "Full-time", salary: "", experience: "0-1 years", description: "", tags: "" }); }, 2000);
  };

  const stats = [
    { label: "Active jobs", value: jobs.filter((j) => j.status === "active").length },
    { label: "Total applicants", value: applicants.length },
    { label: "Shortlisted", value: applicants.filter((a) => a.status === "shortlisted").length },
    { label: "Avg match score", value: Math.round(applicants.reduce((s, a) => s + a.match, 0) / applicants.length) + "%" },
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
          <span className="text-white/20 text-xs ml-2 px-2 py-0.5 border border-white/10 rounded-full">Recruiter</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowPostJob(true)}
            className="bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-all flex items-center gap-2"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Post a job
          </button>
          <button onClick={logout} className="text-white/30 hover:text-white/60 text-xs px-3 py-1.5 border border-white/10 rounded-lg transition-colors">Sign out</button>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {stats.map((s) => (
            <div key={s.label} className="bg-white/[0.03] border border-white/8 rounded-2xl p-4">
              <p className="text-white/40 text-xs mb-1">{s.label}</p>
              <p className="text-white text-2xl font-bold">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 bg-white/3 border border-white/8 rounded-xl p-1 w-fit">
          {["overview", "applicants"].map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize ${tab === t ? "bg-white/10 text-white" : "text-white/40 hover:text-white/60"}`}>
              {t}
            </button>
          ))}
        </div>

        {/* Overview tab */}
        {tab === "overview" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white font-semibold">Your job postings</h2>
              <p className="text-white/30 text-xs">{jobs.length} total · {jobs.filter(j => j.status === "active").length} active</p>
            </div>
            {jobs.map((job) => (
              <div key={job.id} className="bg-white/[0.03] border border-white/8 rounded-2xl p-5 flex items-center justify-between hover:border-white/15 transition-all">
                <div className="flex items-center gap-4">
                  <div className={`w-2 h-2 rounded-full ${job.status === "active" ? "bg-green-400" : "bg-white/20"}`} />
                  <div>
                    <p className="text-white font-semibold text-sm">{job.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      {job.tags.map((tag) => (
                        <span key={tag} className="text-xs text-white/30 border border-white/10 px-2 py-0.5 rounded-full">{tag}</span>
                      ))}
                      <span className="text-white/25 text-xs">· {job.posted}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-white font-semibold text-lg">{job.applicants}</p>
                    <p className="text-white/30 text-xs">applicants</p>
                  </div>
                  <div className="text-center">
                    <p className="text-violet-400 font-semibold text-lg">{job.matches}</p>
                    <p className="text-white/30 text-xs">AI matched</p>
                  </div>
                  <button
                    onClick={() => { setSelectedJob(job.id); setTab("applicants"); }}
                    className="text-xs px-3 py-2 border border-white/10 text-white/50 hover:border-violet-500/40 hover:text-violet-300 rounded-xl transition-all"
                  >
                    View →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Applicants tab */}
        {tab === "applicants" && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <h2 className="text-white font-semibold">Applicants</h2>
                {selectedJob && (
                  <button onClick={() => setSelectedJob(null)} className="text-xs text-white/30 hover:text-white/60 border border-white/10 px-2 py-1 rounded-lg transition-colors">
                    Clear filter ×
                  </button>
                )}
              </div>
              <div className="flex gap-2">
                {jobs.filter(j => j.status === "active").map((j) => (
                  <button key={j.id} onClick={() => setSelectedJob(selectedJob === j.id ? null : j.id)}
                    className={`text-xs px-3 py-1.5 rounded-full border transition-all ${selectedJob === j.id ? "border-violet-500/60 bg-violet-500/10 text-violet-300" : "border-white/10 text-white/40 hover:border-white/20"}`}>
                    {j.title.split(" ").slice(0, 2).join(" ")}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              {filteredApplicants.sort((a, b) => b.match - a.match).map((applicant) => (
                <div key={applicant.id} className="bg-white/[0.03] border border-white/8 rounded-2xl p-5 flex items-center justify-between hover:border-white/15 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                      {applicant.name[0]}
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">{applicant.name}</p>
                      <p className="text-white/40 text-xs">{applicant.title} · {applicant.location}</p>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {applicant.skills.slice(0, 3).map((skill) => (
                          <span key={skill} className="text-xs px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/40">{skill}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <MatchRing score={applicant.match} />
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2.5 py-1 rounded-full border capitalize ${STATUS_COLORS[applicant.status]?.bg} ${STATUS_COLORS[applicant.status]?.border} ${STATUS_COLORS[applicant.status]?.text}`}>
                        {applicant.status}
                      </span>
                      <select
                        value={applicant.status}
                        onChange={(e) => updateStatus(applicant.id, e.target.value)}
                        className="bg-white/5 border border-white/10 rounded-lg text-white/50 text-xs px-2 py-1 focus:outline-none"
                      >
                        <option value="new">New</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="shortlisted">Shortlist</option>
                        <option value="rejected">Reject</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Post Job Modal */}
      {showPostJob && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-6" onClick={(e) => e.target === e.currentTarget && setShowPostJob(false)}>
          <div className="bg-[#0f0f1a] border border-white/10 rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white font-bold text-lg">Post a new job</h2>
              <button onClick={() => setShowPostJob(false)} className="text-white/30 hover:text-white/60">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
            {postSuccess ? (
              <div className="text-center py-10">
                <div className="w-14 h-14 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <p className="text-white font-semibold">Job posted!</p>
                <p className="text-white/40 text-sm mt-1">AI is now matching developers to your role</p>
              </div>
            ) : (
              <form onSubmit={handlePostJob} className="space-y-4">
                {[
                  { label: "Job title", key: "title", placeholder: "e.g. Senior Java Developer" },
                  { label: "Company", key: "company", placeholder: "e.g. Infosys" },
                  { label: "Location", key: "location", placeholder: "e.g. Bengaluru or Remote" },
                  { label: "Salary range", key: "salary", placeholder: "e.g. ₹15-20 LPA" },
                  { label: "Required skills (comma separated)", key: "tags", placeholder: "Java, Spring Boot, Docker" },
                ].map(({ label, key, placeholder }) => (
                  <div key={key}>
                    <label className="block text-white/40 text-xs mb-1.5 uppercase tracking-widest">{label}</label>
                    <input required={key !== "salary"} value={jobForm[key]} onChange={(e) => setJobForm({ ...jobForm, [key]: e.target.value })}
                      placeholder={placeholder}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-violet-500/50 transition-all" />
                  </div>
                ))}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-white/40 text-xs mb-1.5 uppercase tracking-widest">Job type</label>
                    <select value={jobForm.type} onChange={(e) => setJobForm({ ...jobForm, type: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-violet-500/50">
                      {JOB_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-white/40 text-xs mb-1.5 uppercase tracking-widest">Experience</label>
                    <select value={jobForm.experience} onChange={(e) => setJobForm({ ...jobForm, experience: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-violet-500/50">
                      {EXPERIENCE_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-white/40 text-xs mb-1.5 uppercase tracking-widest">Job description</label>
                  <textarea required value={jobForm.description} onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })}
                    rows={4} placeholder="Describe the role, responsibilities, and what you're looking for..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-violet-500/50 transition-all resize-none" />
                </div>
                <button type="submit" className="w-full bg-violet-600 hover:bg-violet-500 text-white font-semibold py-3 rounded-xl transition-all text-sm">
                  Post job & start matching
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}