import React from "react";
import { Menu } from "lucide-react";

export function Navbar() {
  return (
    <nav className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center border-b border-white/10">
      {/*1. Logo */}
      <a
        href="/"
        className="text-2xl font-extrabold tracking-tighter text-slate-50 hover:text-purple-400 transition-colors"
      >
        Nexus.
      </a>

      {/*2Links de navegação / escondido no mobile, aparece no desktop */}
      <div className="hidden  md:flex space-x-6 items-center text-sm font-medium text-slate-300">
        <a href="#features" className="hover:text-purple-400 transition-colors">
          Funcionalidades
        </a>
        <a href="#pricing" className="hover:text-purple-400 transition-colors">
          Preços
        </a>
        <a href="#company" className="hover:text-purple-400 transition-colors">
          Empresa
        </a>
      </div>
      {/* 3.Botões de ação */}
      <div className="hidden sm:flex md:flex space-x-4 items-center">
        <button className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
          Login
        </button>
        <button className="px-5 py-2 text-sm font-semibold bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors shadow-purple-900/50">
          Começar Grátis
        </button>
      </div>
      {/*Icone do menu para mobile */}
      <button className="md:hidden text-slate-400 hover:text-white transition-colors">
        {" "}
        <Menu className="w-6 h-6" />{" "}
      </button>
    </nav>
  );
}
