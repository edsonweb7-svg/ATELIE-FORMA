# Atelier Forma — Móveis Planejados em São Paulo

Landing page 100% estática construída com **Vite + React + TypeScript + Tailwind CSS**, configurada com `base: './'` e caminhos relativos (`./images/...`) para publicação direta no **GitHub Pages** (incluindo subdiretórios como `usuario.github.io/repositorio/`).

## Personalizar a imagem da planta 3D

Substitua o arquivo `public/images/planta-3d-studio.jpg` (ou qualquer imagem em `public/images/`) mantendo o mesmo nome — o site já exibe um fallback arquitetônico elegante caso alguma imagem seja removida.

## Publicar no GitHub Pages em 3 comandos

```bash
# 1. Instale as dependências
npm install --legacy-peer-deps

# 2. Gere o build estático pronto para subdiretório na pasta dist/
npm run build

# 3. Publique a pasta dist/ na branch gh-pages
npx gh-pages -d dist
```

No GitHub, acesse **Settings → Pages**, selecione a branch **`gh-pages`** (pasta `/ (root)`) e salve.
