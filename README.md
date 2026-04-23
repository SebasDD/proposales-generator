# README - ProposalesAI

Herramienta SaaS para crear propuestas profesionales en 2 minutos.

## Setup Rápido

### 1. Requisitos
- Node.js 18+
- PostgreSQL (Neon.tech gratis recomendado)
- Stripe account (test mode)
- Mercado Pago account (sandbox)

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar .env.local
Editar `.env.local` con:
- DATABASE_URL (PostgreSQL)
- NEXTAUTH_SECRET (generar: `openssl rand -hex 32`)
- Stripe keys (pk_test_* y sk_test_*)
- Mercado Pago keys

### 4. Inicializar BD
```bash
npx prisma db push
```

### 5. Correr desarrollo
```bash
npm run dev
```

Abre http://localhost:3000

## Estructura

```
app/
├── api/              # Rutas API
├── auth/             # Pantallas login/signup
├── dashboard/        # Dashboard
└── editor/           # Editor propuestas

lib/
├── prisma.ts         # Cliente Prisma

prisma/
└── schema.prisma     # BD schema

components/           # React components (crear aquí)
```

## División de Tareas

**Persona A (Frontend):**
- Landing page (app/page.tsx)
- Auth pages (app/auth/*)
- Dashboard (app/dashboard/page.tsx)
- Editor (app/editor/[id]/page.tsx)
- Components (components/*)

**Persona B (Backend):**
- BD schema ✓ (ya está)
- Auth routes ✓ (ya está)
- API routes ✓ (ya está)
- Payment integration
- Webhooks

## Próximos pasos

1. Clonar repo en GitHub
2. Cada persona hace git clone
3. `npm install`
4. Persona B: configurar BD
5. Persona A: empezar landing page
6. Encontrarse en TASK_PLAN.md
