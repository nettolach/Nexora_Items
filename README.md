# Nexora | Orçamento de Melhorias

Sistema de proposta de melhorias e novas funcionalidades para o **Projeto Nexora** (marketplace / classificados), preparado por Netto.

## Funcionalidades

### Para o cliente (página pública — `index.html`)
- ✅ Visual otimizado para **celulares** (mobile-first, responsivo)
- ✅ **Modo escuro/claro** com persistência
- ✅ Lista de melhorias com descrição, prazo, complexidade e preço fixo
- ✅ Seleção de itens com **cálculo automático** do total e prazo somado
- ✅ Opção de **"Serviço Adicional" (Valor a tratar com o desenvolvedor)**
- ✅ Exportar seleção em **TXT**, **PDF** e **imagem (PNG)**
- ✅ Envio direto pelo **WhatsApp**
- ✅ **Sem login** — cliente apenas visualiza e seleciona
- ✅ **Não pode adicionar/editar itens** (apenas o admin)

### Para o administrador (painel `admin.html`)
- ✅ Login local (sem Supabase, sem backend)
- ✅ **Adicionar, editar e excluir** melhorias
- ✅ Definir complexidade: Baixo / Médio / Alto / Muito Alto / Serviço Adicional
- ✅ Preços fixos por complexidade (definidos pelo desenvolvedor)

## Preços por complexidade (fixos no sistema)

| Complexidade | Faixa | Preço fixo usado |
|--------------|-------|------------------|
| Baixo | R$ 10 – R$ 20 | R$ 15 |
| Médio | R$ 25 – R$ 40 | R$ 32 |
| Alto | R$ 45 – R$ 80 | R$ 62 |
| Muito Alto | R$ 120 – R$ 200 | R$ 160 |
| Serviço Adicional | a tratar | valor personalizado |

## Login do Administrador

- **E-mail:** `nettolach@gmail.com`
- **Senha:** `NettoLACH`

## Como publicar no GitHub Pages

1. Crie um repositório no GitHub (ex: `Nexora_Items`).
2. Envie os arquivos para a branch `main`:
   ```bash
   cd /home/netto/orcamento-avantis
   git init
   git remote add origin https://github.com/nettolach/Nexora_Items.git
   git add .
   git commit -m "Sistema de orçamento Nexora com admin, modo escuro e exportação"
   git branch -M main
   git push -u origin main
   ```
3. No GitHub: **Settings → Pages → Source**: selecione branch `main` e pasta `/ (root)`.
4. Site online: `https://nettolach.github.io/Nexora_Items/`

## Estrutura

```
orcamento-avantis/
├── index.html      # Site público (cliente escolhe itens)
├── admin.html      # Painel admin (login + gerenciar itens)
├── style.css       # Estilos com modo escuro/claro
├── app.js          # Lógica completa (auth, itens, tema, exportações)
├── README.md       # Este arquivo
└── .nojekyll       # Necessário para o GitHub Pages
```

Não é necessário banco de dados nem servidor: tudo roda no navegador (`localStorage`).