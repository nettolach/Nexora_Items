# Avantis | Orçamento de Melhorias

Site de proposta de melhorias e novas funcionalidades para o **Projeto Avantis**, preparado por Netto para o cliente Felipe.

## Recursos

- ✅ Visual otimizado para **celulares** (mobile-first, responsivo)
- ✅ Sem login / sem cadastro
- ✅ Adicionar itens com **nome, descrição, preço e prazo**
- ✅ Seleção de itens com **cálculo automático** do investimento total e prazo somado
- ✅ Exportar seleção em **TXT**, **PDF** e **imagem (PNG)**
- ✅ Envio direto pelo **WhatsApp**
- ✅ Pronto para publicar no **GitHub Pages**

## Como publicar no GitHub Pages

1. Crie um repositório no GitHub (ex: `orcamento-avantis`).
2. Envie os arquivos `index.html`, `README.md` e `.nojekyll` para a branch `main` (ou `master`).
3. No repositório, vá em **Settings → Pages**.
4. Em **Build and deployment → Source**, selecione a branch e a pasta `/ (root)`.
5. Salve. O site estará disponível em: `https://seuusuario.github.io/orcamento-avantis/`

O arquivo `.nojekyll` evita que o GitHub Pages ignore arquivos por padrão do Jekyll.

## Estrutura

```
orcamento-avantis/
├── index.html      # Site completo (HTML + CSS + JS em um só arquivo)
├── README.md       # Este arquivo
└── .nojekyll       # Necessário para o GitHub Pages
```

## Personalização

Edite o `index.html` para alterar:
- Cores (variáveis CSS no início da tag `<style>`)
- Nomes (Netto / Felipe / Avantis)
- Textos da proposta

Não é necessário banco de dados nem servidor: tudo roda no navegador do visitante.
