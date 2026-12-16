# Teste-LinkTree

Projeto de estudos de qualidade de software em React e TypeScript, com testes automatizados usando Vitest e Testing Library.

## O que é testado

- Soma de valores (`src/__tests__/soma.spec.ts`).
- Serviço de usuário GitHub (`src/__tests__/userGithub.spec.ts`).
- Componente Button (`src/components/Button/__tests__/Button.spec.tsx`).

## Tecnologias

React 19 · TypeScript · Vite 8 · Vitest · Testing Library · jsdom · Tailwind CSS.

## Executar

Requisitos: Node.js compatível com Vite 8 e npm.

```bash
git clone https://github.com/Lschanhi/Teste-LinkTree.git
cd Teste-LinkTree
npm ci
npm test -- --run
npm run dev
```

Comandos adicionais: `npm run build` e `npm run lint`.

Projeto voltado à prática de testes, organização de componentes e validação de comportamento.
