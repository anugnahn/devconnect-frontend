import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { register } from "../api/auth";
import { useAuth } from "../hooks/useAuth";

const ROLES = [
  {
    id: "DEVELOPER",
    label: "Developer",
    desc: "Find jobs matched to your actual skills",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
    ),
  },
  {
    id: "RECRUITER",
    label: "Recruiter",
    desc: "Post jobs and find top matched talent",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
    ),
  },
];

const STEPS = ["Role", "Details", "Done"];

export default function Register() {
  const [step, setStep] = useState(0);
  const [role, setRole] = useState("");
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { setUser } = useAuth();
  const navigate = useNavigate();

  const handleNext = () => {
    if (!role) { setError("Please select a role."); return; }
    setError("");
    setStep(1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) { setError("Passwords do not match."); return; }
    if (form.password.length < 6) { setError("Password must be at least 6 characters."); return; }
    setError("");
    setLoading(true);
    try {
      const data = await register(form.name, form.email, form.password, role);
      localStorage.setItem("token", data.token);
      setUser(data.user);
      setStep(2);
      setTimeout(() => {
        if (role === "DEVELOPER") navigate("/profile");
        else navigate("/recruiter");
      }, 1800);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center p-6">
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="absolute top-20 right-40 w-80 h-80 bg-violet-600/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-40 w-96 h-96 bg-blue-600/6 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-lg">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-10">
          <div className="w-8 h-8 bg-violet-500 rounded-lg flex items-center justify-center">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          </div>
          <span className="text-white font-semibold text-lg tracking-tight">DevConnect</span>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center gap-3 mb-10">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-3">
              <div className={`flex items-center gap-2 ${i <= step ? "opacity-100" : "opacity-30"}`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${i < step ? "bg-violet-500 text-white" : i === step ? "border-2 border-violet-500 text-violet-400" : "border border-white/20 text-white/40"}`}>
                  {i < step ? "✓" : i + 1}
                </div>
                <span className="text-xs text-white/50">{s}</span>
              </div>
              {i < STEPS.length - 1 && <div className={`w-8 h-px ${i < step ? "bg-violet-500" : "bg-white/10"}`} />}
            </div>
          ))}
        </div>

        <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-8 backdrop-blur-sm">
          {/* Step 0 — Role */}
          {step === 0 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-1 tracking-tight">I am a...</h2>
              <p className="text-white/40 text-sm mb-6">Choose your role to get started</p>
              <div className="space-y-3 mb-6">
                {ROLES.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => { setRole(r.id); setError(""); }}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all text-left ${
                      role === r.id
                        ? "border-violet-500/60 bg-violet-500/10 text-violet-300"
                        : "border-white/8 bg-white/3 text-white/60 hover:border-white/20 hover:bg-white/5"
                    }`}
                  >
                    <div className={`${role === r.id ? "text-violet-400" : "text-white/30"} transition-colors`}>{r.icon}</div>
                    <div>
                      <p className="font-semibold text-sm">{r.label}</p>
                      <p className="text-xs opacity-70 mt-0.5">{r.desc}</p>
                    </div>
                    {role === r.id && (
                      <div className="ml-auto w-5 h-5 rounded-full bg-violet-500 flex items-center justify-center">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                      </div>
                    )}
                  </button>
                ))}
              </div>
              {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
              <button
                onClick={handleNext}
                className="w-full bg-violet-600 hover:bg-violet-500 text-white font-semibold py-3 rounded-xl transition-all text-sm"
              >
                Continue →
              </button>
            </div>
          )}

          {/* Step 1 — Details */}
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-1 tracking-tight">Create account</h2>
              <p className="text-white/40 text-sm mb-6">
                Joining as a{" "}
                <span className="text-violet-400">{role === "DEVELOPER" ? "Developer" : "Recruiter"}</span>
                <button onClick={() => setStep(0)} className="ml-2 text-white/30 hover:text-white/60 text-xs underline">change</button>
              </p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-white/60 text-xs font-medium mb-2 uppercase tracking-widest">Full Name</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Anugna H N"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-violet-500/60 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-white/60 text-xs font-medium mb-2 uppercase tracking-widest">Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-violet-500/60 transition-all"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-white/60 text-xs font-medium mb-2 uppercase tracking-widest">Password</label>
                    <input
                      type="password"
                      required
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      placeholder="••••••••"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-violet-500/60 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-white/60 text-xs font-medium mb-2 uppercase tracking-widest">Confirm</label>
                    <input
                      type="password"
                      required
                      value={form.confirm}
                      onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                      placeholder="••••••••"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-violet-500/60 transition-all"
                    />
                  </div>
                </div>
                {error && (
                  <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 text-red-400 text-sm">{error}</div>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all text-sm mt-2"
                >
                  {loading ? "Creating account..." : "Create account"}
                </button>
              </form>
            </div>
          )}

          {/* Step 2 — Success */}
          {step === 2 && (
            <div className="text-center py-6">
              <div className="w-16 h-16 bg-violet-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">You're in!</h2>
              <p className="text-white/40 text-sm">Taking you to your dashboard...</p>
              <div className="mt-6 h-1 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-violet-500 rounded-full animate-pulse" style={{ width: "60%" }} />
              </div>
            </div>
          )}
        </div>

        {step < 2 && (
          <p className="text-white/25 text-sm text-center mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-violet-400 hover:text-violet-300 transition-colors">
              Sign in
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}