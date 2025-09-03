
# 📘 MyGeekyList — Software Development Documentation (SDD)
**Version:** 1.0  
**Date:** 2025-09-01  
**Prepared by:** MyGeekyList Team  

> This document is designed for GitHub/wiki consumption. All diagrams are expressed in **Mermaid** and render natively on GitHub.


# Project Overview


## 1. Introduction
**MyGeekyList** is a cross‑fandom tracker + community: users can **discover, track, rate, and discuss** Movies, TV, Games, Anime/Manga, and Books.  
Frontend: **Next.js + TypeScript + Tailwind + shadcn/ui**.  
Backend: **Firebase (Auth/DB/Functions/Storage)**.  
Data: External APIs via an **MCP server** (TMDb, IGDB/RAWG, AniList, Google Books).

### 1.1 Purpose

MyGeekyList is a media-tracking and social platform inspired by
MyAnimeList but extended to movies, TV shows, anime, manga, games, and
books. Users can:\
- Track progress and maintain lists.\
- Create Playlists.\
- Post reviews and status updates.\
- Write Blog posts.\
- Can start or join discussions.\
- Can compare profiles with friends.\
- Can chat with friends.\
- Can challang to Complate playlists.
- Earn achievements and climb leaderboards.\

### 1.2 Scope

The system will be a **web app (Next.js + shadcn/ui)** with an
API-driven backend (Firebase). Features include:\
- User authentication.\
- Media search + detail pages (using external APIs).\
- Lists management.\
- Playlists management.\
- Reviews and social feeds.\
- Gamified achievements and leaderboards.\
- Notifications.\
- Friends.\
- Chat With Friends.\
- Settings.
------------------------------------------------------------------------

## 2. System Overview

### 2.1 Users

-   **Guest** → can explore, read reviews, browse lists.\
-   **Registered User** → can create lists,Playlists, update statuses, post
    reviews,give ratings,add friends.\

### 2.2 Tech Stack

-   **Frontend:** Next.js 14, TypeScript, TailwindCSS, shadcn/ui.\
-   **Backend:** Firebase (Auth, DB, Functions, Storage) /
-   **Notifications:** Firebase Cloud Messaging.\
-   **Media Data APIs:**
    -   TMDB (Movies/TV)\
    -   IGDB (Games)\
    -   AniList (Anime/Manga)\
    -   Google Books API (Books)

------------------------------------------------------------------------

## 3. Functional Requirements

### 3.1 Core Features
-   **Authentication:** Login/Register via Gmail\
-   **User Profile:** Public profile with lists, reviews,playlist, achievements.\
-   **Reviews:** User can read  reviews and see ratings.\
-   **Leaderboard:** Ranked by achievements and activity.\
-   **Search & Explore:** Unified search across all media types.\
##  for authenticated users
-   **Friends:** Add friends, follow friends, see friend's activity.\
-   **Lists:** User's list by status of wheter Currently Watching, Completed, On Hold, Dropped, Plan to Watch for movies, TV, games, books.\      
-   **Playlists:** User can create playlists for movies, TV, games, books.\
-   **Reviews:**  User can post Rich-text reviews + ratings.\

### 3.2 Non-Functional Requirements

-   **Scalability:** API-first backend, modular architecture.\
-   **Performance:** Optimized media queries with caching.\
-   **Accessibility:** WCAG 2.1 compliance (shadcn/ui defaults help).\
-   **Security:** JWT-based auth, encrypted storage.

------------------------------------------------------------------------

## 4. Sitemap & UI Structure

/Home  
 ├─ explore
 ├─ search
 ├─ about
 ├─ contact
 ├─ blog
 ├─ legal
 │   ├─ terms
 │   └─ privacy
 ├─ login
 ├─ register
 ├─ profile/:username
 │   ├─ lists
 │   |    |-Currently Watching
 │   |    |-Completed
 │   |    |-On Hold
 │   |    |-Dropped
 │   |    |-Plan to Watch
 │   ├─ friends
 │   ├─ playlists
 │   ├─ reviews
 │   └─ achievements
 ├─ settings
 ├─ lists
 │   ├─ movies
 │   ├─ tv
 │   ├─ games
 │   └─ books
 ├─ leaderboard
 ├─ movie/:id
 ├─ tv/:id
 ├─ game/:id
 ├─ book/:id

------------------------------------------------------------------------

## 5. UI/UX Guidelines (shadcn/ui)

-   **Navigation:** `NavigationMenu` for global, `Tabs` for lists.\
-   **Cards:** Media items, reviews, achievements.\
-   **Dialog/Drawer:** For status updates & detail views.\
-   **Forms:** `Form` + `Input` + `Button` (consistent spacing).\
-   **Theme:** Light/Dark mode support via Tailwind variables.\
-   **Accessibility:** Keyboard navigation + ARIA roles enabled by
    default.

------------------------------------------------------------------------

## 6. Architecture

### 6.1 High-Level

-   **Frontend (Next.js)** → SSR for SEO, SPA transitions for UX.\
-   **Backend (Firebase)** → Auth, DB, Functions (serverless).\
-   **External APIs** → Fetched server-side, cached, normalized.

### 6.2 Data Flow

1.  User searches → query hits MCP → MCP fetches from API (TMDB,
    AniList, etc.).\
2.  Normalized data → cached in backend.\
3.  UI renders using shadcn/ui components.\
4.  User actions (add status, post review) → backend DB → triggers feed
    updates + notifications.
--------------------------------------------------------------------


## Non-Functional Requirements
- **Performance**: LCP < 2.5s on 4G; use edge SSR for detail pages
- **Reliability**: 99.9% uptime target; retries/backoff on vendor API errors
- **Accessibility**: WCAG 2.1 AA; keyboard navigability; focus rings
- **Internationalization**: i18n-ready; support for multi-language metadata when available
- **Privacy**: GDPR-friendly; data export/delete endpoints
--------------------------------------------------------------------

## Glossary
- **MCP**: Model Context Protocol; standard tool/resource interface for LLMs
- **MediaItem**: normalized content object returned by MCP
- **List Item**: a user’s saved media with status/progress
- **Status**: lightweight activity post referencing a media item
- **Review**: rated, longer-form content tied to media

