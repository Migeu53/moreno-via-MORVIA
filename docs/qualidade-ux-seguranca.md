# Parte 3 — Qualidade, UX e Segurança

## 3.1 Integridade dos dados

A versão de produção deverá garantir integridade por meio de:

- chaves primárias e estrangeiras;
- constraints de banco;
- validação de dados na API;
- transações para operações críticas;
- timestamps e identificadores únicos;
- logs de auditoria para alterações relevantes;
- backups automatizados;
- controle de concorrência quando necessário.

Exemplo: uma entrega não deve ser vinculada a um veículo inexistente.

---

## 3.2 Segurança da informação

### Autenticação

O acesso ao sistema deve exigir autenticação. Em produção, senhas devem ser armazenadas usando
algoritmos de hash adequados, como Argon2id ou bcrypt.

### Autorização

O sistema deverá adotar RBAC (Role-Based Access Control), por exemplo:

- **Administrador:** configurações, usuários e indicadores;
- **Operador:** entregas e rastreamento;
- **Gestor de frota:** veículos e manutenção;
- **Consulta:** somente leitura.

### Criptografia

- HTTPS/TLS para comunicação;
- criptografia de dados sensíveis em repouso;
- tokens com expiração;
- armazenamento seguro de segredos.

### Auditoria

Eventos críticos deverão registrar:

- usuário;
- ação;
- data/hora;
- recurso afetado;
- resultado.

---

## 3.3 Qualidade

A qualidade será acompanhada por:

- testes unitários;
- testes de integração;
- testes de interface;
- testes de responsividade;
- testes de segurança;
- monitoramento de erros;
- revisão de código.

---

## 3.4 UX — decisões de interface

A MORVIA evita o padrão visual pesado de dashboards tradicionais.

### Princípios utilizados

**Hierarquia visual:** os indicadores mais importantes aparecem primeiro.

**Baixa carga cognitiva:** cada tela possui uma função principal.

**Feedback visual:** status como entregue, pendente, em trânsito e atrasado possuem sinais visuais.

**Consistência:** navegação e componentes mantêm o mesmo padrão em todas as páginas.

**Responsividade:** o conteúdo se adapta a desktop, tablet e celular.

**Acessibilidade:** contraste adequado, textos legíveis, áreas de clique confortáveis e informação
não dependente somente de cor.

---

## 3.5 Wireframes

Os rascunhos de baixa fidelidade estão em:

- `docs/wireframes/login.svg`
- `docs/wireframes/dashboard.svg`
- `docs/wireframes/rastreamento.svg`

Eles representam a estrutura antes da implementação visual final.

### Fluxo principal

```text
Login
  |
  v
Visão Geral
  |
  +--> Rastreamento
  |
  +--> Frota
  |
  +--> Impacto Ambiental
  |
  +--> Documentação
```
