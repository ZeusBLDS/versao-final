import React from "react";

export default function Header({ onNavigate, loggedIn, onLogout }){
  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="logo-badge">HV</div>
        <div>
          <div className="font-bold text-lg">Hora da Virada</div>
          <div className="text-sm text-slate-500">O objetivo é simples: crescer juntos.</div>
        </div>
      </div>

      <nav className="flex items-center gap-2">
        <button className="btn-ghost" onClick={()=>onNavigate('home')}>Início</button>
        <button className="btn-ghost" onClick={()=>onNavigate('plans')}>Planos</button>
        <button className="btn-ghost" onClick={()=>onNavigate('referrals')}>Bônus</button>
        <button className="btn-ghost" onClick={()=>onNavigate('contact')}>Contato</button>
        {loggedIn ? (
          <>
            <button className="btn-ghost" onClick={()=>onNavigate('dashboard')}>Minha Conta</button>
            <button className="btn-primary" onClick={onLogout}>Logout</button>
          </>
        ) : (
          <>
            <button className="btn-ghost" onClick={()=>onNavigate('login')}>Entrar</button>
            <button className="btn-primary" onClick={()=>onNavigate('register')}>Cadastrar</button>
          </>
        )}
      </nav>
    </header>
  );
}