import React from "react";

export default function Home({ onStartPayment, onNavigate }){
  const quick = [
    { id:'p150', name:'R$150', amount:150, returnPct:65 },
    { id:'p300', name:'R$300', amount:300, returnPct:100 },
    { id:'p500', name:'R$500', amount:500, returnPct:100 },
    { id:'p600', name:'R$600', amount:600, returnPct:110 },
  ];
  return (
    <section className="space-y-4">
      <div className="card p-4 flex flex-col sm:flex-row gap-4 items-start">
        <div className="flex-1">
          <h2 className="text-2xl font-bold">Hora da Virada</h2>
          <p className="text-slate-600 mt-2">O objetivo é simples: crescer juntos. Se cada um aqui tiver foco, disciplina e objetivo claro, a gente consegue chegar longe, com resultados reais e consistentes.</p>

          <div className="mt-4">
            <h3 className="font-semibold">Planos</h3>
            <div className="grid grid-cols-2 gap-3 mt-3">
              {quick.map(p=>(
                <div key={p.id} className="p-3 border rounded-lg flex flex-col gap-2">
                  <div className="font-semibold">{p.name}</div>
                  <div className="text-sm text-slate-500">Retorno: {p.returnPct}%</div>
                  <div className="mt-2"><button className="btn-primary" onClick={()=>onStartPayment(p)}>Selecionar</button></div>
                </div>
              ))}
            </div>
          </div>

          <div className="note mt-4">Observação: investidores poderão sacar 65% do seu valor investido após 5 dias.</div>
        </div>
        <div className="hero-visual">[Imagem de gráficos]</div>
      </div>
    </section>
  );
}