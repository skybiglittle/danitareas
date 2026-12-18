# Tareas por voz

## Puesta en marcha (10 minutos)
1. **Neon**: crea un proyecto en neon.tech, abre el *SQL Editor*, pega y ejecuta `schema.sql`.
   Copia la *connection string* (Connection Details).
2. **GitHub**: sube esta carpeta a un repositorio nuevo.
3. **Vercel**: *Add New → Project* → importa el repositorio (Framework: "Other", sin build).
   En *Environment Variables* añade:
   - `DATABASE_URL` = tu connection string de Neon
   - `APP_KEY` = una contraseña tuya (recomendado: sin ella, cualquiera con la URL vería tus tareas)
4. Despliega y abre la URL. La primera vez te pedirá la clave.
5. **Instalar como app**: en el móvil, Compartir/menú → "Añadir a pantalla de inicio".

## Uso
- Escribe o dicta: "llamar al médico mañana a las 10", "reunión el viernes a las 6", "sacar la basura dentro de 2 horas".
- **Repaso**: lee 5 tareas en voz alta. Izquierda = eliminar, derecha = guardar (se marca como hecha y sale del repaso).
  Las vencidas salen primero. Hay pausa, repetir y velocidad.

## Notas
- El dictado usa el navegador (Chrome/Safari). En iPhone la voz solo suena tras un toque, por eso el repaso empieza con un botón.
- Prueba local: `npm i -g vercel && vercel dev` (con `DATABASE_URL` en un archivo `.env`).
