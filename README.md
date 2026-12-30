# Spendly

*Every penny tells a story.*

Spendly is a receipt-inspired personal expense and budget tracking application developed as a creative React showcase project for my professional portfolio.

## Design Concept

The application draws inspiration from physical thermal receipts, traditional receipt printers and handwritten financial notes. Rather than using a conventional finance dashboard, Spendly presents financial information through a distinctive editorial interface.

The visual identity incorporates paper textures, monospaced typography, perforated receipt edges, animated printing effects, budget stamps and barcode-inspired spending visualisations.

## Features

- Monthly income and expense tracking
- Transaction creation, editing and deletion
- Automatic financial calculations
- Editable monthly budgets
- Dynamic monthly spending receipts
- Within-budget and over-budget indicators
- Animated receipt printing
- Category-based spending visualisation
- Monthly transaction filtering
- Browser local storage persistence
- Responsive layouts
- Reduced-motion support

## Technologies

| Technology | Purpose |
|---|---|
| React | Component-based user interface |
| TypeScript | Static typing |
| Vite | Development and production builds |
| CSS | Custom styling and animations |
| Lucide React | Interface icons |
| Fontsource | Locally hosted typography |
| Local Storage | Client-side data persistence |
| ESLint | Code quality checks |

## Installation

Clone the repository:

```bash
git clone https://github.com/hailiexformosa/Spendly.git
cd Spendly
npm ci
npm run dev
```

## Available Scripts

| Command | Purpose |
|---|---|
| npm run dev | Start the development server |
| npm run lint | Check code quality |
| npm run build | Generate the production build |
| npm run preview | Preview the production build |

## Project Structure

```text
src/
├── assets/
├── components/
├── features/
│   ├── budget/
│   ├── receipts/
│   └── transactions/
├── hooks/
├── styles/
├── types/
├── utils/
├── App.tsx
├── App.css
└── main.tsx
```

## Data and Privacy

Spendly operates entirely within the browser. Transactions and budgets are stored locally without requiring a database, account registration or external financial services.

The initial records are fictional demonstration data. The application is an educational portfolio project and is not intended to replace professional accounting software or secure financial services.

## Author

**Hailie Jade Formosa**

Creative Computing Student

Developed as part of the Advanced Front-End Development professional portfolio project.

---

*Designed to make cents.*