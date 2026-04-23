# 🚀 GUIA_INICIO - ProposalesAI

## ¿Qué tienen?

4 archivos clave descargados:

1. **package.json** - Dependencias del proyecto
2. **prisma/schema.prisma** - Estructura BD
3. **app/api/** - Rutas API (auth, proposals, payments)
4. **Documentación:**
   - README.md
   - TECH_SPEC.md
   - TASK_PLAN.md (este archivo)

---

## 📋 PASO 1: Setup Inicial (30 min)

### 1. Crear GitHub repo
```bash
# En GitHub.com:
1. New Repository
2. Nombre: proposales-generator
3. Private
4. Add .gitignore: Node
5. Create
```

### 2. Clonar y setup local
```bash
git clone https://github.com/tuuser/proposales-generator.git
cd proposales-generator
npm install
```

### 3. Persona B: Configurar BD

**Crear PostgreSQL gratis:**
1. Ir a https://neon.tech
2. Sign up
3. Crear proyecto "proposales"
4. Copiar DATABASE_URL

**Editar `.env.local`:**
```
DATABASE_URL="postgresql://user:pass@neon...proposales"
NEXTAUTH_SECRET="tu-secret-de-32-caracteres"
```

**Generar NEXTAUTH_SECRET:**
```bash
openssl rand -hex 32
```

**Inicializar BD:**
```bash
npx prisma db push
```

### 4. Ambos: Verificar que compila
```bash
npm run build
```

---

## 👥 PASO 2: Asignar Roles

**¿Quién es Persona A (Frontend)?**
- [ ] Nombre: ________
- Responsable: Landing, Auth, Dashboard, Editor

**¿Quién es Persona B (Backend)?**
- [ ] Nombre: ________
- Responsable: BD, APIs, Autenticación, Pagos

---

## 📅 PASO 3: Seguir TASK_PLAN.md

**Hoy (DÍA 1):**
1. Setup (este paso)
2. Leer TASK_PLAN.md Día 1
3. Persona B: verificar BD funciona
4. Persona A: revisar pantallas en TECH_SPEC.md

**Mañana:**
- Persona A: empezar landing page
- Persona B: empezar auth routes

**Ver TASK_PLAN.md para detalles por día**

---

## 🔑 Credenciales Necesarias

**Persona B debe obtener ANTES de empezar:**

### 1. PostgreSQL
- URL: neon.tech
- Gratuito
- Obtener: DATABASE_URL

### 2. Stripe (Test mode)
- URL: stripe.com
- Crear cuenta gratis
- Ir a: Developers → API Keys
- Copiar: pk_test_* y sk_test_*

### 3. Mercado Pago (Sandbox)
- URL: developers.mercadopago.com
- Crear app
- Copiar: access_token

### 4. Vercel (Deploy)
- URL: vercel.com
- Login con GitHub
- Ready (no setup necesario ahora)

**Guardar todas en `.env.local` (NO commitear a GitHub)**

---

## 📊 Timeline

- **Semana 1**: Fundamentos (BD, auth, landing, dashboard)
- **Semana 2**: Editor, pagos, deploy
- **Viernes Semana 2**: MVP en vivo en Vercel

---

## 🛠️ Herramientas Recomendadas

- **Editor**: VS Code
- **API test**: Insomnia o Postman
- **Git visual**: GitHub Desktop o GitKraken
- **Database**: Prisma Studio (`npx prisma studio`)

---

## ✅ Checklist Pre-Coding

- [ ] Repo GitHub creado
- [ ] git clone funciona
- [ ] npm install sin errores
- [ ] .env.local configurado
- [ ] npx prisma db push exitoso
- [ ] npm run build compila
- [ ] Roles asignados (A y B)
- [ ] Calendarios: 10-20 h/semana disponibles

---

## 🆘 Problemas Comunes

**Error: "npm install falla"**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Error: "DATABASE_URL not found"**
```bash
# Verificar .env.local existe y tiene DATABASE_URL
cat .env.local
```

**Error: "Prisma db push falla"**
```bash
# Verificar DB_URL es correcta
# Si todo falla, resetear:
npx prisma migrate reset
```

---

## 📞 Support

**Si se quedan bloqueados:**
- Revisar TECH_SPEC.md (arquitectura)
- Revisar README.md (setup)
- Revisar TASK_PLAN.md (qué hacer hoy)
- Google + Stack Overflow

---

## 🎯 Meta de Hoy (DÍA 1)

Antes de dormir:
- ✓ Repo GitHub sincronizado
- ✓ BD PostgreSQL lista
- ✓ npm install funcionando
- ✓ .env.local configurado
- ✓ npm run build sin errores
- ✓ Roles asignados

---

## 🚀 Ready?

1. Lean GUIA_INICIO.md (5 min)
2. Hagan setup inicial (25 min)
3. Verifiquen checklist (5 min)
4. Mañana: empezar con TASK_PLAN.md DÍA 2

**Good luck! 💪**

Sebas + Socio  
Abril 22, 2026
