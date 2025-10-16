import React from "react";
const PLANS = [
  { id: "p150", name: "Plano R$150", amount:150, returnPct:65 },
  { id: "p300", name: "Plano R$300", amount:300, returnPct:100 },
  { id: "p500", name: "Plano R$500", amount:500, returnPct:100 },
  { id: "p600", name: "Plano R$600", amount:600, returnPct:110 },
  { id: "p900", name: "Plano R$900", amount:900, returnPct:110 },
  { id: "p1000", name: "Plano R$1000", amount:1000, returnPct:125 },
  { id: "p2000", name: "Plano R$2000", amount:2000, returnPct:125 },
  { id: "p5000", name: "Plano R$5000", amount:5000, returnPct:125 },
];

export default function Plans({ onStartPayment }){
  return (
    <section>
      <div className="card p-4">
        <h2 className="text-lg font-bold">Planos disponíveis</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
          {PLANS.map(p=> (
            <div key={p.id} className="p-4 border rounded-lg">
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-semibold">{p.name}</div>
                  <div className="text-sm text-slate-500">Retorno: {p.returnPct}%</div>
                </div>
                <div className="text-right font-bold">{p.amount.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}</div>
              </div>
              <div className="mt-3"><button className="btn-primary" onClick={()=>onStartPayment(p)}>Selecionar</button></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}