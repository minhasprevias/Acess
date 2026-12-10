"use client";

import { useState } from "react";
import Image from "next/image";
import { Upload, FolderOpen, Film, Image as ImageIcon } from "lucide-react";

export default function DashboardConfigPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <header className="border-b border-pink-500/15 px-6 py-4 flex items-center justify-between">
        <Image src="/logo.png" alt="VIPFlix" width={120} height={40} />
        <h1 className="text-lg font-semibold text-zinc-200">Biblioteca de Streaming</h1>
      </header>

      <main className="max-w-5xl mx-auto p-6 space-y-8">
        {/* Upload area */}
        <section className="glass rounded-2xl p-6">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Upload className="w-5 h-5 text-pink-400" />
            Upload de conteúdo
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {["Vídeo", "Foto", "Capa", "Banner"].map((label) => (
              <label
                key={label}
                className="aspect-video rounded-xl border-2 border-dashed border-pink-500/30 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-pink-400/60 transition text-sm text-zinc-400"
              >
                <Upload className="w-6 h-6 text-pink-500/60" />
                {label}
                <input type="file" className="hidden" />
              </label>
            ))}
          </div>
        </section>

        {/* Categories */}
        <section className="glass rounded-2xl p-6">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <FolderOpen className="w-5 h-5 text-pink-400" />
            Categorias
          </h2>
          <p className="text-sm text-zinc-500 mb-4">
            Crie, edite, reordene e ative/desative categorias. Dados em{" "}
            <code className="text-pink-300">content_categories</code>.
          </p>
          <button className="btn-primary px-4 py-2 text-sm">Nova categoria</button>
        </section>

        {/* Media library */}
        <section className="glass rounded-2xl p-6">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Film className="w-5 h-5 text-pink-400" />
            Biblioteca
          </h2>
          <div className="flex gap-2 mb-4">
            <input
              className="flex-1 px-4 py-2 rounded-xl bg-black/40 border border-pink-500/20 text-sm outline-none"
              placeholder="Pesquisar..."
            />
            <select className="px-3 py-2 rounded-xl bg-black/40 border border-pink-500/20 text-sm outline-none">
              <option>Todos</option>
              <option>Vídeos</option>
              <option>Fotos</option>
            </select>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="aspect-[2/3] rounded-xl bg-gradient-to-br from-pink-900/30 to-purple-900/20 border border-pink-500/15 flex items-center justify-center"
              >
                <ImageIcon className="w-8 h-8 text-pink-500/30" />
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
