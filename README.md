# MORVIA — Smart Logistics

**Plataforma de Logística Verde para rastreamento de entregas sustentáveis.**

> Projeto acadêmico — Engenharia de Requisitos, UML, UX, Segurança, Arquitetura e Interoperabilidade.

## Sobre o projeto

A MORVIA foi idealizada para ajudar empresas de logística a acompanhar entregas em tempo real,
gerenciar uma frota sustentável e medir o impacto ambiental das operações.

O sistema possui um painel web com:

- Visão geral operacional;
- Rastreamento de entregas;
- Gestão da frota;
- Indicadores de impacto ambiental;
- Documentação dos requisitos;
- Login obrigatório para acesso às áreas internas.

## Estrutura do repositório

```text
MORVIA/
├── index.html
├── dashboard.html
├── rastreamento.html
├── frota.html
├── impacto.html
├── documentacao.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── assets/
│   └── logo.svg
├── docs/
│   ├── requisitos.md
│   ├── arquitetura-e-tecnologias.md
│   ├── qualidade-ux-seguranca.md
│   ├── interoperabilidade.md
│   ├── diagramas/
│   │   ├── casos-de-uso.mmd
│   │   ├── diagrama-de-classes.mmd
│   │   └── arquitetura.mmd
│   └── wireframes/
│       ├── login.svg
│       ├── dashboard.svg
│       └── rastreamento.svg
└── README.md
```

## Entregáveis acadêmicos

| Parte | Entregável | Local |
|---|---|---|
| 1 | Requisitos Funcionais e Não Funcionais | `docs/requisitos.md` |
| 2 | UML — Casos de Uso e Classes | `docs/diagramas/` |
| 3 | Qualidade, Segurança e UX | `docs/qualidade-ux-seguranca.md` |
| 3 | Wireframes de baixa fidelidade | `docs/wireframes/` |
| 4 | Arquitetura e tecnologias | `docs/arquitetura-e-tecnologias.md` |
| 4 | Interoperabilidade e APIs | `docs/interoperabilidade.md` |

## Tecnologias do protótipo

- HTML5
- CSS3
- JavaScript
- SVG
- Git/GitHub

## Arquitetura proposta

Para o protótipo, a interface é estática e executada no navegador. Para uma versão de produção,
a proposta é evoluir para uma arquitetura web em camadas:

**Frontend → API/Backend → Banco de Dados → Serviços externos/IoT**

A arquitetura detalhada está em `docs/arquitetura-e-tecnologias.md`.

## Login obrigatório

As páginas internas são protegidas por uma autenticação de demonstração usando `localStorage`.

- Sem login → redirecionamento para `index.html`;
- Login válido → acesso ao sistema;
- Logout → encerra a sessão local.

**Observação:** isso é adequado para protótipo acadêmico. Em produção, a autenticação deve ser feita
no backend com sessão/token seguro, hash de senha e controle de permissões.

## Como executar

1. Baixe ou clone o repositório.
2. Abra a pasta no VS Code.
3. Execute `index.html` com Live Server ou abra diretamente no navegador.
4. Entre pela tela de login.
5. Navegue pelas áreas do sistema.

## GitHub

Depois de criar o repositório:

```bash
git init
git add .
git commit -m "feat: projeto MORVIA - logística verde"
git branch -M main
git remote add origin SEU_LINK_DO_GITHUB
git push -u origin main
```

## Equipe

**Projeto desenvolvido por Miguel Moreno.**
