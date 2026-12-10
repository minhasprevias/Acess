"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { LogOut, Clock, Play, Unlock, MessageCircle, X, Send, Check } from "lucide-react";
import { formatTimeRemaining } from "@/lib/utils";

const MOCK_CATEGORIES = [
  {
    id: "1",
    name: "Destaques",
    items: [
      { id: "a", title: "Prévia Especial", type: "video", duration: "4:32" },
      { id: "b", title: "Momento Íntimo", type: "photo", duration: null },
      { id: "c", title: "Exclusivo 01", type: "video", duration: "8:15" },
      { id: "d", title: "Bastidores", type: "video", duration: "2:40" },
    ],
  },
  {
    id: "2",
    name: "Novidades",
    items: [
      { id: "e", title: "Nova Coleção", type: "photo", duration: null },
      { id: "f", title: "Clip Quente", type: "video", duration: "6:10" },
      { id: "g", title: "Making Of", type: "video", duration: "3:55" },
      { id: "h", title: "Exclusivo 02", type: "video", duration: "11:20" },
    ],
  },
  {
    id: "3",
    name: "Vídeos",
    items: [
      { id: "i", title: "Clip 01", type: "video", duration: "5:00" },
      { id: "j", title: "Clip 02", type: "video", duration: "7:22" },
      { id: "k", title: "Clip 03", type: "video", duration: "4:18" },
      { id: "l", title: "Clip 04", type: "video", duration: "9:05" },
    ],
  },
];

const STEPS = [
  { number: 1, title: "Confirme seu interesse", message: "Marque que deseja liberar o acesso completo." },
  { number: 2, title: "Siga as orientações", message: "Siga as instruções para desbloquear o conteúdo premium." },
  { number: 3, title: "Liberar acesso", message: "Conclua para manter o acesso após o tempo de prévia." },
];

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("sid");

  const [remaining, setRemaining] = useState(300);
  const [expired, setExpired] = useState(false);
  const [showSteps, setShowSteps] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [checked, setChecked] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMsg, setChatMsg] = useState("");
  const [chatHistory, setChatHistory] = useState<{ text: string; from: "user" | "sys" }[]>([]);

  useEffect(() => {
    if (!sessionId) {
      router.replace("/");
      return;
    }
    const interval = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setExpired(true);
          setShowSteps(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [sessionId, router]);

  function handleExit() {
    document.cookie = "vf_session=; Max-Age=0; path=/";
    router.push("/");
  }

  function openLiberar() {
    setShowSteps(true);
    setStepIdx(0);
    setChecked(false);
  }

  function handleStepNext() {
    if (!checked) return;
    if (stepIdx < STEPS.length - 1) {
      setStepIdx((i) => i + 1);
      setChecked(false);
    } else {
      setShowSteps(false);
      setExpired(false);
      setRemaining(300);
    }
  }

  function sendChat() {
    if (!chatMsg.trim()) return;
    setChatHistory((h) => [...h, { text: chatMsg.trim(), from: "user" }]);
    // In production: POST to API → appears on config user card
    setChatMsg("");
    setTimeout(() => {
      setChatHistory((h) => [...h, { text: "Mensagem recebida. Aguarde o suporte.", from: "sys" }]);
    }, 800);
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] overflow-x-hidden">
      <header className="sticky top-0 z-50 glass-strong border-b border-pink-500/20">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-3 py-2.5 gap-2">
          <Image src="/logo.png" alt="VIPFlix" width={100} height={32} className="object-contain shrink-0" />
          <div className="flex items-center gap-2 flex-wrap justify-end">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-xs">
              <Clock className="w-3.5 h-3.5 text-pink-400" />
              <span className="font-mono text-pink-300">{formatTimeRemaining(remaining)}</span>
            </div>
            <button
              onClick={openLiberar}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white text-xs font-semibold shadow-lg shadow-pink-500/30"
            >
              <Unlock className="w-3.5 h-3.5" />
              Liberar acesso
            </button>
            <button onClick={handleExit} className="p-1.5 rounded-full hover:bg-white/5 text-zinc-400" title="Sair">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative h-44 md:h-56 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-900/70 via-purple-900/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
        <div className="relative h-full max-w-6xl mx-auto flex flex-col justify-end px-4 pb-6">
          <h2 className="text-xl md:text-2xl font-bold">Prévia Especial</h2>
          <p className="text-xs text-zinc-300 mt-0.5 max-w-sm">Conteúdo exclusivo liberado para esta sessão.</p>
          <button className="mt-3 self-start flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black font-semibold text-xs hover:bg-pink-100 transition">
            <Play className="w-3.5 h-3.5 fill-current" />
            Assistir agora
          </button>
        </div>
      </section>

      {/* Grid estilo tube */}
      <div className="max-w-6xl mx-auto px-3 py-6 space-y-8">
        {MOCK_CATEGORIES.map((cat) => (
          <section key={cat.id}>
            <h3 className="text-base font-semibold mb-3 text-zinc-100 px-1">{cat.name}</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
              {cat.items.map((item) => (
                <div key={item.id} className="group cursor-pointer">
                  <div className="aspect-video rounded-lg overflow-hidden bg-gradient-to-br from-pink-900/50 to-purple-900/30 border border-pink-500/15 relative">
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition bg-black/50">
                      <Play className="w-8 h-8 text-white fill-white/90" />
                    </div>
                    {item.duration && (
                      <span className="absolute bottom-1.5 right-1.5 text-[10px] bg-black/80 px-1.5 py-0.5 rounded font-mono">
                        {item.duration}
                      </span>
                    )}
                    <span className="absolute top-1.5 left-1.5 text-[9px] uppercase tracking-wide bg-pink-600/90 px-1.5 py-0.5 rounded">
                      {item.type}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-medium truncate px-0.5">{item.title}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Chat flutuante */}
      <div className="fixed bottom-4 right-4 z-40">
        {chatOpen ? (
          <div className="w-72 sm:w-80 glass-strong rounded-2xl shadow-2xl border border-pink-500/25 overflow-hidden flex flex-col max-h-[60vh]">
            <div className="flex items-center justify-between px-3 py-2.5 border-b border-pink-500/20">
              <span className="text-sm font-medium text-pink-300">Suporte</span>
              <button onClick={() => setChatOpen(false)} className="p-1 text-zinc-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-2 min-h-[140px]">
              {chatHistory.length === 0 && (
                <p className="text-xs text-zinc-500 text-center py-6">Envie uma mensagem livre</p>
              )}
              {chatHistory.map((m, i) => (
                <div
                  key={i}
                  className={`text-xs px-3 py-2 rounded-xl max-w-[85%] ${
                    m.from === "user"
                      ? "ml-auto bg-pink-600/40 text-white"
                      : "bg-white/5 text-zinc-300"
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>
            <div className="flex gap-2 p-2 border-t border-pink-500/15">
              <input
                value={chatMsg}
                onChange={(e) => setChatMsg(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendChat()}
                placeholder="Sua mensagem..."
                className="flex-1 bg-black/40 border border-pink-500/20 rounded-full px-3 py-1.5 text-xs outline-none focus:border-pink-500"
              />
              <button onClick={sendChat} className="p-2 rounded-full bg-pink-600 text-white">
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setChatOpen(true)}
            className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center shadow-lg shadow-pink-500/40"
          >
            <MessageCircle className="w-5 h-5 text-white" />
          </button>
        )}
      </div>

      {/* Modal etapas */}
      {showSteps && (
        <div className="fixed inset-0 z-[60] bg-black/80 flex items-end sm:items-center justify-center p-4">
          <div className="w-full max-w-sm glass-strong rounded-3xl p-6 space-y-5">
            <div className="text-center">
              <span className="inline-block px-3 py-1 rounded-full text-[10px] font-medium bg-pink-500/20 text-pink-300 mb-2">
                ETAPA {String(STEPS[stepIdx].number).padStart(2, "0")}
              </span>
              <h2 className="text-lg font-bold">{STEPS[stepIdx].title}</h2>
              <p className="text-sm text-zinc-400 mt-1">{STEPS[stepIdx].message}</p>
            </div>
            <label className="flex items-center gap-3 cursor-pointer select-none">
              <div
                className={`w-5 h-5 rounded border flex items-center justify-center transition ${
                  checked ? "bg-pink-500 border-pink-500" : "border-zinc-600"
                }`}
                onClick={() => setChecked(!checked)}
              >
                {checked && <Check className="w-3.5 h-3.5 text-white" />}
              </div>
              <span className="text-sm text-zinc-300">Já realizei esta etapa</span>
            </label>
            <button
              onClick={handleStepNext}
              disabled={!checked}
              className="w-full btn-primary py-3 text-sm disabled:opacity-40"
            >
              {stepIdx < STEPS.length - 1 ? "Próxima etapa" : "Concluir e liberar"}
            </button>
            {!expired && (
              <button onClick={() => setShowSteps(false)} className="w-full text-xs text-zinc-500 py-1">
                Fechar
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-pink-400">Carregando...</div>}>
      <DashboardContent />
    </Suspense>
  );
}
