# Parte 4 — Arquitetura e Tecnologias

## 4.1 Arquitetura proposta

A MORVIA pode evoluir do protótipo atual para uma arquitetura web em camadas:

```text
[ Navegador / PWA ]
        |
        v
[ Frontend Web ]
        |
      HTTPS
        |
        v
[ API / Backend ]
   |      |      |
   |      |      +---- [ Serviço de Notificações ]
   |      |
   |      +----------- [ Serviço de Rastreamento ]
   |
   +------------------ [ PostgreSQL ]
        |
        +------------- [ Redis / Cache ]

[ IoT/GPS ] ----> [ API de Rastreamento ]
[ Mapas ] -------> [ API de Rotas ]
[ E-mail/SMS ] --> [ Serviço de Notificações ]
```

### Camadas

**Apresentação:** interface web responsiva.

**Aplicação:** regras de negócio, autenticação, permissões, cálculo de indicadores e gerenciamento
de entregas.

**Dados:** persistência de usuários, veículos, entregas, posições GPS e indicadores ambientais.

**Integrações:** APIs de mapas, dispositivos GPS/IoT e serviços de comunicação.

---

## 4.2 Stack tecnológica proposta

| Camada | Tecnologia | Justificativa |
|---|---|---|
| Interface | HTML5 + CSS3 + JavaScript | Simples, leve e adequada ao protótipo. |
| Frontend futuro | React + TypeScript | Componentização, tipagem e manutenção. |
| Backend | Node.js + NestJS | APIs escaláveis e organização modular. |
| Banco | PostgreSQL | Banco relacional confiável para dados transacionais. |
| Cache | Redis | Redução de latência para dados consultados frequentemente. |
| Mapas | OpenStreetMap + serviço de mapas compatível | Visualização de rotas e localização. |
| Tempo real | WebSocket/MQTT | Atualização de posições sem polling excessivo. |
| Autenticação | JWT/OAuth 2.0 | Controle de identidade e autorização. |
| Infraestrutura | Docker | Padronização de ambientes. |
| Versionamento | Git + GitHub | Controle de versões e colaboração. |
| Monitoramento | Prometheus + Grafana | Métricas e observabilidade. |

### Por que PostgreSQL?

Entregas, veículos, motoristas, usuários e eventos possuem relações claras. Um banco relacional
permite aplicar chaves, constraints, transações e integridade referencial.

### Por que Node.js/NestJS?

A solução possui muitas operações de I/O, como consulta de localização, notificações e APIs externas.
Node.js atende bem esse perfil e NestJS adiciona uma estrutura organizada para aplicações maiores.

---

## 4.3 Escalabilidade

A API poderá ser executada em múltiplas instâncias atrás de um balanceador de carga.
Serviços de rastreamento e notificações podem ser separados conforme o crescimento da plataforma.

---

## 4.4 Ambientes

- **Desenvolvimento:** ambiente local;
- **Homologação:** validação antes da publicação;
- **Produção:** serviços monitorados, HTTPS, backup e controle de acesso.

O protótipo acadêmico deste repositório roda localmente e no GitHub Pages, sem depender de backend.
