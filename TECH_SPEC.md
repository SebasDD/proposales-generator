# TECH_SPEC - ProposalesAI

## 1. Visión General
SaaS que permite crear propuestas/cotizaciones profesionales en minutos.

**Pricing:**
- FREE: 3 propuestas/mes, 1 template, marca de agua
- PRO: $99 MXN/mes → Ilimitadas, 5 templates, sin marca de agua

## 2. Stack
- Frontend: Next.js 14 + React 18 + TailwindCSS
- Backend: Next.js API routes
- BD: PostgreSQL (Prisma ORM)
- Auth: NextAuth.js
- Pagos: Stripe + Mercado Pago

## 3. Modelo de Datos

### User
```
id, email, password (hash), name, company, logo
plan (FREE/PRO), stripeId, mpCustomerId
```

### Proposal
```
id, userId, title, clientName, clientEmail, clientCompany
items (relación), notes, terms
template, color, status (DRAFT/SENT/VIEWED/ACCEPTED/REJECTED)
total, createdAt, updatedAt
```

### ProposalItem
```
id, proposalId, concept, quantity, unitPrice, subtotal
```

### PaymentHistory
```
id, userId, amount, currency, provider (stripe/mercadopago)
transactionId, status (PENDING/COMPLETED/FAILED/REFUNDED)
```

## 4. APIs Principales

### Auth
- `POST /api/auth/register` → Crear usuario
- `POST /api/auth/login` → Iniciar sesión (NextAuth)
- `POST /api/auth/logout` → Cerrar sesión

### Proposals
- `GET /api/proposals` → Listar propuestas del usuario
- `POST /api/proposals` → Crear nueva
- `GET /api/proposals/[id]` → Obtener detalles
- `PUT /api/proposals/[id]` → Actualizar
- `DELETE /api/proposals/[id]` → Eliminar

### Payments
- `POST /api/payments/checkout` → Crear sesión pago
- Webhooks: Stripe + Mercado Pago

## 5. Flujos Principales

### Signup
1. Usuario entra a landing
2. Click "Crear propuesta gratis"
3. POST /api/auth/register
4. Redirige a dashboard
5. Plan: FREE

### Crear Propuesta
1. Dashboard → "+ Nueva"
2. Editor: form + preview PDF en vivo
3. Guardar: PUT /api/proposals/[id]
4. Descargar: genera PDF con jsPDF

### Upgrade a PRO
1. Usuario FREE alcanza límite (3 propuestas)
2. Modal: "Upgrade $99 MXN/mes"
3. Opción Stripe o Mercado Pago
4. Pago exitoso → Plan = PRO

## 6. Pantallas

1. **Landing** (/) - Hero + CTA + pricing
2. **Login** (/auth/login) - Form login
3. **Signup** (/auth/signup) - Form registro
4. **Dashboard** (/dashboard) - Lista propuestas + botón crear
5. **Editor** (/editor/[id]) - Split: form + preview PDF
6. **Settings** (/settings) - Datos empresa + plan

## 7. Templates (5 base)
1. Professional (azul, clean)
2. Modern (gradientes)
3. Minimal (blanco/negro)
4. Colorful (startups)
5. Corporate (empresas)

## 8. Monetización

**Evento de conversión:**
- Usuario FREE crea propuesta #4
- Modal aparece con precio $99 MXN
- Opción 1: Pagar con Stripe
- Opción 2: Pagar con Mercado Pago

**Post-pago:**
- Webhook confirma pago
- User.plan = PRO
- Acceso ilimitado a features

## 9. Security
- Contraseñas: bcryptjs
- Auth: NextAuth.js con JWT
- BD: Prisma (SQL injection prevention)
- Webhooks: Firma verificada (Stripe/MP)
- CORS: Configurado
- Rate limiting: Implementar después

## 10. Deploy
- Frontend: Vercel
- Backend: Vercel (mismo proyecto)
- BD: Neon PostgreSQL
- Env vars: Guardadas en Vercel dashboard

## 11. Roadmap Futuro
- Envío automático por email
- Firma digital
- Analytics de visualizaciones
- Integración Google Drive
- API pública para terceros
