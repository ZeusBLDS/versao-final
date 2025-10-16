import React, { useEffect, useState } from "react";

export default function Dashboard({ state, cpf }){
  const [now, setNow] = useState(Date.now());
  useEffect(()=>{ const t=setInterval(()=>setNow(Date.now()), 60000); return ()=>clearInterval(t); },[]);

  if(!cpf) return <div className="card p-4">Você não está logado.</div>;
  const user = state.users[cpf];
  if(!user) return <div className="card p-4">Usuário não encontrado.</div>;
  const activation = user.activePlan ? state.activations[user.activePlan] : null;

  function daysLeft(a){ return Math.max(0, Math.ceil((a.endTs - now)/(1000*60*60*24))); }

  return (
    <div className="card p-4 space-y-3">
      <div className="flex justify-between items-center">
        <div>
          <div className="font-bold">{user.name || 'Usuário'}</div>
          <div className="text-sm text-slate-500">CPF: {user.cpf}</div>
        </div>
        <div className="text-right">
          <div className="font-bold">{(user.referralCredit||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}</div>
          <div className="text-sm text-slate-500">Bônus</div>
        </div>
      </div>

      <div className="border-t pt-3">
        <h3 className="font-semibold">Plano contratado</h3>
        {!activation ? <div className="text-sm text-slate-500 mt-2">Você não possui um plano ativo.</div> : (
          <div className="mt-2 p-3 border rounded-lg">
            <div className="flex justify-between"><div>{activation.planId} — {activation.amount.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}</div><div>{activation.returnPct}%</div></div>
            <div className="mt-2 text-sm">Retorno previsto: {(activation.amount * (1+activation.returnPct/100)).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}</div>
            <div className="mt-1 text-sm">Início: {new Date(activation.startTs).toLocaleString()}</div>
            <div className="mt-1 text-sm">Término: {new Date(activation.endTs).toLocaleString()}</div>
            <div className="mt-2 font-medium">Tempo restante: {daysLeft(activation)} dias</div>
            <div className="mt-2 text-sm">Observação: saque parcial de 65% disponível após 5 dias.</div>
          </div>
        )}
      </div>
    </div>
  );
}