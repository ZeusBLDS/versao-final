import React, { useState } from "react";

export default function Payment({ plan, onConfirm, state }){
  const [cpf, setCpf] = useState("");
  const [file, setFile] = useState(null);

  if(!plan) return <div className="card p-4">Selecione um plano antes de pagar.</div>;

  function handleConfirm(){
    if(!cpf) return alert('Informe o CPF');
    if(!file) return alert('Anexe o comprovante');
    onConfirm(cpf, plan, file.name);
  }

  return (
    <div className="card p-4 space-y-3">
      <h2 className="text-lg font-bold">Pagamento - {plan.name}</h2>
      <div className="text-sm">Pague via PIX para: <span className="font-mono">62179867360</span></div>
      <div className="text-sm">Valor a pagar: <strong>{plan.amount.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}</strong></div>

      <div>
        <label className="text-sm block">CPF</label>
        <input className="input mt-1 w-full" value={cpf} onChange={e=>setCpf(e.target.value)} placeholder="00000000000"/>
      </div>

      <div>
        <label className="text-sm block">Anexar comprovante</label>
        <div className="upload mt-1"><input type="file" accept=".png,.jpg,.jpeg,.pdf" onChange={e=>setFile(e.target.files[0])} /></div>
        {file && <div className="text-sm mt-1">Arquivo: {file.name}</div>}
      </div>

      <div className="mt-2"><button className="btn-primary" onClick={handleConfirm}>Confirmar pagamento</button></div>

      <div className="note">Informação: investidores poderão sacar 65% do valor investido após 5 dias.</div>
    </div>
  );
}