import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import azakliLogo from "../assets/azaklistudio_logo.jpeg";
import { legal } from "../content/scoutRadarLegal";

const colors = { bg: "#0F0C1E", surface: "#1B1A2C", accent1: "#00E676", text: "#E6E6F0", mute: "#A6A6B3" };

export default function ScoutRadarLegal({ doc }) {
  const [lang, setLang] = useState(() => localStorage.getItem("privacy-lang") || "en");
  const page = legal[doc][lang];

  const toggleLang = () => {
    const next = lang === "tr" ? "en" : "tr";
    setLang(next);
    localStorage.setItem("privacy-lang", next);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `${page.title} · Scout Radar`;
  }, [page.title]);

  return (
    <div className="min-h-screen w-full" style={{ background: colors.bg }}>
      <header className="sticky top-0 z-50 backdrop-blur" style={{ backgroundColor: "rgba(15,12,30,0.8)" }}>
        <div className="mx-auto max-w-3xl px-4 py-4 flex items-center justify-between">
          <Link to="/product/scout-radar" className="flex items-center gap-3">
            <img src={azakliLogo} alt="Azakli Studio" className="w-8 h-8 rounded-xl object-cover" />
            <ArrowLeft className="w-5 h-5" style={{ color: colors.text }} />
            <span className="font-semibold" style={{ color: colors.text }}>Scout Radar</span>
          </Link>
          <button onClick={toggleLang} className="px-3 py-1 rounded-lg border text-xs" style={{ borderColor: "#ffffff22", color: colors.text }}>
            {lang.toUpperCase()}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8 pb-16 text-left">
        <h1 className="text-3xl font-bold mb-2" style={{ color: colors.text }}>{page.title}</h1>
        <p className="text-sm mb-8" style={{ color: colors.mute }}>{page.updated}</p>
        {page.sections.map(([heading, ...paragraphs]) => (
          <section key={heading} className="rounded-2xl p-6 mb-4 border" style={{ background: colors.surface, borderColor: "#ffffff14" }}>
            <h2 className="text-lg font-semibold mb-3" style={{ color: colors.accent1 }}>{heading}</h2>
            {paragraphs.map((text) => (
              <p key={text} className="text-sm leading-relaxed mb-2" style={{ color: colors.mute }}>{text}</p>
            ))}
          </section>
        ))}
      </main>
    </div>
  );
}
