import { useState, FormEvent } from "react";
import { Search, Loader2 } from "lucide-react";
import { motion } from "motion/react";

interface SearchBarProps {
  onSearch: (cidade: string) => void;
  loading: boolean;
}

export function SearchBar({ onSearch, loading }: SearchBarProps) {
  const [cidade, setCidade] = useState("");
  const [focused, setFocused] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearch(cidade);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex gap-3">
        <div className="flex-1 relative">
          <div
            className="absolute inset-0 rounded-2xl transition-opacity duration-500 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at 50% 50%, rgba(124,140,255,0.35) 0%, transparent 70%)",
              opacity: focused ? 1 : 0,
              filter: "blur(8px)",
              transform: "scale(1.08)",
            }}
          />
          <input
            type="text"
            value={cidade}
            onChange={(e) => setCidade(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Digite o nome da cidade..."
            disabled={loading}
            className="relative w-full px-5 py-4 pl-5 pr-12 rounded-2xl text-foreground placeholder:text-muted-foreground focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
            style={{
              background: "rgba(255,255,255,0.08)",
              border: `1px solid ${focused ? "rgba(124,140,255,0.6)" : "rgba(255,255,255,0.12)"}`,
              backdropFilter: "blur(20px)",
              fontFamily: "'Inter', sans-serif",
              fontSize: "1rem",
              color: "#e8edf8",
              boxShadow: focused
                ? "0 0 0 3px rgba(124,140,255,0.15), inset 0 1px 0 rgba(255,255,255,0.1)"
                : "inset 0 1px 0 rgba(255,255,255,0.08)",
            }}
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
        </div>

        <motion.button
          type="submit"
          disabled={loading}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="relative px-7 py-4 rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 overflow-hidden flex items-center gap-2 font-medium"
          style={{
            background:
              "linear-gradient(135deg, #7c8cff 0%, #5b72ff 50%, #38bdf8 100%)",
            boxShadow:
              "0 4px 24px rgba(91,114,255,0.4), 0 1px 0 rgba(255,255,255,0.2) inset",
            color: "#fff",
            fontFamily: "'Outfit', sans-serif",
            fontSize: "0.95rem",
            letterSpacing: "0.01em",
            border: "none",
          }}
        >
          <div
            className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              background:
                "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.18) 50%, transparent 60%)",
            }}
          />
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Buscando…</span>
            </>
          ) : (
            <span>Buscar</span>
          )}
        </motion.button>
      </div>
    </form>
  );
}
