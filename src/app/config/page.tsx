"use client";

import { useState } from "react";
import Image from "next/image";
import {
  LayoutDashboard,
  Palette,
  Key,
  Users,
  ListOrdered,
  MousePointerClick,
  Settings,
  Circle,
  MessageCircle,
} from "lucide-react";

const MENUS = [
  { id: "overview", label: "Visão geral", icon: LayoutDashboard },
  { id: "landing", label: "Landing Page", icon: Palette },
  { id: "tokens", label: "Tokens", icon: Key },
  { id: "users", label: "Usuários", icon: Users },
  { id: "steps", label: "Etapas", icon: ListOrdered },
  { id: "buttons", label: "Botões", icon: MousePointerClick },
  { id: "appearance", label: "Aparência", icon: Settings },
];

type ConfigButton = {
  id: string;
  title: string;
  icon: string;
  href?: string;
  is_special?: boolean;
  active: boolean;
};

const MOCK_USERS = [
  {
    id: "1",
    token: "a3f8c2…9b1e",
    sessionId: "sess-001",
    status: "online",
    remaining: 187,
    startedAt: "há 2 min",
    messages: [{ text: "Oi, como libero o acesso completo?", at: "18:12" }],
  },
  {
    id: "2",
    token: "7d2e91…c4a0",
    sessionId: "sess-002",
    status: "offline",
    remaining: 0,
    startedAt: "há 12 min",
    messages: [],
  },
  {
    id: "3",
    token: "f01b44…8e2d",
    sessionId: "sess-003",
    status: "online",
    remaining: 241,
    startedAt: "há 1 min",
    messages: [
      { text: "Não consigo ver os vídeos", at: "18:15" },
      { text: "Ajuda por favor", at: "18:16" },
    ],
  },
];

export default function ConfigPage() {
  const [activeMenu, setActiveMenu] = useState("overview");
  const [buttons, setButtons] = useState<ConfigButton[]>([
    { id: "1", title: "PRÉVIAS", icon: "play", is_special: true, active: true },
    { id: "2", title: "Instagram", icon: "instagram", href: "#", active: true },
    { id: "3", title: "Telegram", icon: "link", href: "#", active: true },
  ]);
  const [newBtnTitle, setNewBtnTitle] = useState("");

  function addButton() {
    if (!newBtnTitle.trim()) return;
    setButtons((b) => [
      ...b,
      { id: String(Date.now()), title: newBtnTitle.trim(), icon: "link", href: "#", active: true, is_special: false },
    ]);
    setNewBtnTitle("");
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex">
      <aside className="w-52 md:w-56 border-r border-pink-500/15 flex flex-col shrink-0">
        <div className="p-4 border-b border-pink-500/15">
          <Image src="/logo.png" alt="VIPFlix" width={110} height={36} />
        </div>
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {MENUS.map((m) => {
            const Icon = m.icon;
            const active = activeMenu === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setActiveMenu(m.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition ${
                  active ? "bg-pink-500/15 text-pink-300" : "text-zinc-400 hover:bg-white/5 hover:text-zinc-200"
                }`}
              >
                <Icon className="w-4 h-4" />
                {m.label}
              </button>
            );
          })}
        </nav>
      </aside>

      <main className="flex-1 p-5 md:p-8 overflow-auto">
        <h1 className="text-xl md:text-2xl font-bold mb-6">
          {MENUS.find((m) => m.id === activeMenu)?.label}
        </h1>

        {activeMenu === "overview" && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {[
              { label: "Total de acessos", value: "128" },
              { label: "Tokens gerados", value: "45" },
              { label: "Tokens ativos", value: "3" },
              { label: "Online agora", value: "2" },
              { label: "Sessões concluídas", value: "31" },
              { label: "Mensagens chat", value: "14" },
            ].map((card) => (
              <div key={card.label} className="glass rounded-2xl p-4">
                <p className="text-[11px] text-zinc-500 mb-1">{card.label}</p>
                <p className="text-xl font-bold text-pink-300">{card.value}</p>
              </div>
            ))}
          </div>
        )}

        {activeMenu === "tokens" && (
          <div className="space-y-4">
            <div className="flex gap-3 flex-wrap">
              <button className="btn-primary px-5 py-2.5 text-sm">Gerar token 5 min</button>
              <button className="btn-ghost px-5 py-2.5 text-sm">Gerar manualmente</button>
            </div>
            <div className="glass rounded-2xl p-5 text-sm text-zinc-400">
              Tokens únicos com hash. Após gerar, o usuário acessa o dashboard direto. Etapas aparecem só após os 5 min ou via botão Liberar acesso.
            </div>
          </div>
        )}

        {activeMenu === "landing" && (
          <div className="glass rounded-2xl p-5 space-y-4 max-w-xl">
            <p className="text-sm text-zinc-400">Editor da landing (foto, nome, bio, efeitos).</p>
            <input
              className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-pink-500/20 outline-none text-sm"
              placeholder="Nome do perfil"
              defaultValue="VIPFlix"
            />
            <textarea
              className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-pink-500/20 outline-none text-sm resize-none h-20"
              placeholder="Biografia"
              defaultValue="Conteúdo exclusivo e prévias especiais ✨"
            />
            <button className="btn-primary py-2.5 text-sm self-start px-6">Salvar</button>
          </div>
        )}

        {activeMenu === "users" && (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {MOCK_USERS.map((u) => (
              <div key={u.id} className="glass rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Circle
                      className={`w-2.5 h-2.5 fill-current ${
                        u.status === "online" ? "text-green-400" : "text-zinc-600"
                      }`}
                    />
                    <span className="text-xs font-mono text-zinc-400">{u.token}</span>
                  </div>
                  <span className="text-[10px] uppercase tracking-wide text-zinc-500">{u.status}</span>
                </div>
                <div className="flex justify-between text-xs text-zinc-400">
                  <span>Início: {u.startedAt}</span>
                  <span className="font-mono text-pink-300">
                    {u.remaining > 0 ? `${Math.floor(u.remaining / 60)}:${String(u.remaining % 60).padStart(2, "0")}` : "expirado"}
                  </span>
                </div>
                {u.messages.length > 0 && (
                  <div className="space-y-1.5 pt-1 border-t border-pink-500/10">
                    <div className="flex items-center gap-1.5 text-[11px] text-pink-400">
                      <MessageCircle className="w-3 h-3" />
                      Chat
                    </div>
                    {u.messages.map((m, i) => (
                      <div key={i} className="text-xs bg-black/30 rounded-lg px-2.5 py-1.5">
                        <span className="text-zinc-500 mr-2">{m.at}</span>
                        {m.text}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {activeMenu === "buttons" && (
          <div className="space-y-4 max-w-lg">
            <p className="text-sm text-zinc-400">Botões da landing page (ordem e ativação).</p>
            <div className="space-y-2">
              {buttons.map((b, idx) => (
                <div key={b.id} className="glass rounded-xl px-4 py-3 flex items-center gap-3">
                  <span className="text-xs text-zinc-500 w-5">{idx + 1}</span>
                  <input
                    className="flex-1 bg-transparent outline-none text-sm"
                    value={b.title}
                    onChange={(e) =>
                      setButtons((list) =>
                        list.map((x) => (x.id === b.id ? { ...x, title: e.target.value } : x))
                      )
                    }
                  />
                  {b.is_special && (
                    <span className="text-[10px] bg-pink-500/20 text-pink-300 px-2 py-0.5 rounded-full">especial</span>
                  )}
                  <button
                    onClick={() =>
                      setButtons((list) => list.map((x) => (x.id === b.id ? { ...x, active: !x.active } : x)))
                    }
                    className={`text-[10px] px-2 py-0.5 rounded-full ${
                      b.active ? "bg-green-500/20 text-green-300" : "bg-zinc-700 text-zinc-400"
                    }`}
                  >
                    {b.active ? "ativo" : "off"}
                  </button>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                value={newBtnTitle}
                onChange={(e) => setNewBtnTitle(e.target.value)}
                placeholder="Novo botão"
                className="flex-1 px-4 py-2 rounded-xl bg-black/40 border border-pink-500/20 outline-none text-sm"
              />
              <button onClick={addButton} className="btn-primary px-4 py-2 text-sm">
                Adicionar
              </button>
            </div>
            <button className="btn-primary py-2.5 text-sm px-6">Salvar botões</button>
          </div>
        )}

        {(activeMenu === "steps" || activeMenu === "appearance") && (
          <div className="glass rounded-2xl p-5 text-sm text-zinc-400">
            Módulo <strong className="text-zinc-200">{activeMenu}</strong> pronto para integração com Supabase
            (tabelas em <code className="text-pink-300">schema.sql</code>).
          </div>
        )}
      </main>
    </div>
  );
}
