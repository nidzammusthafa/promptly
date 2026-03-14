---
name: nestjs-real-time
description: Expert implementation of WebSockets and SSE in NestJS for real-time features.
triggers:
  - websocket
  - socket.io
  - sse
  - real-time
  - nestjs gateway
  - chat
  - notification
---

# NestJS Real-time Development Skill

## Overview
This skill focuses on building scalable real-time applications using NestJS. It covers WebSockets (via Socket.io or ws) and Server-Sent Events (SSE), including strategies for scaling and security.

## Core Concepts

### 1. WebSockets with Gateways
Gateways are the NestJS equivalent of controllers for WebSocket events.
```tsx
import { SubscribeMessage, WebSocketGateway, WebSocketServer, MessageBody } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({
  cors: { origin: '*' },
})
export class EventsGateway {
  @WebSocketServer()
  server: Server;

  @SubscribeMessage('events')
  handleEvent(@MessageBody() data: string): string {
    return data;
  }
}
```

### 2. Server-Sent Events (SSE)
Use SSE for one-way streaming from server to client (e.g., notifications, stock tickers).
```tsx
@Sse('sse')
sse(): Observable<MessageEvent> {
  return interval(1000).pipe(map((_) => ({ data: { hello: 'world' } })));
}
```

## Scaling Strategies

### Redis Adapter
When running multiple instances of a NestJS app, use the Redis adapter to broadcast events across all instances.
- **Install:** `npm install @socket.io/redis-adapter redis`
- **Setup:** Configure the adapter in `main.ts` or a dedicated module.

## Best Practices

### 1. Security & Authentication
- **Guards:** Use `WsGuard` to protect WebSocket events.
- **Handshake Auth:** Validate JWT during the connection handshake.
  ```tsx
  handleConnection(client: Socket) {
    const authHeader = client.handshake.headers.authorization;
    // Validate JWT
  }
  ```

### 2. Exception Handling
Use `WsException` and `WsExceptionFilter` to handle errors gracefully in real-time communication.

### 3. Namespace & Rooms
Organize communication using Namespaces (e.g., `/chat`, `/admin`) and Rooms (e.g., `user_123`, `room_abc`) for targeted broadcasting.

## When to Use
- **WebSockets:** Full-duplex communication (Chat, Collaborative editing, Games).
- **SSE:** Uni-directional updates (Live feeds, Notifications, Progress bars).
