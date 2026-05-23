import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const SKILL_SUGGESTIONS = [
  "Java", "Spring Boot", "React", "PostgreSQL", "MySQL", "Docker",
  "Kubernetes", "AWS", "Redis", "Kafka", "TypeScript", "Node.js",
  "Python", "MongoDB", "Git", "REST APIs", "Microservices", "JWT",
  "WebSocket", "Hibernate", "Maven", "Linux", "CI/CD", "GraphQL"
];

const MOCK_AI_PARSED = {
  name: "Anugna H N",
  title: "Java Full Stack Developer",
  bio: "Computer Science fresher with hands-on internship experience in Java Full Stack development. Worked on a Multi-Tenant application and an Anomaly Detection system using Spring Boot and MySQL.",
  skills: ["Java", "Spring Boot", "React", "PostgreSQL", "WebSocket", "JWT", "Hibernate", "Maven", "Git", "REST APIs"],
  experience: "0-1 years",
  location: "Bengaluru, IN",
  github: "github.com/anugnahn",
  linkedin: "linkedin.com/in/anugnahn",
};

function SkillTag({ skill, onRemove }) {
  return (
    <span className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300">
      {skill}
      <button onClick={() => onRemove(skill)} className="text-violet-400/60 hover:text-violet-300 transition-colors">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </span>
  );
}

export default function DevProfile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const fileRef = useRef();

  const [profile, setProfile] = useState({
    name: user?.name || "",
    title: "",
    bio: "",
    skills: [],
    experience: "",
    location: "",
    github: "",
    linkedin: "",
  });

  const [skillInput, setSkillInput] = useState("");
  const [uploadState, setUploadState] = useState("idle"); // idle | uploading | parsing | done
  const [fileName, setFileName] = useState("");
  const [saved, setSaved] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filteredSuggestions = SKILL_SUGGESTIONS.filter(
    (s) => s.toLowerCase().includes(skillInput.toLowerCase()) && !profile.skills.includes(s)
  );

  const handleFileUpload = (file) => {
    if (!file || file.type !== "application/pdf") return;
    setFileName(file.name);
    setUploadState("uploading");
    setTimeout(() => {
      setUploadState("parsing");
      setTimeout(() => {
        setProfile((prev) => ({ ...prev, ...MOCK_AI_PARSED }));
        setUploadState("done");
      }, 2000);
    }, 1500);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    handleFileUpload(file);
  };

  const addSkill = (skill) => {
    if (skill && !profile.skills.includes(skill)) {
      setProfile((prev) => ({ ...prev, skills: [...prev.skills, skill] }));
    }
    setSkillInput("");
    setShowSuggestions(false);
  };

  const removeSkill = (skill) => {
    setProfile((prev) => ({ ...prev, skills: prev.skills.filter((s) => s !== skill) }));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Navbar */}
      <nav className="border-b border-white/8 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-violet-500 rounded-lg flex items-center justify-center">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
          </div>
          <span className="text-white font-semibold tracking-tight">DevConnect</span>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => navigate("/feed")} className="text-white/40 hover:text-white/70 text-sm transition-colors">
            ← Job Feed
          </button>
          <button onClick={logout} className="text-white/30 hover:text-white/60 text-xs px-3 py-1.5 border border-white/10 rounded-lg transition-colors">
            Sign out
          </button>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Your Profile</h1>
          <p className="text-white/40 text-sm">Upload your resume and we'll fill everything in automatically</p>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Left column */}
          <div className="col-span-1 space-y-4">
            {/* Avatar */}
            <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-6 flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center text-white text-2xl font-bold mb-3">
                {profile.name?.[0] || "A"}
              </div>
              <p className="text-white font-semibold text-sm">{profile.name || "Your Name"}</p>
              <p className="text-white/40 text-xs mt-1">{profile.title || "Your Title"}</p>
              <p className="text-white/30 text-xs mt-1">{profile.location || "Location"}</p>
              <div className="mt-4 w-full pt-4 border-t border-white/8 space-y-2">
                {profile.github && (
                  <div className="flex items-center gap-2 text-white/40 text-xs">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
                    <span className="truncate">{profile.github}</span>
                  </div>
                )}
                {profile.linkedin && (
                  <div className="flex items-center gap-2 text-white/40 text-xs">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                    <span className="truncate">{profile.linkedin}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Match strength */}
            <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-4">
              <p className="text-white/50 text-xs font-medium mb-3 uppercase tracking-widest">Profile strength</p>
              {[
                { label: "Resume uploaded", done: uploadState === "done" },
                { label: "Skills added", done: profile.skills.length > 0 },
                { label: "Bio written", done: profile.bio.length > 20 },
                { label: "GitHub linked", done: !!profile.github },
                { label: "Location set", done: !!profile.location },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 mb-2">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${item.done ? "bg-green-500/20" : "bg-white/5"}`}>
                    {item.done && <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>}
                  </div>
                  <span className={`text-xs ${item.done ? "text-white/60" : "text-white/25"}`}>{item.label}</span>
                </div>
              ))}
              <div className="mt-3 h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-violet-500 to-green-500 rounded-full transition-all duration-500"
                  style={{ width: `${([uploadState === "done", profile.skills.length > 0, profile.bio.length > 20, !!profile.github, !!profile.location].filter(Boolean).length / 5) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="col-span-2 space-y-4">
            {/* PDF Upload */}
            <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-white font-semibold text-sm">Resume upload</h2>
                  <p className="text-white/40 text-xs mt-0.5">AI will auto-fill your profile from your PDF</p>
                </div>
                {uploadState === "done" && (
                  <span className="text-xs px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400">AI filled ✓</span>
                )}
              </div>

              {uploadState === "idle" ? (
                <div
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                  onClick={() => fileRef.current.click()}
                  className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
                    dragOver ? "border-violet-500/60 bg-violet-500/5" : "border-white/10 hover:border-white/25 hover:bg-white/3"
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mx-auto mb-3">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg>
                  </div>
                  <p className="text-white/60 text-sm font-medium">Drop your resume here</p>
                  <p className="text-white/30 text-xs mt-1">or click to browse · PDF only</p>
                  <input ref={fileRef} type="file" accept=".pdf" className="hidden" onChange={(e) => handleFileUpload(e.target.files[0])} />
                </div>
              ) : uploadState === "uploading" ? (
                <div className="border border-white/10 rounded-xl p-6 text-center">
                  <div className="w-8 h-8 border-2 border-violet-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                  <p className="text-white/60 text-sm">Uploading {fileName}...</p>
                </div>
              ) : uploadState === "parsing" ? (
                <div className="border border-violet-500/20 bg-violet-500/5 rounded-xl p-6 text-center">
                  <div className="w-8 h-8 border-2 border-violet-400 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                  <p className="text-violet-300 text-sm font-medium">AI is reading your resume...</p>
                  <p className="text-violet-400/50 text-xs mt-1">Extracting skills, experience, and bio</p>
                </div>
              ) : (
                <div className="border border-green-500/20 bg-green-500/5 rounded-xl p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center flex-shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  <div>
                    <p className="text-green-400 text-sm font-semibold">Profile auto-filled!</p>
                    <p className="text-green-400/60 text-xs">{fileName} · 10 skills detected</p>
                  </div>
                  <button onClick={() => { setUploadState("idle"); setFileName(""); }} className="ml-auto text-white/25 hover:text-white/50 text-xs">
                    Re-upload
                  </button>
                </div>
              )}
            </div>

            {/* Basic info */}
            <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-6 space-y-4">
              <h2 className="text-white font-semibold text-sm">Basic info</h2>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-white/40 text-xs mb-1.5 uppercase tracking-widest">Full name</label>
                  <input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    placeholder="Anugna H N"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-violet-500/50 transition-all" />
                </div>
                <div>
                  <label className="block text-white/40 text-xs mb-1.5 uppercase tracking-widest">Job title</label>
                  <input value={profile.title} onChange={(e) => setProfile({ ...profile, title: e.target.value })}
                    placeholder="Java Full Stack Developer"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-violet-500/50 transition-all" />
                </div>
                <div>
                  <label className="block text-white/40 text-xs mb-1.5 uppercase tracking-widest">Location</label>
                  <input value={profile.location} onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                    placeholder="Bengaluru, IN"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-violet-500/50 transition-all" />
                </div>
                <div>
                  <label className="block text-white/40 text-xs mb-1.5 uppercase tracking-widest">Experience</label>
                  <select value={profile.experience} onChange={(e) => setProfile({ ...profile, experience: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-violet-500/50 transition-all">
                    <option value="">Select...</option>
                    <option value="0-1 years">0-1 years (Fresher)</option>
                    <option value="1-3 years">1-3 years</option>
                    <option value="3-5 years">3-5 years</option>
                    <option value="5+ years">5+ years</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-white/40 text-xs mb-1.5 uppercase tracking-widest">Bio</label>
                <textarea value={profile.bio} onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  rows={3} placeholder="Tell recruiters about yourself..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-violet-500/50 transition-all resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-white/40 text-xs mb-1.5 uppercase tracking-widest">GitHub</label>
                  <input value={profile.github} onChange={(e) => setProfile({ ...profile, github: e.target.value })}
                    placeholder="github.com/username"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-violet-500/50 transition-all" />
                </div>
                <div>
                  <label className="block text-white/40 text-xs mb-1.5 uppercase tracking-widest">LinkedIn</label>
                  <input value={profile.linkedin} onChange={(e) => setProfile({ ...profile, linkedin: e.target.value })}
                    placeholder="linkedin.com/in/username"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-violet-500/50 transition-all" />
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-6">
              <h2 className="text-white font-semibold text-sm mb-4">Skills</h2>
              <div className="flex flex-wrap gap-2 mb-3">
                {profile.skills.map((skill) => (
                  <SkillTag key={skill} skill={skill} onRemove={removeSkill} />
                ))}
                {profile.skills.length === 0 && (
                  <p className="text-white/25 text-xs">No skills added yet — upload your resume or type below</p>
                )}
              </div>
              <div className="relative">
                <input
                  value={skillInput}
                  onChange={(e) => { setSkillInput(e.target.value); setShowSuggestions(true); }}
                  onKeyDown={(e) => e.key === "Enter" && addSkill(skillInput)}
                  onFocus={() => setShowSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                  placeholder="Type a skill and press Enter..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-violet-500/50 transition-all"
                />
                {showSuggestions && skillInput && filteredSuggestions.length > 0 && (
                  <div className="absolute top-full mt-1 left-0 right-0 bg-[#1a1a2e] border border-white/10 rounded-xl overflow-hidden z-10">
                    {filteredSuggestions.slice(0, 5).map((s) => (
                      <button key={s} onMouseDown={() => addSkill(s)}
                        className="w-full text-left px-3 py-2 text-sm text-white/60 hover:bg-white/5 hover:text-white transition-colors">
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Save */}
            <button
              onClick={handleSave}
              className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${
                saved
                  ? "bg-green-500/20 border border-green-500/30 text-green-400"
                  : "bg-violet-600 hover:bg-violet-500 text-white"
              }`}
            >
              {saved ? "✓ Profile saved!" : "Save profile"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}