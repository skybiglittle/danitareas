# Tareas por voz

## Puesta en marcha en Render
1. **Neon**: crea un proyecto en neon.tech, abre el *SQL Editor*, pega y ejecuta `schema.sql`.
   Copia la *connection string* (Connection Details).
2. **GitHub**: sube esta carpeta a un repositorio nuevo (la raíz del repo debe contener `package.json`).
3. **Render**: *New → Web Service* → conecta el repositorio.
   - Runtime: Node
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment Variables:
     - `DATABASE_URL` = tu connection string de Neon
     - `APP_KEY` = una contraseña tuya (recomendado)
4. Pulsa *Create Web Service*. Cuando termine, abre la URL `https://tu-app.onrender.com`.
5. **Instalar como app**: en el móvil, Compartir/menú -> "Añadir a pantalla de inicio".

## Uso
- Escribe o dicta: "llamar al médico mañana a las 10", "reunión el viernes a las 6", "sacar la basura dentro de 2 horas".
- **Repaso**: lee 5 tareas en voz alta. Izquierda = eliminar, derecha = guardar (se marca como hecha).
  Las vencidas salen primero. Hay pausa, repetir y velocidad.

## Notas
- En el plan gratuito de Render la app se duerme tras ~15 min sin uso y la primera visita tarda unos 30-60 s en despertar.
- Prueba local: `npm install && DATABASE_URL="..." npm start` y abre http://localhost:3000
- Para Vercel también sirve tal cual (usa la carpeta `api/`).
