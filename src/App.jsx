import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import Home from "./pages/Home";
import Plans from "./pages/Plans";
import Payment from "./pages/Payment";
import Dashboard from "./pages/Dashboard";
import Auth from "./pages/Auth";
import Referrals from "./pages/Referrals";
import Contact from "./pages/Contact";

// localStorage key
const LS_KEY = "hdv_clean_state_v1";

export default function App(){
  const [route, setRoute] = useState("home");
  const [state, setState] = useState(()=>{
    try { const raw = localStorage.getItem(LS_KEY); return raw ? JSON.parse(raw) : { users:{}, activations:{} }; }
    catch(e){ return { users:{}, activations:{} }; }
  });
  const [currentCpf, setCurrentCpf] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState(null);

  useEffect(()=> localStorage.setItem(LS_KEY, JSON.stringify(state)), [state]);

  function navigate(r){ setRoute(r); window.scrollTo({top:0,behavior:'smooth'}); }
  function startPayment(plan){ setSelectedPlan(plan); navigate('payment'); }

  function register(user){
    if(state.users[user.cpf]) return { error: 'CPF já cadastrado' };
    const code = Math.random().toString(36).slice(2,8).toUpperCase();
    const u = { ...user, code, referralCredit:0, referrals:[], activePlan:null, name: user.name || '' };
    setState(s => ({ ...s, users: { ...s.users, [user.cpf]: u } }));
    return { ok:true };
  }

  function login(cpf, password){
    const u = state.users[cpf];
    if(!u || u.password !== password) return { error: 'CPF ou senha inválidos' };
    setCurrentCpf(cpf);
    navigate('dashboard');
    return { ok:true };
  }

  function confirmPayment(cpf, plan, proofName){
    const id = Math.random().toString(36).slice(2,9).toUpperCase();
    const startTs = Date.now();
    const endTs = startTs + 30*24*60*60*1000;
    const activation = { id, cpf, planId: plan.id, amount: plan.amount, returnPct: plan.returnPct, startTs, endTs, proofName, confirmed:true };
    setState(s=>{
      const users = { ...s.users };
      if(users[cpf]) users[cpf].activePlan = id;
      // referral credit
      const inviter = Object.values(users).find(u=>u.referrals?.includes(cpf));
      if(inviter){ users[inviter.cpf].referralCredit = (users[inviter.cpf].referralCredit||0) + (plan.amount * 0.15); }
      return { ...s, activations: { ...s.activations, [id]: activation }, users };
    });
    setCurrentCpf(cpf);
    navigate('dashboard');
    return activation;
  }

  return (
    <div className="min-h-screen">
      <div className="container py-6">
        <Header onNavigate={navigate} loggedIn={!!currentCpf} onLogout={()=>{ setCurrentCpf(null); navigate('home'); }} />
        <main className="mt-6">
          {route === 'home' && <Home onStartPayment={startPayment} onNavigate={navigate} />}
          {route === 'plans' && <Plans onStartPayment={startPayment} />}
          {route === 'payment' && <Payment plan={selectedPlan} onConfirm={confirmPayment} state={state} />}
          {route === 'dashboard' && <Dashboard state={state} cpf={currentCpf} />}
          {route === 'login' && <Auth type='login' onLogin={login} state={state} />}
          {route === 'register' && <Auth type='register' onRegister={register} state={state} />}
          {route === 'referrals' && <Referrals />}
          {route === 'contact' && <Contact />}
        </main>
      </div>
    </div>
  );
}