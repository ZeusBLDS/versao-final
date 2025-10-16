#!/bin/bash
echo "🚀 Iniciando configuração do repositório Hora da Virada..."
git init
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/hora-da-virada.git
git add .
git commit -m "Versão inicial do Hora da Virada"
git push -u origin main
git checkout -b develop
echo "✅ Repositório configurado com sucesso!"
