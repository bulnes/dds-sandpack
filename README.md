# Sandpack com Biblioteca Privada @dds/react

Este projeto utiliza React + Vite + Sandpack para exibir exemplos interativos de código usando uma biblioteca privada local (@dds/react).

## Como Funciona

### Biblioteca Privada Local

A biblioteca `@dds/react` está incluída localmente em `public/dds-react/` e é carregada no Sandpack através de um processo automatizado:

1. **Script de Geração**: `scripts/generate-dds-files.js` lê todos os arquivos da biblioteca
2. **Arquivo JSON**: Os arquivos são exportados para `src/dds-files.json` (401 arquivos, ~1.4MB)
3. **Sandpack**: Os arquivos são registrados no Sandpack como arquivos ocultos em `/node_modules/@dds/react/`

### Atualizar a Biblioteca

Se a biblioteca `@dds/react` for atualizada, execute:

```bash
npm run generate-dds-files
```

Ou:

```bash
node scripts/generate-dds-files.js
```

## Estrutura do Projeto

```
sandpack/
├── public/
│   ├── dds-react/              # Biblioteca privada @dds/react
│   ├── @dds-react-2.19.0.tgz   # Pacote original
│   └── load-indicator.zip      # Exemplo load-indicator
├── scripts/
│   └── generate-dds-files.js   # Script de geração
├── src/
│   ├── App.tsx                 # Componente principal com Sandpack
│   ├── dds-files.json          # Arquivos da biblioteca (gerado)
│   └── dds-files.d.ts          # Tipos TypeScript
└── package.json
```

## Como Usar

### Desenvolvimento

```bash
npm run dev
```

### Criar Novo Exemplo

No `App.tsx`, modifique os arquivos do Sandpack:

```tsx
files={{
  "/App.js": `
    import { DDSButton, DDSLoadingIndicator } from "@dds/react";
    // Seu código aqui
  `,
  // ... outros arquivos
  ...ddsFiles // Inclui biblioteca oculta
}}
```

### Arquivos Ocultos

Todos os arquivos da biblioteca em `ddsFiles` têm `hidden: true`, portanto não aparecem nas tabs do Sandpack, mas estão disponíveis para importação.

## Características

- ✅ Biblioteca privada 100% local
- ✅ Arquivos ocultos no Sandpack
- ✅ Suporte completo aos componentes @dds/react
- ✅ Hot reload durante desenvolvimento
- ✅ Exemplo Load Indicator funcionando

## Tecnologias

- React 19
- Vite 7.2.5
- Sandpack (@codesandbox/sandpack-react)
- TypeScript
- @dds/react 2.19.0 (privada)
  import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
globalIgnores(['dist']),
{
files: ['**/*.{ts,tsx}'],
extends: [
// Other configs...
// Enable lint rules for React
reactX.configs['recommended-typescript'],
// Enable lint rules for React DOM
reactDom.configs.recommended,
],
languageOptions: {
parserOptions: {
project: ['./tsconfig.node.json', './tsconfig.app.json'],
tsconfigRootDir: import.meta.dirname,
},
// other options...
},
},
])

```

```
