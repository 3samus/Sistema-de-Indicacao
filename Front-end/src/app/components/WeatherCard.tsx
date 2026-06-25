import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { MapPin, Thermometer, Droplets, Wind } from "lucide-react";

interface WeatherData {
  cidade: string;
  temperatura_atual: number;
  sensacao_termica: number;
  descricao: string;
  umidade: string;
}

interface WeatherCardProps {
  data: WeatherData;
}

function useCountUp(target: number, duration = 900) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    setValue(0);
    const startTime = performance.now();
    const endVal = Math.round(target);
    const animate = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(endVal * eased));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [target, duration]);
  return value;
}

function getWeatherIcon(descricao: string): string {
  const d = descricao.toLowerCase();
  if (d.includes("limpo") || d.includes("ensolarado")) return "☀️";
  if (d.includes("poucas nuvens")) return "🌤️";
  if (d.includes("nuvens dispersas")) return "⛅";
  if (d.includes("nublado") || (d.includes("nuvens") && !d.includes("poucas")))
    return "☁️";
  if (
    d.includes("chuva forte") ||
    d.includes("aguaceiro") ||
    d.includes("pancada")
  )
    return "🌧️";
  if (d.includes("chuva") || d.includes("garoa") || d.includes("chuvisco"))
    return "🌦️";
  if (d.includes("tempestade") || d.includes("trovão") || d.includes("raio"))
    return "⛈️";
  if (d.includes("neve") || d.includes("granizo")) return "❄️";
  if (
    d.includes("névoa") ||
    d.includes("neblina") ||
    d.includes("bruma") ||
    d.includes("fumaça")
  )
    return "🌫️";
  if (d.includes("vento") || d.includes("vendaval")) return "💨";
  return "🌡️";
}

function getTempAccent(temp: number): { from: string; to: string; glow: string } {
  if (temp <= 0)
    return { from: "#a5f3fc", to: "#67e8f9", glow: "rgba(103,232,249,0.4)" };
  if (temp <= 12)
    return { from: "#93c5fd", to: "#60a5fa", glow: "rgba(96,165,250,0.4)" };
  if (temp <= 22)
    return { from: "#6ee7b7", to: "#34d399", glow: "rgba(52,211,153,0.4)" };
  if (temp <= 30)
    return { from: "#fde68a", to: "#fbbf24", glow: "rgba(251,191,36,0.4)" };
  return { from: "#fca5a5", to: "#f87171", glow: "rgba(248,113,113,0.45)" };
}

const containerVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { 
      duration: 0.55, 
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number]
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 + i * 0.08, duration: 0.45, ease: "easeOut" as const }, // <-- Correção aqui!
  }),
};

export function WeatherCard({ data }: WeatherCardProps) {
  const temp = useCountUp(Math.round(data.temperatura_atual));
  const feelsLike = useCountUp(Math.round(data.sensacao_termica));
  const icon = getWeatherIcon(data.descricao);
  const accent = getTempAccent(data.temperatura_atual);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="relative overflow-hidden rounded-3xl"
      style={{
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.14)",
        backdropFilter: "blur(28px)",
        boxShadow:
          "0 32px 64px rgba(0,0,0,0.5), 0 1px 0 rgba(255,255,255,0.1) inset",
      }}
    >
      <div
        className="absolute -top-16 -right-16 w-56 h-56 rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${accent.glow} 0%, transparent 70%)`,
          filter: "blur(20px)",
        }}
      />

      <motion.div
        custom={0}
        variants={childVariants}
        initial="hidden"
        animate="visible"
        className="px-8 pt-8 pb-4 flex items-center gap-3"
      >
        <div
          className="flex items-center justify-center w-8 h-8 rounded-full"
          style={{ background: "rgba(255,255,255,0.1)" }}
        >
          <MapPin className="w-4 h-4 text-foreground/60" />
        </div>
        <h2
          className="text-2xl font-semibold tracking-tight text-foreground"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          {data.cidade}
        </h2>
      </motion.div>

      <motion.div
        custom={1}
        variants={childVariants}
        initial="hidden"
        animate="visible"
        className="px-8 py-6 text-center"
      >
        <div className="text-7xl mb-3 leading-none select-none">{icon}</div>

        <div
          className="text-[5.5rem] font-black leading-none mb-2 tabular-nums"
          style={{
            fontFamily: "'Outfit', sans-serif",
            background: `linear-gradient(135deg, ${accent.from}, ${accent.to})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            textShadow: "none",
            filter: `drop-shadow(0 0 24px ${accent.glow})`,
          }}
        >
          {temp}°
        </div>

        <p
          className="text-lg capitalize text-foreground/70 font-medium tracking-wide"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {data.descricao}
        </p>

        <div
          className="w-12 h-px mx-auto mt-5"
          style={{
            background: `linear-gradient(90deg, transparent, ${accent.from}88, transparent)`,
          }}
        />
      </motion.div>

      <div className="px-6 pb-6 grid grid-cols-3 gap-3">
        {[
          {
            icon: <Thermometer className="w-4 h-4" />,
            label: "Sensação",
            value: `${feelsLike}°C`,
            color: accent.from,
          },
          {
            icon: <Droplets className="w-4 h-4" />,
            label: "Umidade",
            value: data.umidade,
            color: "#67e8f9",
          },
          {
            icon: <Wind className="w-4 h-4" />,
            label: "Condições",
            value: data.descricao,
            color: "#c4b5fd",
            small: true,
          },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            custom={i + 2}
            variants={childVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-2 rounded-2xl p-4"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.09)",
            }}
          >
            <div
              className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest"
              style={{
                color: stat.color,
                opacity: 0.85,
                fontFamily: "'Inter', sans-serif",
              }}
            >
              {stat.icon}
              {stat.label}
            </div>
            <p
              className={`font-bold leading-tight capitalize ${stat.small ? "text-sm" : "text-xl"}`}
              style={{
                fontFamily: "'Outfit', sans-serif",
                color: "#e8edf8",
              }}
            >
              {stat.value}
            </p>
          </motion.div>
        ))}
      </div>
      <div
        className="px-8 py-3 text-center text-xs"
        style={{
          borderTop: "1px solid rgba(255,255,255,0.07)",
          color: "rgba(255,255,255,0.3)",
          fontFamily: "'Inter', sans-serif",
          letterSpacing: "0.04em",
        }}
      >
        Dados atualizados em tempo real · OpenWeatherMap
      </div>
    </motion.div>
  );
}
