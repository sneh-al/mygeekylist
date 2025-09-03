# System Architecture

## High-Level Architecture
```mermaid
graph TD
  A[Frontend - Next.js] --> B[Backend - Firebase]
  B --> C[Database - Firestore]
  B --> D[External APIs - TMDb, IGDB, RAWG]
  A --> E[Push Notifications - FCM]
```

## Sequence Diagrams

### Login (OAuth)  
```mermaid
sequenceDiagram
  participant U as User
  participant FE as Next.js (Client)
  participant AW as Appwrite Auth
  U->>FE: Click "Login with Google"
  FE->>AW: OAuth request
  AW-->>FE: OAuth redirect + tokens
  FE->>AW: Create/Get User session
  AW-->>FE: Session established
  FE-->>U: Redirect to /explore
```

### Add Status  
```mermaid
sequenceDiagram
  participant U as User
  participant FE as Next.js
  participant BE as Appwrite Functions
  participant DB as Appwrite DB
  participant MCP as MCP Server
  U->>FE: Open media drawer
  FE->>MCP: get_media(id)
  MCP-->>FE: MediaItem
  U->>FE: Add Status (status=Watching)
  FE->>BE: POST /lists (payload)
  BE->>DB: Upsert list item
  DB-->>BE: OK
  BE-->>FE: 201 Created
  FE-->>U: Toast: Added to list
```

### Build Status Feed  
```mermaid
sequenceDiagram
  participant FE as Next.js
  participant DB as Appwrite DB
  participant FUN as Appwrite Function (Fanout)
  FE->>DB: GET /feed?following=userIds&cursor=...
  DB-->>FE: Paginated statuses
  FE->>FUN: POST /engagement (like/comment)
  FUN->>DB: Persist engagement
  DB-->>FUN: OK
```
