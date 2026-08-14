# Parte 4 — Interoperabilidade e Conectividade

## 4.1 Objetivo

A MORVIA não deve funcionar como um sistema isolado. Uma plataforma de logística depende de
dados de localização, mapas, notificações e, futuramente, dispositivos embarcados.

---

## 4.2 Integração com GPS/IoT

Veículos podem enviar:

- latitude;
- longitude;
- velocidade;
- direção;
- bateria;
- status do veículo;
- identificação do dispositivo.

Uma arquitetura possível utiliza **MQTT** para telemetria e uma API para consulta e histórico.

```text
GPS / IoT
   |
 MQTT/HTTPS
   |
   v
Serviço de Rastreamento
   |
   +--> PostgreSQL
   |
   +--> WebSocket
          |
          v
     Dashboard MORVIA
```

---

## 4.3 APIs de mapas e rotas

O sistema poderá integrar uma API de mapas/rotas para:

- calcular distância;
- estimar tempo de chegada;
- exibir a rota;
- sugerir caminhos mais eficientes.

A camada de integração deve manter o fornecedor isolado do restante da aplicação para permitir troca
de serviço sem reescrever as regras de negócio.

---

## 4.4 Notificações

Eventos importantes podem gerar notificações:

- entrega atrasada;
- chegada próxima;
- veículo fora da rota;
- bateria baixa;
- manutenção necessária.

A aplicação poderá usar e-mail, SMS, push ou um serviço de mensageria.

---

## 4.5 Padrões de comunicação

| Necessidade | Tecnologia |
|---|---|
| API de negócio | REST/HTTPS |
| Telemetria | MQTT |
| Atualização em tempo real | WebSocket |
| Dados | JSON |
| Autenticação | OAuth 2.0 / JWT |
| Integração geográfica | API REST de mapas |

---

## 4.6 Exemplo de fluxo de integração

1. O GPS envia a posição do veículo.
2. O serviço de rastreamento valida o dispositivo.
3. A posição é persistida.
4. O backend calcula o status da entrega.
5. O dashboard recebe a atualização.
6. Se houver desvio ou atraso, o serviço de notificações gera um alerta.

Esse fluxo reduz a necessidade de atualização manual e permite que a operação seja acompanhada
quase em tempo real.
