src/
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   ├── UserNavbar.tsx
│   │   └── PublicNavbar.tsx
│   ├── property/         # Reusable across both dashboards
│   ├── ui/               # Base atoms (Buttons, Inputs)
│   └── verification/     # QR & Ledger verification tools
├── types/                # NEW: Interfaces and Enums
│   ├── property.ts
│   └── transaction.ts
├── services/             # NEW: Blockchain/API logic
│   ├── contractService.ts
│   └── ipfsService.ts
├── layouts/              # THE SHELLS
│   ├── AuthLayout.tsx
│   ├── MainLayout.tsx
│   └── PublicLayout.tsx
└── pages/                # THE VIEWS
    ├── auth/
    ├── portal/
    └── public/
