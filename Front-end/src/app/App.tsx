import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CloudOff } from "lucide-react";
import { WeatherCard } from "./components/WeatherCard";
import { SearchBar } from "./components/SearchBar";

const API_BASE_URL = "http://localhost:8000";

interface WeatherData {
  cidade: string;
  temperatura_atual: number;
  sensacao_termica: number;
  descricao: string;
  umidade: string;
}

function Particle({ delay, x, size }: { delay: number; x: number; size: number }) {
  return (
    <motion.div
      className="absolute bottom-0 rounded-full pointer-events-none"
      style={{
        left: `${x}%`,
        width: size,
        height: size,
        background: "rgba(124,140,255,0.25)",
        filter: "blur(1px)",
      }}
      animate={{
        y: [0, -window.innerHeight - 100],
        opacity: [0, 0.7, 0.7, 0],
        scale: [0.8, 1.1, 0.9, 0.8],
      }}
      transition={{
        duration: 12 + delay * 3,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
    />
  );
}

function AuroraBlob({
  style,
  animate,
}: {
  style: React.CSSProperties;
  animate: any;
}) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{ filter: "blur(80px)", ...style }}
      animate={animate}
      transition={{
        duration: 14,
        repeat: Infinity,
        repeatType: "mirror",
        ease: "easeInOut",
      }}
    />
  );
}

function WeatherSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="mt-6 rounded-3xl overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.12)",
        backdropFilter: "blur(20px)",
      }}
    >
      <div className="px-8 pt-8 pb-4 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full skeleton-pulse" />
        <div className="h-6 w-40 rounded-lg skeleton-pulse" />
      </div>
      <div className="px-8 py-6 flex flex-col items-center gap-4">
        <div className="w-20 h-20 rounded-full skeleton-pulse" />
        <div className="h-24 w-36 rounded-2xl skeleton-pulse" />
        <div className="h-5 w-32 rounded-lg skeleton-pulse" />
      </div>
      <div className="px-6 pb-6 grid grid-cols-3 gap-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-20 rounded-2xl skeleton-pulse"
          />
        ))}
      </div>
      <style>{`
        .skeleton-pulse {
          background: linear-gradient(90deg, rgba(255,255,255,0.06) 25%, rgba(255,255,255,0.12) 50%, rgba(255,255,255,0.06) 75%);
          background-size: 200% 100%;
          animation: skeleton-shimmer 1.6s infinite;
        }
        @keyframes skeleton-shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
    </motion.div>
  );
}

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  delay: i * 0.7,
  x: Math.floor(Math.random() * 100),
  size: 3 + Math.floor(Math.random() * 5),
}));

export default function App() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const buscarClima = async (cidade: string) => {
    if (!cidade.trim()) {
      setError("Por favor, digite o nome de uma cidade");
      return;
    }
    setLoading(true);
    setError(null);
    setWeatherData(null);
    try {
      const response = await fetch(
        `${API_BASE_URL}/clima/${encodeURIComponent(cidade)}`
      );
      if (response.ok) {
        setWeatherData(await response.json());
      } else if (response.status === 404) {
        setError("Cidade não encontrada. Verifique o nome e tente novamente.");
      } else {
        setError("Erro ao buscar dados do clima. Tente novamente mais tarde.");
      }
    } catch {
      setError("Erro ao conectar com o servidor. Verifique se a API está rodando.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="relative min-h-screen overflow-hidden flex items-center justify-center p-4 md:p-8"
      style={{ background: "#080d1a", fontFamily: "'Outfit', sans-serif" }}
    >
      <AuroraBlob
        style={{
          width: 520,
          height: 520,
          top: "-15%",
          left: "-10%",
          background: "radial-gradient(circle, rgba(91,114,255,0.22) 0%, transparent 70%)",
        }}
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
      />
      <AuroraBlob
        style={{
          width: 440,
          height: 440,
          bottom: "-10%",
          right: "-5%",
          background: "radial-gradient(circle, rgba(56,189,248,0.18) 0%, transparent 70%)",
        }}
        animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
      />
      <AuroraBlob
        style={{
          width: 300,
          height: 300,
          top: "40%",
          left: "55%",
          background: "radial-gradient(circle, rgba(167,139,250,0.15) 0%, transparent 70%)",
        }}
        animate={{ x: [0, 30, -20, 0], y: [0, -40, 20, 0] }}
      />

      {mounted && PARTICLES.map((p) => (
        <Particle key={p.id} delay={p.delay} x={p.x} size={p.size} />
      ))}

      <div className="relative z-10 w-full max-w-md flex flex-col items-center">
        <motion.div
          className="text-center mb-10 flex flex-col items-center"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <button className="group relative dark:bg-neutral-800 bg-neutral-200 rounded-full p-px overflow-hidden cursor-default mb-6">
            <span className="absolute inset-0 rounded-full overflow-hidden">
              <span className="inset-0 absolute pointer-events-none select-none">
                <span
                  className="block -translate-x-1/2 -translate-y-1/3 w-24 h-24 blur-xl"
                  style={{ background: 'linear-gradient(135deg, rgb(122, 105, 249), rgb(242, 99, 120), rgb(245, 131, 63))' }}
                ></span>
              </span>
            </span>

            <span className="inset-0 absolute pointer-events-none select-none border-glow-translate">
              <span
                className="block z-0 h-full w-12 blur-xl -translate-x-1/2 rounded-full border-glow-scale"
                style={{ background: 'linear-gradient(135deg, rgb(122, 105, 249), rgb(242, 99, 120), rgb(245, 131, 63))' }}
              ></span>
            </span>

            <span className="flex items-center justify-center gap-1 relative z-[1] dark:bg-neutral-950/90 bg-[#0a0f1c]/90 rounded-full py-1.5 px-4 pl-3 w-full">
              <span className="relative group-hover:scale-105 transition-transform group-hover:rotate-[360deg] duration-500">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-80 dark:opacity-100 star-rotate">
                  <path d="M11.5268 2.29489C11.5706 2.20635 11.6383 2.13183 11.7223 2.07972C11.8062 2.02761 11.903 2 12.0018 2C12.1006 2 12.1974 2.02761 12.2813 2.07972C12.3653 2.13183 12.433 2.20635 12.4768 2.29489L14.7868 6.97389C14.939 7.28186 15.1636 7.5483 15.4414 7.75035C15.7192 7.95239 16.0419 8.08401 16.3818 8.13389L21.5478 8.88989C21.6457 8.90408 21.7376 8.94537 21.8133 9.00909C21.8889 9.07282 21.9452 9.15644 21.9758 9.2505C22.0064 9.34456 22.0101 9.4453 21.9864 9.54133C21.9627 9.63736 21.9126 9.72485 21.8418 9.79389L18.1058 13.4319C17.8594 13.672 17.6751 13.9684 17.5686 14.2955C17.4622 14.6227 17.4369 14.9708 17.4948 15.3099L18.3768 20.4499C18.3941 20.5477 18.3835 20.6485 18.3463 20.7406C18.3091 20.8327 18.2467 20.9125 18.1663 20.9709C18.086 21.0293 17.9908 21.0639 17.8917 21.0708C17.7926 21.0777 17.6935 21.0566 17.6058 21.0099L12.9878 18.5819C12.6835 18.4221 12.345 18.3386 12.0013 18.3386C11.6576 18.3386 11.3191 18.4221 11.0148 18.5819L6.3978 21.0099C6.31013 21.0563 6.2112 21.0772 6.11225 21.0701C6.0133 21.0631 5.91832 21.0285 5.83809 20.9701C5.75787 20.9118 5.69563 20.8321 5.65846 20.7401C5.62128 20.6482 5.61066 20.5476 5.6278 20.4499L6.5088 15.3109C6.567 14.9716 6.54178 14.6233 6.43534 14.2959C6.32889 13.9686 6.14441 13.672 5.8978 13.4319L2.1618 9.79489C2.09039 9.72593 2.03979 9.63829 2.01576 9.54197C1.99173 9.44565 1.99524 9.34451 2.02588 9.25008C2.05652 9.15566 2.11307 9.07174 2.18908 9.00788C2.26509 8.94402 2.3575 8.90279 2.4558 8.88889L7.6208 8.13389C7.96106 8.08439 8.28419 7.95295 8.56238 7.75088C8.84058 7.54881 9.0655 7.28216 9.2178 6.97389L11.5268 2.29489Z" fill="url(#paint0_linear_171_8212)" stroke="url(#paint1_linear_171_8212)" strokeLinecap="round" strokeLinejoin="round"></path>
                  <defs>
                    <linearGradient id="paint0_linear_171_8212" x1="-0.5" y1="9" x2="15.5" y2="-1.5" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#7A69F9"></stop>
                      <stop offset="0.575" stopColor="#F26378"></stop>
                      <stop offset="1" stopColor="#F5833F"></stop>
                    </linearGradient>
                    <linearGradient id="paint1_linear_171_8212" x1="-0.5" y1="9" x2="15.5" y2="-1.5" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#7A69F9"></stop>
                      <stop offset="0.575" stopColor="#F26378"></stop>
                      <stop offset="1" stopColor="#F5833F"></stop>
                    </linearGradient>
                  </defs>
                </svg>
                <span className="rounded-full w-11 h-11 absolute opacity-0 dark:opacity-30 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 blur-lg star-shine" style={{ background: 'linear-gradient(135deg, rgb(59, 196, 242), rgb(122, 105, 249), rgb(242, 99, 120), rgb(245, 131, 63))' }}></span>
              </span>
              <span className="bg-gradient-to-b ml-1.5 dark:from-white dark:to-white/50 from-neutral-200 to-neutral-400 bg-clip-text text-[11px] font-semibold tracking-widest uppercase text-transparent group-hover:scale-105 transition transform-gpu">
                PREVISÃO EM TEMPO REAL DO MUNDO
              </span>
            </span>
          </button>

          <h1
            className="text-5xl md:text-6xl font-black tracking-tight leading-none mb-3"
            style={{
              background: "linear-gradient(135deg, #e8edf8 30%, #a5b4fc 70%, #67e8f9 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Previsão
            <br />
            do Tempo
          </h1>

          <p
            className="text-sm"
            style={{
              color: "rgba(255,255,255,0.4)",
              fontFamily: "'Inter', sans-serif",
              letterSpacing: "0.02em",
            }}
          >
            Consulte o clima de qualquer cidade do mundo! é irado, rápido e fácil.
          </p>
        </motion.div>

        <motion.div
          className="w-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <SearchBar onSearch={buscarClima} loading={loading} />
        </motion.div>

        <AnimatePresence>
          {error && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.35 }}
              className="mt-4 flex items-center gap-3 px-5 py-4 rounded-2xl w-full"
              style={{
                background: "rgba(248,113,113,0.12)",
                border: "1px solid rgba(248,113,113,0.25)",
                backdropFilter: "blur(16px)",
              }}
            >
              <CloudOff className="w-5 h-5 shrink-0" style={{ color: "#f87171" }} />
              <p
                className="text-sm"
                style={{ color: "#fca5a5", fontFamily: "'Inter', sans-serif" }}
              >
                {error}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {loading && (
            <div className="w-full">
              <WeatherSkeleton key="skeleton" />
            </div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {weatherData && !loading && (
            <div className="mt-5 w-full" key={weatherData.cidade}>
              <WeatherCard data={weatherData} />
            </div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {!weatherData && !error && !loading && (
            <motion.p
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-8 text-center text-xs"
              style={{
                color: "rgba(255,255,255,0.25)",
                fontFamily: "'Inter', sans-serif",
                letterSpacing: "0.03em",
              }}
            >
              Tente: São Paulo, Tokyo, Paris, New York…
            </motion.p>
          )}
        </AnimatePresence>
                <motion.p
          className="mt-10 text-center text-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          style={{
            color: "rgba(255,255,255,0.18)",
            fontFamily: "'Inter', sans-serif",
            letterSpacing: "0.04em",
          }}
        >
          Criado por Samuro.
        </motion.p>
      </div>
    </div>
  );
}