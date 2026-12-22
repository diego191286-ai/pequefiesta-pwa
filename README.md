# Pequefiesta — PWA para Control de Fiesta Infantil (iOS / iPhone)

Aplicación web instalable (PWA) pensada para iPhone, diseñada para organizar una fiesta infantil sin necesidad de Mac ni Xcode. Funciona **sin conexión** después de abrirla una vez y guarda todos tus datos en el dispositivo (`localStorage`), además de permitir **exportar e importar respaldos en JSON**.

## Qué incluye

- **Inicio:** cuenta regresiva editable (nombre, edad, temática, fecha, horario y lugar), resumen rápido de confirmados (niños y adultos), presupuesto gastado vs. restante, tareas y compras pendientes, alertas y accesos directos.
- **Invitados (RSVP):** control por familia o invitado con conteo separado de **niños** y **adultos**, estado de confirmación, mesa/grupo, alergias o notas, envío rápido de invitación por **WhatsApp** y botón para copiar la lista confirmada.
- **Gastos y presupuesto:** presupuesto total editable, barras por categoría (salón, comida y pastel, piñata y dulces, decoración, animación y otros), monto pagado vs. total, estado (pendiente, anticipo o pagado).
- **Tareas (Checklist):** fechas límite, prioridad, alertas de tareas vencidas, progreso general y filtros.
- **Logística (Compras y Proveedores):**
  - **Compras y comida:** lista categorizada (comida, bebidas, piñata y dulces, bolsitas, desechables, decoración) con cantidades, costo estimado, referencia automática al total de niños/personas confirmadas y botón para copiar la lista pendiente.
  - **Proveedores y contactos:** salón, pastel, decoración/piñata, animación, con teléfono, llamada directa, WhatsApp, costo acordado, anticipo pagado y estado.

## Cómo probarla en tu computadora

Desde esta carpeta puedes levantar un servidor local sencillo:

```bash
python3 -m http.server 8080
```

Y abrir `http://localhost:8080` en tu navegador.

## Cómo instalarla en iPhone (como app real)

Las PWAs en Safari de iOS necesitan servirse por **HTTPS** (puedes usar hosting gratuito como Netlify Drop, Cloudflare Pages, Vercel o GitHub Pages):

1. Sube el contenido de la carpeta `fiesta-infantil-pwa` a cualquiera de esos servicios gratuitos (por ejemplo, arrastrando la carpeta en [Netlify Drop](https://app.netlify.com/drop)).
2. Abre la URL HTTPS en **Safari** desde tu iPhone.
3. Toca el botón **Compartir** (el cuadrado con la flecha hacia arriba).
4. Selecciona **Agregar a pantalla de inicio**.
5. Confirma tocando **Agregar** — aparecerá con el ícono de Pequefiesta en tu pantalla de inicio y se abrirá a pantalla completa, sin barra del navegador.

## Respaldo de datos

Como los datos se guardan en el almacenamiento local del navegador del iPhone:
- Usa el botón de **Ajustes** (ícono de engrane arriba a la derecha) → **Exportar respaldo (JSON)** para guardar una copia o compartirla por WhatsApp/iCloud Drive con tu pareja o familia.
- Usa **Importar respaldo** para cargar esa copia en otro teléfono.
