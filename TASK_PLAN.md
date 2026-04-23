# TASK_PLAN - 2 Semanas de Desarrollo

## Horas Totales: 15-18 horas
- Persona A (Frontend): ~9h
- Persona B (Backend): ~9h

---

## SEMANA 1: Fundamentos

### DÍA 1: Setup (2 horas - JUNTOS)

**Tareas:**
- [ ] Crear GitHub repo privado
- [ ] Ambos: git clone
- [ ] npm install
- [ ] Persona B: crear PostgreSQL en Neon
- [ ] Persona B: configurar .env.local
- [ ] Persona B: npx prisma db push (crear tablas)

**Deliverable:** BD lista, repo sincronizado

---

### DÍA 2-3: Landing + Auth Pages (2.5 horas - PERSONA A)

**app/page.tsx (landing):**
- Hero: "Crea propuestas en 2 minutos"
- CTA button → /auth/signup
- 3 features
- Pricing (FREE vs PRO)
- Footer

**app/auth/login/page.tsx:**
- Email input
- Password input
- Sign in button
- Link a signup

**app/auth/signup/page.tsx:**
- Email input
- Password input
- Name input
- Company input (optional)
- Sign up button

**Deliverable:** Landing + auth pages funcionales

---

### DÍA 2-3: Auth Routes (2 horas - PERSONA B)

**Ya está hecho:**
- POST /api/auth/register ✓
- POST /api/auth/[...nextauth] ✓
- Prisma schema ✓

**Testear:**
- [ ] Crear usuario con POST /api/auth/register
- [ ] Signup form llama al endpoint
- [ ] Login funciona

**Deliverable:** Signup/login flujo completo

---

### DÍA 4: Dashboard (2 horas - PERSONA A)

**app/dashboard/page.tsx:**
- Header: usuario + plan
- Button "+ Nueva propuesta"
- Tabla propuestas (vacía por ahora)
- Columns: Título, Cliente, Fecha, Total
- Actions: Editar, Descargar, Duplicar, Eliminar

**Llamar API:**
```typescript
const res = await fetch('/api/proposals')
const proposals = await res.json()
```

**Deliverable:** Dashboard visible (sin datos aún)

---

### DÍA 4-5: API Proposals CRUD (2 horas - PERSONA B)

**Endpoints ya listos:**
- GET /api/proposals ✓
- POST /api/proposals ✓

**Testear con Postman:**
```
POST /api/proposals
{
  "title": "Test",
  "clientName": "Acme",
  "items": [{"concept": "Diseño", "quantity": 1, "unitPrice": 500}]
}
```

**Falta crear:**
- GET /api/proposals/[id]
- PUT /api/proposals/[id]
- DELETE /api/proposals/[id]

**Deliverable:** CRUD completo funcionando

---

### DÍA 5-6: Editor Basic (2 horas - PERSONA A)

**app/editor/[id]/page.tsx:**

Layout split 50-50:
- **Left:** Formulario
- **Right:** Preview

**Formulario:**
- Datos cliente (nombre, email, empresa, teléfono)
- Items table (agregar/eliminar filas)
- Template selector
- Color picker
- Botones: Guardar, Descargar, Cancelar

**Preview:**
- HTML limpio de propuesta
- Actualiza en tiempo real

**Deliverable:** Editor form básico + preview estática

---

### DÍA 6-7: PDF Generation (1.5 horas - PERSONA A)

**Instalar:**
```bash
npm install jspdf html2canvas
```

**Implementar:**
```typescript
const downloadPDF = async () => {
  const element = document.getElementById('preview')
  const canvas = await html2canvas(element)
  const pdf = new jsPDF()
  pdf.addImage(canvas, 'PNG', 0, 0, 210, 297)
  pdf.save(`Propuesta_${date}.pdf`)
}
```

**Botón en editor:** Descargar PDF

**Deliverable:** Descarga PDF funciona

---

## SEMANA 2: Pagos & Polish

### DÍA 8: Editor ↔ BD Integración (1.5 horas - AMBOS)

**PERSONA A:**
- Form enviando a API con fetch

**PERSONA B:**
- Asegurar PUT /api/proposals funciona

**Test:**
- [ ] Crear propuesta desde editor
- [ ] Modifica propuesta
- [ ] Dashboard muestra cambios

**Deliverable:** Full stack funcionando

---

### DÍA 9: Stripe Setup (1.5 horas - PERSONA B)

**Tareas:**
- [ ] Crear Stripe account
- [ ] Obtener test keys (pk_test_*, sk_test_*)
- [ ] Guardar en .env.local
- [ ] npm install stripe
- [ ] Testear POST /api/payments/checkout

**Deliverable:** Stripe endpoint funciona

---

### DÍA 9-10: Mercado Pago Setup (1 hora - PERSONA B)

**Tareas:**
- [ ] Crear MP developer account
- [ ] Obtener access token
- [ ] Guardar en .env.local
- [ ] npm install mercadopago
- [ ] Agregar a /api/payments/checkout

**Deliverable:** MP endpoint funciona

---

### DÍA 10: Upgrade Modal (1.5 horas - PERSONA A)

**components/UpgradeModal.tsx:**
- Mensaje: "Límite FREE alcanzado"
- Precio: $99 MXN/mes
- 2 botones: Stripe, Mercado Pago

**Lógica en dashboard:**
- Si plan = FREE y propuestas >= 3
- Mostrar modal en lugar de permitir crear más

**Deliverable:** Modal funciona

---

### DÍA 10-11: Payment Webhooks (1.5 horas - PERSONA B)

**Crear webhooks:**
- POST /api/webhooks/stripe
- POST /api/webhooks/mercadopago

**Lógica:**
- Recibir notificación de pago
- Si exitoso: User.plan = PRO
- Guardar transacción en PaymentHistory

**Deliverable:** Usuarios se actualizan a PRO después de pagar

---

### DÍA 11-12: Testing & Fixes (1.5 horas - AMBOS)

**Checklist QA:**
- [ ] Signup + login ✓
- [ ] Dashboard carga ✓
- [ ] Crear propuesta FREE funciona ✓
- [ ] Límite 3 propuestas FREE ✓
- [ ] Modal upgrade aparece ✓
- [ ] Stripe pago test funciona ✓
- [ ] Mercado Pago pago test funciona ✓
- [ ] Plan actualizado a PRO después de pagar ✓
- [ ] Editor guarda cambios ✓
- [ ] PDF download funciona ✓

**Bugs encontrados:**
- Reportar y arreglar antes de deploy

**Deliverable:** MVP sin bugs conocidos

---

### DÍA 12-13: Deploy (1 hora - AMBOS)

**Preparar:**
- [ ] npm run build (sin errores)
- [ ] Push a GitHub rama main
- [ ] Crear Vercel account

**Vercel setup:**
- [ ] Conectar GitHub repo
- [ ] Agregar env vars:
  ```
  DATABASE_URL
  NEXTAUTH_SECRET
  STRIPE_SECRET_KEY
  MP_ACCESS_TOKEN
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  NEXT_PUBLIC_MP_PUBLIC_KEY
  ```
- [ ] Deploy automático

**Test en producción:**
- [ ] Signup nuevo usuario
- [ ] Crear propuesta
- [ ] Probar upgrade (modo test Stripe/MP)

**Deliverable:** MVP en línea en Vercel

---

## Horas por Día

| Día | Tareas | Horas | Quién |
|----|--------|-------|------|
| 1 | Setup | 2 | A+B |
| 2-3 | Landing + Auth | 2.5 | A |
| 2-3 | Auth routes | 2 | B |
| 4 | Dashboard | 2 | A |
| 4-5 | API CRUD | 2 | B |
| 5-6 | Editor form | 2 | A |
| 6-7 | PDF gen | 1.5 | A |
| 8 | Integración | 1.5 | A+B |
| 9 | Stripe | 1.5 | B |
| 9-10 | Mercado Pago | 1 | B |
| 10 | Modal | 1.5 | A |
| 10-11 | Webhooks | 1.5 | B |
| 11-12 | Testing | 1.5 | A+B |
| 12-13 | Deploy | 1 | A+B |
| **TOTAL** | | **~18h** | |

---

## Daily Standup (5 min)

Cada día reportar:
```
Ayer completé: [lista]
Hoy haré: [lista]
Bloqueado por: [si aplica]
```

---

## ✅ MVP Listo Cuando

1. Usuario puede signup/login
2. Crear 3 propuestas/mes (FREE)
3. Editar propuesta en tiempo real
4. Descargar PDF
5. Upgrade a PRO funciona
6. Pagos Stripe + MP funcionan
7. Deployado en Vercel sin errores
