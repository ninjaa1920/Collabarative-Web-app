import { Link } from "react-router-dom";
import logo from "../assets/Nebula.png"
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate=useNavigate();
  const Sign=()=>{
    navigate("/login");
  }
  const features = [
    {
      title: "AI Channel Summaries",
      desc: "Catch up instantly with concise summaries of long discussions.",
      icon: "🧠",
    },
    {
      title: "Chat with PDFs",
      desc: "Upload documents and ask AI questions directly from them.",
      icon: "📄",
    },
    {
      title: "Real-time Collaboration",
      desc: "Work with teammates instantly using live messaging.",
      icon: "💬",
    },
    {
      title: "Private Channels",
      desc: "Secure discussions with invite-only collaboration.",
      icon: "🔒",
    },
    {
      title: "File Sharing",
      desc: "Share images, PDFs, and project resources effortlessly.",
      icon: "📎",
    },
    {
      title: "Workspaces",
      desc: "Organize teams and projects into dedicated spaces.",
      icon: "🏢",
    },
  ];

  return (
    <div className="relative min-h-screen  bg-[#05010b] text-white">

        {/* Purple Glow */}
        <div
            className="absolute inset-0 -z-10"
            style={{
                background: `
                radial-gradient(circle at top, rgba(139,92,246,0.55), transparent 45%),
                linear-gradient(to bottom, #1b0b2e 0%, #12051f 30%, #0d0318 60%, #05010b 100%)
                `,
            }}
        />
        {/* Grid */}
        <div
            className="absolute inset-0 opacity-40 -z-10"
            style={{
            backgroundImage: `
            linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
            }}
        ></div>

        <div className="relative z-10">

        {/* ================= NAVBAR ================= */}
        <nav className="sticky top-0 z-50 bg-[#08020F]/60 backdrop-blur-2xl border-b border-violet-500/10">
            <div className="max-w-7xl mx-auto h-20 px-8 flex items-center justify-between">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-4">
                <img
                    src={logo}
                    alt="Nebula Logo"
                    className="w-12 h-12 rounded-xl object-cover"
                />

                <div>
                    <span className="block text-2xl font-extrabold tracking-tight text-white">
                        Nebula
                    </span>
                    <span className="block text-xs text-violet-300">
                        AI Collaboration
                    </span>
                </div>
            </Link>

            {/* Center Navigation */}
            <div className="hidden md:flex items-center gap-2 rounded-full border border-violet-500/20 bg-white/5 p-2 backdrop-blur-xl">

                <a
                    href="#features"
                    className="rounded-full px-5 py-2 text-sm text-gray-300 transition hover:bg-violet-500/20 hover:text-white"
                >
                    Features
                </a>

                <a
                    href="#how"
                    className="rounded-full px-5 py-2 text-sm text-gray-300 transition hover:bg-violet-500/20 hover:text-white"
                >
                    How It Works
                </a>

                <a
                    href="#testimonials"
                    className="rounded-full px-5 py-2 text-sm text-gray-300 transition hover:bg-violet-500/20 hover:text-white"
                >
                    Testimonials
                </a>

            </div>

            {/* Right Side */}
            <div className="flex items-center gap-3">

                <Link
                    to="/login"
                    className="rounded-xl px-5 py-2 text-gray-300 transition hover:bg-white/5 hover:text-white"
                >
                    Log In
                </Link>

                <Link
                    to="/register"
                    className="rounded-full bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 px-6 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]"
                >
                    Get Started →
                </Link>
            </div>

        </div>
    </nav>

      {/* ================= HERO ================= */}
      <section className="max-w-6xl mx-auto px-8 py-28 text-center">

        <div className="inline-block px-5 py-2 rounded-full border border-violet-700 text-violet-300 mb-8">
          🚀 AI Powered Collaboration Platform
        </div>

        <h1 className="text-7xl font-extrabold leading-tight">
          Collaborate
          <span className="text-violet-400"> Smarter </span>
          With AI
        </h1>

        <p className="text-gray-400 text-xl max-w-3xl mx-auto mt-8">
          Build workspaces, chat with teammates, upload files,
          summarize conversations, and ask questions about PDFs —
          all in one intelligent collaboration platform.
        </p>

        <div className="flex justify-center gap-5 mt-12">
          <Link
            to="/register"
            className="bg-violet-600 hover:bg-violet-500 px-8 py-4 rounded-2xl font-semibold"
          >
            Start for Free
          </Link>

          <Link
            to="/login"
            className="border border-[#3A275A] px-8 py-4 rounded-2xl hover:bg-[#1A1030]"
          >
            Log In
          </Link>
        </div>
      </section>

      {/* ================= STATS ================= */}
<section className="max-w-6xl mx-auto mt-10 mb-24">
  <div className="grid md:grid-cols-4 rounded-3xl overflow-hidden border border-violet-500/20 bg-[#120826]/60 backdrop-blur-xl shadow-[0_0_50px_rgba(139,92,246,0.15)]">

    {[
      ["50+", "Workspaces"],
      ["1000+", "Messages"],
      ["500+", "AI Summaries"],
      ["99.9%", "Availability"],
    ].map(([num, label]) => (
      <div
        key={label}
        className="
          group
          relative
          text-center
          py-12
          border-r
          last:border-r-0
          border-violet-500/10
          transition-all
          duration-300
          hover:bg-violet-500/10
          hover:shadow-[inset_0_0_40px_rgba(139,92,246,0.2)]
          cursor-pointer
        "
      >
        {/* top glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[2px] w-0 bg-violet-400 transition-all duration-300 group-hover:w-full"></div>

        <h2 className="text-6xl font-extrabold text-violet-300 transition-transform duration-300 group-hover:scale-110">
          {num}
        </h2>

        <p className="mt-3 text-gray-400 group-hover:text-white transition">
          {label}
        </p>
      </div>
    ))}

  </div>
</section>

      {/* ================= FEATURES ================= */}
      <section
        id="features"
        className="max-w-6xl mx-auto py-28 px-8"
      >
        <h2 className="text-5xl font-bold text-center mb-16">
          Everything you need.
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

{features.map((feature) => (
  <div
    key={feature.title}
    className="
      group relative overflow-hidden
      rounded-[28px]
      border border-violet-500/20
      bg-gradient-to-br from-[#17082d] via-[#12061f] to-[#0b0315]
      p-8
      transition-all duration-300
      hover:-translate-y-2
      hover:border-violet-400
      hover:shadow-[0_0_35px_rgba(139,92,246,0.25)]
    "
  >
    {/* Glow blob */}
    <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-violet-500/20 blur-3xl opacity-0 group-hover:opacity-100 transition duration-500" />

    {/* Icon */}
    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-500/10 border border-violet-500/20 text-4xl transition-transform duration-300 group-hover:scale-110">
      {feature.icon}
    </div>

    {/* Title */}
    <h3 className="mb-3 text-3xl font-bold text-white group-hover:text-violet-300 transition-colors">
      {feature.title}
    </h3>

    {/* Description */}
    <p className="text-lg leading-8 text-gray-400">
      {feature.desc}
    </p>

    {/* Bottom accent */}
    <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-violet-500 to-fuchsia-400 transition-all duration-500 group-hover:w-full" />
  </div>
))}

        </div>
      </section>

      {/* ================= HOW ================= */}
<section
  id="how"
  className="max-w-6xl mx-auto py-32 px-8"
>
  <div className="text-center mb-20">
    <span className="px-5 py-2 rounded-full border border-violet-500/30 text-violet-300 text-sm tracking-widest uppercase">
      Simple Process
    </span>

    <h2 className="text-6xl font-extrabold mt-6 mb-4">
      Get started in minutes.
    </h2>

    <p className="text-gray-400 text-xl max-w-2xl mx-auto">
      Create a workspace, invite your team, collaborate in real time,
      and let AI handle the heavy lifting.
    </p>
  </div>

  <div className="space-y-8">
    {[
      {
        title: "Create your workspace",
        desc: "Set up your team workspace in seconds.",
      },
      {
        title: "Invite teammates",
        desc: "Bring everyone together with secure invitations.",
      },
      {
        title: "Chat & upload files",
        desc: "Share messages, images, and PDFs instantly.",
      },
      {
        title: "Use AI features",
        desc: "Generate summaries and ask questions about documents.",
      },
    ].map((step, index) => (
      <div
        key={step.title}
        className="
          group
          flex
          items-center
          gap-8
          rounded-3xl
          border
          border-violet-500/20
          bg-gradient-to-r
          from-[#160825]
          via-[#12051f]
          to-[#0d0318]
          p-8
          transition-all
          duration-300
          hover:border-violet-400
          hover:-translate-y-1
          hover:shadow-[0_0_30px_rgba(139,92,246,0.2)]
        "
        onClick={Sign}
      >
        {/* Number */}
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 text-3xl font-bold text-white group-hover:scale-110 transition">
          {String(index + 1).padStart(2, "0")}
        </div>

        {/* Text */}
        <div className="flex-1">
          <h3 className="text-3xl font-bold text-white mb-2 group-hover:text-violet-300 transition">
            {step.title}
          </h3>

          <p className="text-lg text-gray-400">
            {step.desc}
          </p>
        </div>

        {/* Arrow */}
        <div className="text-4xl text-violet-400 opacity-0 group-hover:opacity-100 transition">
          →
        </div>
      </div>
    ))}
  </div>
</section>

      {/* ================= TESTIMONIALS ================= */}
<section
  id="testimonials"
  className="max-w-7xl mx-auto py-32 px-8"
>
  <div className="text-center mb-20">
    <span className="px-5 py-2 rounded-full border border-violet-500/30 text-violet-300 text-sm uppercase tracking-widest">
      Testimonials
    </span>

    <h2 className="text-6xl font-extrabold mt-6 mb-4">
      Loved by teams worldwide.
    </h2>

    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
      Thousands of developers and organizations use Synapse to
      collaborate faster with AI.
    </p>
  </div>

  <div className="grid lg:grid-cols-3 gap-8">
    {[
      {
        name: "Sarah Johnson",
        role: "Product Manager",
        quote:
          "AI summaries reduced our daily stand-up time by almost 70%.",
      },
      {
        name: "Michael Chen",
        role: "Software Engineer",
        quote:
          "The PDF chat feature feels like having an expert reading documents for us.",
      },
      {
        name: "Emily Davis",
        role: "Team Lead",
        quote:
          "Real-time collaboration with AI has completely changed our workflow.",
      },
    ].map((item, index) => (
      <div
        key={index}
        className="
          group
          relative
          overflow-hidden
          rounded-3xl
          border
          border-violet-500/20
          bg-gradient-to-br
          from-[#17082d]
          via-[#12051f]
          to-[#0a0313]
          p-8
          transition-all
          duration-300
          hover:-translate-y-2
          hover:border-violet-400
          hover:shadow-[0_0_35px_rgba(139,92,246,0.25)]
        "
      >
        {/* glow */}
        <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-violet-500/20 blur-3xl opacity-0 group-hover:opacity-100 transition" />

        {/* stars */}
        <div className="flex gap-1 text-yellow-400 text-2xl mb-6">
          {[...Array(5)].map((_, i) => (
            <span key={i}>★</span>
          ))}
        </div>

        {/* quote */}
        <p className="text-gray-300 italic text-lg leading-8 mb-8">
          “{item.quote}”
        </p>

        {/* user */}
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-600 flex items-center justify-center text-xl font-bold">
            {item.name.charAt(0)}
          </div>

          <div>
            <h4 className="font-bold text-lg text-white">
              {item.name}
            </h4>

            <p className="text-gray-400 text-sm">
              {item.role}
            </p>
          </div>
        </div>
      </div>
    ))}
  </div>
</section>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-[#24123D] py-10 text-center text-gray-500">
        © {new Date().getFullYear()} Nebula • AI Collaboration Platform
      </footer>

    </div> {/* closes relative z-10 */}
    </div>
  );
}