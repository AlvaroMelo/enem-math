# ENEM Math Practice (MVP)

Goal: Plataforma para praticar matemática do ENEM com futura geração adaptativa de exercícios.

## Milestones (% progresso cumulativo)
0. Shell & Tópicos (5%)
1. Catálogo manual + tentativa (15%)
2. Geração template + revisão (35%)
3. Recomendação básica (50%)
4. LLM + verificação (70%)
5. Modelo adaptativo (85%)
6. Métricas & dashboards (93%)
7. Hardening + Beta (100%)

Status atual: Milestone 0 em andamento.

## Estrutura inicial
- `src/domain/topics.ts` Taxonomia inicial de tópicos ENEM.
- `src/pages/*` Páginas base: Home, Tópicos, Prática.
- `src/components/Layout.tsx` Layout com navegação.

## Próximos Passos Sprint 1
- Definir critérios de seleção de tópicos (multi-select + persistência local).
- Adicionar tipos para Exercício (stub) e Tentativa.
- Configurar ESLint + Prettier.
- Criar issues no GitHub Project.

## Definição de Done
- Código tipado (sem erros TS).
- Lint ok.
- UI mínima visível para itens user-facing.
- README ou docs atualizados.

## Licença
A definir.
