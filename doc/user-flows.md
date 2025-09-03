# User Flows


## 1) Onboarding & Registration
```mermaid
flowchart TD
  A[Landing /Home] --> B{Registered?}
  B -- No --> C[/Register/]
  C --> D[OAuth/Email Sign-up]
  D --> E[Profile Setup Modal: username, avatar, interests]
  E --> F[/Explore/ personalized]
  B -- Yes --> F
```

## 2) Search & Add Status
```mermaid
flowchart TD
  S[/Search/] --> Q[Type query]
  Q --> T{Results Tabs}
  T -->|Movies/TV/Games/Anime/Manga/Books| R[Result Cards Grid]
  R --> C{Click Card}
  C --> D[Open Drawer/Detail]
  D --> A1[Add Status]
  A1 --> A2[Choose Status: Watching/Completed/Planning/Dropped]
  A2 --> A3[Persist via Appwrite]
  A3 --> P[/profile/:username/lists]
```

## 3) Status Update & Feed
```mermaid
flowchart TD
  MD[Media Detail] --> US[Update Status Dialog]
  US --> POST[Create Status + optional note]
  POST --> DB[(DB)] --> FEED[/status-feed/]
  FEED --> INT[Like/Comment]
```

## 4) Reviews
```mermaid
flowchart TD
  DTL[Media Detail] --> W[Write Review Dialog]
  W --> SUB[Submit Review]
  SUB --> DB[(DB)]
  DB --> RV[/profile/:username/reviews]
  RV --> PUB[Visible in media page + feed]
```

## 5) Leaderboard & Achievements
```mermaid
flowchart TD
  ACT[User Activity] --> XP[Compute XP/Badges fn]
  XP --> ACH[/profile/:username/achievements]
  XP --> LDB[/leaderboard/]
```


---

## Use Case Diagram
```mermaid
flowchart LR
  subgraph Actors
    Guest((Guest))
    User((Registered User))
    Admin((Admin))
  end

  subgraph UseCases
    U1[(Browse & Search)]
    U2[(Manage Lists/Status)]
    U3[(Write Review)]
    U4[(Follow & Engage)]
    U5[(View Recommendations)]
    U6[(View Leaderboard & Achievements)]
    A1[(Moderate Content)]
    A2[(Manage Users)]
  end

  Guest --> U1
  Guest --> U5
  User --> U1
  User --> U2
  User --> U3
  User --> U4
  User --> U5
  User --> U6
  Admin --> A1
  Admin --> A2
```