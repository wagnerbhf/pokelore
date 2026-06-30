<div align="center">

# ⚡ POKELORE

**A modern Pokédex built with Angular 20 + PokeAPI**

![Angular](https://img.shields.io/badge/Angular-20-red?style=flat-square&logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![PokeAPI](https://img.shields.io/badge/PokeAPI-v2-orange?style=flat-square)

</div>

---

## 🎮 About

Pokelore is a Pokédex web app that consumes the [PokeAPI](https://pokeapi.co/) to bring you detailed information about Pokémon, moves, items and games — all in a clean dark UI.

---

## 📖 Features

| Page | Description |
|------|-------------|
| 🔍 **Search** | Search any Pokémon by name or national number. Shows type, stats and evolution chain. |
| 📖 **Pokédex** | Browse Pokémon by generation (Gen I to Gen IX). Filter by name or number and open a full detail modal. |
| ⚔️ **Moves** | Full move list with type and damage class filters. Click any move for details. |
| 🎒 **Items** | Browse items by category (Poké Balls, Medicine, Berries, TMs, Battle). Click for full description. |
| 🎮 **Games** | All main series Pokémon games organized by generation with region and Pokémon count. |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- Angular CLI 20

```bash
npm install -g @angular/cli
```

### Install dependencies

```bash
npm install
```

### Run locally

```bash
ng serve
```

Open [http://localhost:4200](http://localhost:4200) in your browser.

### Build for production

```bash
ng build
```

Output will be in `dist/pokelore/browser/`.

---

## 🌐 Deploy on Vercel

1. Push your project to GitHub
2. Import the repository on [vercel.com](https://vercel.com)
3. Set the following build settings:

| Setting | Value |
|---------|-------|
| Framework | Angular |
| Build Command | `ng build` |
| Output Directory | `dist/pokelore/browser` |

4. Click **Deploy** — done ✅

---

## 🗂️ Project Structure

```
src/app/
├── core/
│   └── services/
│       ├── pokemon.service.ts     # PokeAPI calls for Pokémon data
│       └── evolution.service.ts   # Evolution chain resolver
├── shared/
│   ├── evolution-chain.ts         # Reusable evolution chain component
│   └── type-colors.ts             # Pokémon type color map
├── navbar/                        # Responsive navbar with mobile menu
├── home/                          # Landing page
├── search/                        # Search page
├── pokedex/                       # Pokédex by generation
├── moves/                         # Move list with filters
├── items/                         # Item browser
├── games/                         # Game catalog
└── pokemon-detail/                # Full Pokémon detail page
```

---

## 🎨 Tech Stack

- **[Angular 20](https://angular.dev)** — standalone components, signals-ready
- **[PokeAPI v2](https://pokeapi.co)** — free, open Pokémon REST API
- **CSS inline** — no Tailwind dependency at runtime, full dark theme
- **[Vercel](https://vercel.com)** — recommended deployment platform

---

## 🔗 API Reference

All data is fetched from **[https://pokeapi.co/api/v2](https://pokeapi.co/api/v2)**. No API key required.

| Endpoint | Used for |
|----------|----------|
| `/pokemon/{name}` | Pokémon stats, types, sprites |
| `/pokemon-species/{name}` | Flavor text, evolution chain URL |
| `/evolution-chain/{id}` | Full evolution tree |
| `/move?limit=2000` | Full move list |
| `/type/{name}` | Moves filtered by type |
| `/item?limit=2000` | Full item list |
| `/item-pocket/{name}` | Items filtered by category |
| `/version-group?limit=100` | Game list by generation |

---

## 📄 License

MIT — feel free to fork, modify and use this project.

---

<div align="center">
Made with ❤️ and too many Potions
</div>