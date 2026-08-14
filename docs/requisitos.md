# Parte 1 — Engenharia de Requisitos

## 1.1 Cenário escolhido

**Opção B — Plataforma de Logística Verde para rastreamento de entregas sustentáveis.**

A MORVIA atende uma empresa de logística que precisa acompanhar entregas, controlar veículos
sustentáveis e transformar dados operacionais em indicadores ambientais.

### Dor do cenário

Operações logísticas podem ter informações espalhadas entre planilhas, sistemas de rastreamento
e controles de frota. Isso dificulta saber:

- onde estão as entregas;
- quais veículos estão ativos;
- quem está conduzindo cada operação;
- quais entregas estão atrasadas;
- quanto CO₂ está sendo economizado;
- quais modalidades de transporte possuem menor impacto.

A MORVIA centraliza essas informações em uma única interface.

---

## 1.2 Requisitos Funcionais

### RF-01 — Login e controle de acesso
O sistema deve permitir que o usuário realize login antes de acessar as áreas internas.

**Critério de aceite:** um usuário não autenticado que tente abrir uma página interna deve ser
redirecionado para a tela de login.

### RF-02 — Rastreamento de entregas
O sistema deve apresentar as entregas cadastradas, seus status, origem, destino, responsável
e previsão de chegada.

**Critério de aceite:** o usuário consegue filtrar entregas por status e consultar seus dados.

### RF-03 — Gestão da frota
O sistema deve permitir visualizar veículos, tipo de transporte, responsável, localização,
situação e nível de bateria/combustível.

**Critério de aceite:** cada veículo apresenta seu estado operacional e responsável.

### RF-04 — Monitoramento ambiental
O sistema deve apresentar indicadores de CO₂ economizado, entregas sustentáveis, energia
renovável e equivalência de árvores.

**Critério de aceite:** os indicadores ambientais ficam disponíveis no painel de impacto.

### RF-05 — Dashboard operacional
O sistema deve consolidar indicadores de entregas, frota e sustentabilidade em uma visão geral.

**Critério de aceite:** o usuário consegue visualizar os principais KPIs sem precisar abrir
diversas telas.

### RF-06 — Alertas de operação
O sistema deve identificar situações como entrega atrasada, veículo em manutenção ou bateria baixa.

**Critério de aceite:** situações críticas são apresentadas visualmente com status e destaque.

### RF-07 — Consulta da documentação
O sistema deve disponibilizar os requisitos e informações técnicas do projeto.

**Critério de aceite:** o usuário consegue acessar a documentação pela navegação principal.

---

## 1.3 Requisitos Não Funcionais

| Código | Categoria | Requisito |
|---|---|---|
| RNF-01 | Desempenho | A API de produção deverá responder em até 200 ms em 95% das requisições comuns. |
| RNF-02 | Disponibilidade | O sistema deverá buscar disponibilidade mínima de 99,9% em produção. |
| RNF-03 | Segurança | Dados em trânsito deverão usar TLS 1.3 e dados sensíveis em repouso deverão ser criptografados. |
| RNF-04 | Controle de acesso | O sistema deverá utilizar autenticação e autorização baseada em perfil. |
| RNF-05 | Integridade | Alterações críticas deverão ser registradas em logs de auditoria. |
| RNF-06 | Escalabilidade | A API deverá suportar crescimento horizontal por meio de múltiplas instâncias. |
| RNF-07 | Portabilidade | A aplicação web deverá funcionar nos principais navegadores modernos e em telas responsivas. |
| RNF-08 | Manutenibilidade | O código deverá ser organizado por responsabilidade e possuir documentação técnica. |
| RNF-09 | Recuperação | O banco deverá possuir backup periódico e estratégia de recuperação. |
| RNF-10 | Observabilidade | A aplicação deverá registrar erros, eventos e métricas operacionais. |

---

## 1.4 Interpretação e documentação

Os requisitos foram definidos a partir do problema central de uma operação de logística sustentável:
**acompanhar a entrega e o impacto ambiental no mesmo fluxo de gestão**.

Os RFs representam as funções diretamente percebidas pelo usuário. Os RNFs representam condições
de qualidade que garantem que essas funções sejam confiáveis, seguras, rápidas e portáveis.

A documentação utiliza:

- identificação única dos requisitos;
- critérios de aceite;
- tabelas de RNFs;
- diagramas UML;
- arquitetura em camadas;
- wireframes;
- definição de tecnologias e integrações.

Essa estrutura facilita transformar a ideia em um sistema implementável e testável.
