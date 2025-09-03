# Database ERD

```mermaid
erDiagram
  USER ||--o{ LIST_ITEM : has
  USER ||--o{ REVIEW : writes
  USER ||--o{ STATUS : posts
  USER ||--o{ FOLLOW : follows
  USER ||--o{ ACHIEVEMENT : earns

  MEDIA ||--o{ LIST_ITEM : appears_in
  MEDIA ||--o{ REVIEW : reviewed_in
  MEDIA ||--o{ STATUS : referenced_by
  MEDIA ||--o{ RECOMMENDATION : relates_to

  USER {
    string id PK
    string username
    string displayName
    string avatarUrl
    string bio
    datetime createdAt
  }

  MEDIA {
    string id PK  \"vendor:id\"
    string vendor
    string type  \"movie|tv|game|anime|manga|book\"
    string title
    string description
    string poster
    string backdrop
    date releaseDate
    string[] genres
  }

  LIST_ITEM {
    string id PK
    string userId FK
    string mediaId FK
    string status  \"watching|completed|planning|dropped|reading|playing\"
    int progress
    datetime updatedAt
  }

  REVIEW {
    string id PK
    string userId FK
    string mediaId FK
    int rating  \"0-10\"
    string body
    datetime createdAt
  }

  STATUS {
    string id PK
    string userId FK
    string mediaId FK
    string note
    string state  \"watching|completed|reading|playing\"
    datetime createdAt
  }

  FOLLOW {
    string followerId FK
    string followingId FK
  }

  ACHIEVEMENT {
    string id PK
    string userId FK
    string code
    string label
    datetime unlockedAt
  }

  RECOMMENDATION {
    string id PK
    string mediaId FK
    string relatedMediaId FK
    float score
  }
```
