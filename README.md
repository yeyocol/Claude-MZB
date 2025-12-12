# NO MANEJAS UNA G. TE CONVIERTES EN UNA.

Case Study Editorial Premium - Mercedes-Benz G-Class

Un case study de alto nivel que presenta una campaña híbrida (Insight + Creatividad + IA Generativa) para Mercedes-Benz G-Class, diseñada con un tono artístico, editorial y cultural.

## Descripción del Proyecto

Esta web editorial presenta la G-Class como objeto cultural de poder, moda y presencia. El proyecto combina:

- Estrategia cultural
- Dirección creativa y de arte
- Campañas social-first (Instagram y TikTok)
- Uso avanzado de IA generativa aplicada a marcas

## Tecnologías Utilizadas

- **Next.js 16** - Framework React para producción
- **TypeScript** - Tipado estático
- **Tailwind CSS 4** - Framework de utilidades CSS
- **Framer Motion** - Animaciones suaves y transiciones
- **React 19** - Biblioteca de interfaz de usuario

## Estructura del Sitio

El sitio está organizado en las siguientes secciones:

1. **Hero Section** - Pantalla completa con título editorial impactante
2. **Author Section** - Presentación del Creative & AI Strategist
3. **Contexto Cultural** - La G-Class como símbolo cultural
4. **Problema de Negocio** - Brecha entre comunicación tradicional y consumo cultural
5. **Insight** - "No quiero un objeto de lujo. Quiero sentir el poder..."
6. **Gran Idea** - "NO MANEJAS UNA G. TE CONVIERTES EN UNA."
7. **Rol de la IA** - La IA como espejo de identidad y poder
8. **Territorio Visual** - Galería editorial con dirección de arte consistente
9. **Activación Social-First** - Formato G-AURA REVEAL para Reels y TikTok
10. **Arquetipos de Aura** - 5 identidades de poder (The Mogul, The Icon, etc.)
11. **Resultados Esperados** - Impacto conceptual de la campaña
12. **Cierre/Manifiesto** - "La G-Class no te acompaña. Te define."
13. **CTAs** - Servicios, Educación y Contacto

## Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Construir para producción
npm run build

# Ejecutar en producción
npm start
```

## Desarrollo

El proyecto utiliza:

- **App Router** de Next.js 13+
- **TypeScript** para type safety
- **Tailwind CSS** con configuración personalizada
- **Framer Motion** para animaciones declarativas
- **CSS Modules** para estilos globales

### Estructura de Archivos

```
Claude-MZB/
├── app/
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Página principal
│   └── globals.css         # Estilos globales
├── components/
│   ├── HeroSection.tsx
│   ├── AuthorSection.tsx
│   ├── CulturalContext.tsx
│   ├── BusinessProblem.tsx
│   ├── InsightSection.tsx
│   ├── BigIdea.tsx
│   ├── AIRole.tsx
│   ├── VisualTerritory.tsx
│   ├── SocialActivation.tsx
│   ├── AuraArchetypes.tsx
│   ├── ExpectedResults.tsx
│   ├── ClosingManifesto.tsx
│   └── CTASection.tsx
├── public/
│   └── images/             # Imágenes y assets
├── tailwind.config.ts      # Configuración de Tailwind
├── tsconfig.json           # Configuración de TypeScript
└── package.json
```

## Personalización

### Colores

Los colores principales están definidos en `tailwind.config.ts` y `globals.css`:

- `--deep-black: #0a0a0a` - Negro profundo para fondos
- `--chrome: #c0c0c0` - Color cromo para acentos
- `--soft-white: #f5f5f5` - Blanco suave para texto

### Tipografía

El sitio utiliza clases personalizadas para tipografía editorial:

- `.editorial-title` - Títulos grandes (3rem - 8rem)
- `.editorial-subtitle` - Subtítulos
- `.editorial-body` - Texto de cuerpo
- `.editorial-quote` - Citas destacadas

### Animaciones

Todas las animaciones están implementadas con Framer Motion y siguen un patrón consistente:

- Fade in + Slide up al hacer scroll
- Duraciones de 0.8s - 1.5s
- Easing suave con cubic-bezier

## Optimización para Producción

```bash
# Build optimizado
npm run build

# Analizar bundle
npm run build && npx @next/bundle-analyzer
```

## Responsive Design

El sitio está completamente optimizado para:

- Desktop (1920px+)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

Utiliza:
- Grid y Flexbox responsivos
- `clamp()` para tipografía fluida
- Breakpoints de Tailwind

## Deployment

Puedes desplegar este proyecto en:

- **Vercel** (recomendado para Next.js)
- **Netlify**
- **AWS Amplify**
- Cualquier plataforma que soporte Node.js

```bash
# Para Vercel
npm i -g vercel
vercel
```

## Créditos

- **Diseño y Desarrollo**: Creative & AI Strategist
- **Framework**: Next.js
- **Animaciones**: Framer Motion
- **Caso de Estudio**: Mercedes-Benz G-Class Campaign

## Licencia

Este proyecto es un case study de portafolio. Todos los derechos reservados.

---

**Nota**: Los placeholders visuales deben ser reemplazados con imágenes reales de alta calidad que sigan la dirección de arte especificada (negro profundo, cromo, sombras duras, encuadres low-angle, estética street luxury).
