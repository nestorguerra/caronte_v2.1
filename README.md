# Caronte - Landing & Dashboard

Proyecto de landing page y dashboard para la experiencia literaria personalizada "Caronte".

## 🚀 Cómo funciona

Este proyecto está diseñado para funcionar en dos modos:

1.  **Modo Completo (Local con Servidor):** Permite guardar los emails de la lista de espera en un archivo CSV real y tener un contador global sincronizado.
2.  **Modo Estático (GitHub Pages / Demo):** Funciona perfectamente sin backend. La lista de espera se guarda en el navegador del usuario (`LocalStorage`) y el contador es una simulación basada en una cifra inicial (1.250) + registros locales.

# Caronte - Landing Page & Experience

Caronte es una plataforma de *scenario planning* personalizada que genera una narrativa única basada en el perfil del usuario.

## 🚀 Despliegue en GitHub

### Opción A: GitHub Pages (Estático)
Esta es la forma más sencilla de mostrar la web:
1. Sube todos los archivos a tu repositorio.
2. En Settings > Pages, selecciona la rama `main` y la carpeta `/root`.
3. **Nota:** La lista de espera (CSV) requiere un servidor Node.js. Para GitHub Pages, se recomienda usar un servicio externo como [Formspree](https://formspree.io/) o integrar con una Google Sheet.

### Opción B: Node.js (Full Stack)
Si quieres que funcione la base de datos local y la lista de espera:
1. Despliega en un servicio como Render, Railway o Heroku.
2. Ejecuta `npm install` y luego `npm start`.

## 🛠️ Desarrollo Local

1. Instala las dependencias: `npm install`
2. Arranca el servidor: `node server.js`
3. Abre: `http://localhost:3000`

## 📂 Estructura
- `index.html`: Landing page principal.
- `dashboard.html`: Zona privada del usuario.
- `js/auth.js`: Gestión de usuarios (Simulado con LocalStorage).
- `js/dashboard.js`: Lógica de generación de libros y visualización.

---

## 🔑 Credenciales de Acceso

Para probar el dashboard (`login.html`), utiliza estos usuarios preconfigurados:

| Usuario | Email | Contraseña | Rol |
| :--- | :--- | :--- | :--- |
| **Demo User** | `demo@caronte.com` | `futuro2026` | Usuario estándar (Genera portada automática) |
| **Néstor Guerra** | `nestor.guerra@gmail.com` | `caronte2026` | **VIP** (Descarga archivos PDF/ePub reales) |

---

## 📧 Configuración de Email (Confirmación)

Para que los correos de confirmación se envíen realmente:

1.  Crea una cuenta gratuita en [EmailJS.com](https://www.emailjs.com/).
2.  **Add Service > Gmail** (o tu proveedor). Llámalo `service_caronte`.
3.  **Add Template > Create New Template**.
    *   Llámalo `template_caronte`.
    *   Copia el código de `email-template.html` y pégalo en la pestaña "Fuente" (Source) del editor.
4.  **Integration**:
    *   Ve a *Account > API Keys*.
    *   Copia tu "Public Key".
5.  **En `index.html`**:
    *   Busca `emailjs.init("YOUR_PUBLIC_KEY")` y pega tu clave.
    *   Verifica que `SERVICE_ID` y `TEMPLATE_ID` coincidan con lo que creaste.

---

## 📂 Archivos Importantes

*   `index.html`: Landing page principal.
*   `dashboard.html`: Área privada (perfil, entrevista, descarga).
*   `server.js`: Servidor Node.js (opcional para persistencia).
*   `waiting_list.csv`: Archivo donde se guardan los emails (solo modo servidor).
*   `caronte.pdf` / `caronte.epub`: Archivos del libro real (descargables solo por el usuario VIP).

---

## ✨ Características

*   **Diseño Radical:** Estética oscura, premium y provocadora.
*   **Entrevista:** 40 preguntas profundas divididas en 4 bloques temáticos.
*   **Generación PDF/ePub:** Creación de archivos al vuelo en el navegador (JSZip/jsPDF).
*   **Persistencia Local:** Todo el progreso del usuario se guarda en su navegador.
