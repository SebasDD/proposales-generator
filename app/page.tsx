export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto px-4 py-20">
        <h1 className="text-5xl font-bold text-white mb-6">
          ProposalesAI 🚀
        </h1>
        <p className="text-xl text-slate-300 mb-8">
          Crea propuestas profesionales en 2 minutos
        </p>

        <div className="grid md:grid-cols-2 gap-8 mt-12">
          <div className="bg-slate-800 p-8 rounded-lg border border-slate-700">
            <h2 className="text-2xl font-bold text-white mb-4">
              ✅ Setup Completado
            </h2>
            <ul className="text-slate-300 space-y-2">
              <li>✓ Next.js 14 funcionando</li>
              <li>✓ TypeScript configurado</li>
              <li>✓ Prisma ORM listo</li>
              <li>✓ NextAuth.js integrado</li>
              <li>✓ PostgreSQL en Neon</li>
            </ul>
          </div>

          <div className="bg-slate-800 p-8 rounded-lg border border-slate-700">
            <h2 className="text-2xl font-bold text-white mb-4">
              📋 Próximos Pasos
            </h2>
            <ol className="text-slate-300 space-y-2 list-decimal list-inside">
              <li>Crear GitHub repo</li>
              <li>Persona A: landing page</li>
              <li>Persona B: testear APIs</li>
              <li>Integrar auth</li>
              <li>Dashboard</li>
            </ol>
          </div>
        </div>

        <div className="mt-12 p-8 bg-green-900 bg-opacity-50 border border-green-700 rounded-lg">
          <p className="text-green-100">
            <strong>✅ Base funcionando:</strong> Reemplaza este placeholder con 
            la landing page real en app/page.tsx
          </p>
        </div>
      </div>
    </main>
  );
}