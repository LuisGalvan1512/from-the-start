# From The Start

Una experiencia web interactiva y envolvente de karaoke para la canción "From The Start" de Laufey, con resaltado sincronizado de letras, efectos visuales dinámicos y animaciones suaves.

https://from-the-start.vercel.app/

## Características

- **Letras de karaoke sincronizadas**: Resaltado por carácter sincronizado con los tiempos de audio, con palabras actuales en tamaño grande (hasta 600px en escritorio) y letras siguientes en tonos más tenues.
- **Fondo dinámico**: Gradiente que cambia de tono (hue) con el tiempo y partículas flotantes brillantes que se desplazan hacia arriba (máximo 50 en memoria).
- **Animación de corazón**: Un corazón brillante (♥) aparece en el clímax emocional de la canción (~155 segundos) y al finalizar.
- **Barra de progreso**: Muestra el tiempo de reproducción actual (hasta 163.56s) y el progreso total.
- **Diseño responsive**: Adaptable a dispositivos móviles y escritorio usando Tailwind CSS con breakpoints `md:`.
- **Controles**: Reproducir/pausar con botón animado con brillo pulsante, y reiniciar con restablecimiento completo del estado.

## Tecnologías Utilizadas

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| React | ^18.2.0 | Biblioteca de UI |
| Vite | ^5.0.0 | Herramienta de construcción y servidor de desarrollo |
| Tailwind CSS | ^4.2.4 | Framework de CSS utilitario |
| Framer Motion | ^11.0.0 | Biblioteca de animaciones para React |
| PostCSS | ^8.5.14 | Procesamiento de CSS |
| @tailwindcss/postcss | ^4.2.4 | Integración de PostCSS para Tailwind v4 |
| Autoprefixer | ^10.5.0 | Prefijos de proveedor CSS |

## Estructura del Proyecto

```
from-the-start-karaoke/
├── .gitignore                # Ignora node_modules/, dist/, .env, .DS_Store, *.log
├── index.html                # Entrada HTML (título: "From The Start - Karaoke")
├── package.json              # Configuración del proyecto y dependencias
├── package-lock.json         # Versiones bloqueadas de dependencias
├── vite.config.js            # Configuración de Vite con plugin de React
├── tailwind.config.js        # Configuración de Tailwind CSS (rutas de contenido)
├── postcss.config.js         # Configuración de PostCSS con @tailwindcss/postcss
├── public/
│   └── from_the_start.mp3   # Archivo de audio (4.07 MB, canción de Laufey)
├── src/
│   ├── main.jsx              # Punto de entrada de React (crea raíz y renderiza App)
│   ├── App.jsx               # Componente principal (544 líneas, lógica de karaoke, efectos, letras)
│   └── index.css             # Estilos globales (directivas de Tailwind + estilos base: fondo negro, texto crema #f3e5ab, fuente Georgia)
└── node_modules/             # Dependencias (no incluido en el repositorio)
```

## Requisitos Previos

- Node.js (versión compatible con Vite 5 y las dependencias listadas)

## Instalación y Uso

1. **Instalar dependencias**:
   ```bash
   npm install
   ```

2. **Iniciar servidor de desarrollo**:
   ```bash
   npm run dev
   ```
   El servidor se ejecutará por defecto en `http://localhost:5173` con recarga en caliente.

3. **Construir para producción**:
   ```bash
   npm run build
   ```
   Genera la carpeta `dist/` con los archivos optimizados.

4. **Previsualizar construcción de producción**:
   ```bash
   npm run preview
   ```

## Cómo Usar la Aplicación

1. Abre la aplicación en el navegador (durante desarrollo, `http://localhost:5173`).
2. Presiona el botón de reproducir para comenzar la canción.
3. Las letras se resaltarán progresivamente a medida que avanza la canción.
4. Usa el botón de reiniciar para comenzar desde el principio.
5. La barra de progreso en la parte inferior muestra el tiempo transcurrido y restante.

## Detalles Técnicos

- La lógica completa de la aplicación está en `src/App.jsx`, que incluye:
  - `lyricsData` (líneas 4-225): Array de 163+ objetos con `word`, `start` y `end` timestamps para sincronización.
  - Componente `App()` (líneas 227-498): Estado para reproducción, tiempos, partículas, tono de fondo y visibilidad del corazón.
  - Componente `KaraokeWord()` (líneas 500-542): Renderiza palabras con progreso por carácter.
- El archivo de audio debe estar presente en la carpeta `public/` para que el karaoke funcione correctamente.
- Se utiliza Framer Motion para todas las animaciones (transiciones de letras, partículas, corazón, efectos de brillo).
- El proyecto usa ES modules (`"type": "module"` en package.json) y no requiere TypeScript (aunque incluye tipos como dependencias de desarrollo).

## Licencia

Este proyecto no tiene una licencia especificada aún.
