import React, { useState } from "react";

export default function Auth({ type, onLogin, onRegister, state }){
  const [name,setName]=useState(''); const [cpf,setCpf]=useState(''); const [phone,setPhone]=useState('');
  const [password,setPassword]=useState(''); const [password2,setPassword2]=useState(''); const [invite,setInvite]=useState('');

  if(type==='login') return (
    <div className="card p-4">
      <h3 className="font-bold">Login</h3>
      <div className="mt-3">
        <label className="text-sm">CPF</label>
        <input className="input mt-1 w-full" value={cpf} onChange={e=>setCpf(e.target.value)} />
      </div>
      <div className="mt-3">
        <label className="text-sm">Senha</label>
        <input type="password" className="input mt-1 w-full" value={password} onChange={e=>setPassword(e.target.value)} />
      </div>
      <div className="mt-4"><button className="btn-primary" onClick={()=>{ const r = onLogin(cpf,password); if(r?.error) alert(r.error); }}>Entrar</button></div>
    </div>
  );

  return (
    <div className="card p-4 space-y-2">
      <h3 className="font-bold">Cadastro</h3>
      <input className="input" placeholder="Nome" value={name} onChange={e=>setName(e.target.value)} />
      <input className="input" placeholder="CPF" value={cpf} onChange={e=>setCpf(e.target.value)} />
      <input className="input" placeholder="Telefone" value={phone} onChange={e=>setPhone(e.target.value)} />
      <input className="input" placeholder="Código de convite (opcional)" value={invite} onChange={e=>setInvite(e.target.value)} />
      <input className="input" type="password" placeholder="Senha" value={password} onChange={e=>setPassword(e.target.value)} />
      <input className="input" type="password" placeholder="Confirmar senha" value={password2} onChange={e=>setPassword2(e.target.value)} />
      <div><button className="btn-primary" onClick={()=>{ if(!name||!cpf||!password) return alert('Preencha nome, cpf e senha'); if(password!==password2) return alert('Senhas não coincidem'); const r = onRegister({ name, cpf, phone, password, invite }); if(r?.error) alert(r.error); else alert('Cadastro realizado! Faça login.'); }}>Cadastrar</button></div>
    </div>
  );
}