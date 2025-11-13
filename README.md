# Blog de Viajeros - Prueba Técnica

Hice esta app como prueba técnica, logré presentar parcialmente el MVP centrándome en la autenticación de usuarios como base de la aplicación.

## En funcionamiento

- El login y registro.
- Rutas protegidas. 
- Parte del front-end implementando Tailwind.
- JWT para manejar la autenticación.

## Tech stack

- Next.js 14
- TypeScript 
- Tailwind CSS 
- Prisma para la base de datos (configurada pero no del todo implementada)
- PostgreSQL

## Funcionalidades actuales

Se que no llegué al MVP, pero logré implementar:
- Autenticación de verdad con JWT
- APIs funcionales 
- Protección de rutas
- Código con TypeScript

## Para probar

1. `npm install`
2. Configurar el .env con la DATABASE_URL
3. `npx prisma generate`
4. `npm run dev`
5. Ir a /register y crear un usuario