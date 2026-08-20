# Graph Report - .  (2026-07-28)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 353 nodes · 543 edges · 24 communities (19 shown, 5 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- schema.ts
- academy.ts
- App.tsx
- FadeIn.tsx
- dependencies
- CourseDetail.tsx
- generate-academy-courses.mjs
- compilerOptions
- devDependencies
- generate-sitemap.mjs
- BlogArticle.tsx
- manifest.json
- AiAssistant.tsx
- vercel.json
- servicios-detalle.ts
- terms.ts
- Academy.tsx
- useSpatialAudio.ts
- graphify.js
- HolographicParticles.tsx

## God Nodes (most connected - your core abstractions)
1. `organization()` - 17 edges
2. `graph()` - 17 edges
3. `compilerOptions` - 16 edges
4. `breadcrumbs()` - 15 edges
5. `FadeIn()` - 11 edges
6. `SITE` - 10 edges
7. `faq()` - 9 edges
8. `scripts` - 8 edges
9. `BlogArticle()` - 8 edges
10. `ServicioCiudad()` - 8 edges

## Surprising Connections (you probably didn't know these)
- `HomePage()` --calls--> `person()`  [EXTRACTED]
  App.tsx → src/seo/schema.ts
- `HomePage()` --calls--> `faq()`  [EXTRACTED]
  App.tsx → src/seo/schema.ts
- `HomePage()` --calls--> `graph()`  [EXTRACTED]
  App.tsx → src/seo/schema.ts
- `HomePage()` --calls--> `organization()`  [EXTRACTED]
  App.tsx → src/seo/schema.ts
- `HomePage()` --calls--> `website()`  [EXTRACTED]
  App.tsx → src/seo/schema.ts

## Import Cycles
- None detected.

## Communities (24 total, 5 thin omitted)

### Community 0 - "schema.ts"
Cohesion: 0.15
Nodes (28): HomePage(), Ciudad, CIUDADES, getCiudad(), getDetalle(), getServicio(), Servicio, SERVICIOS (+20 more)

### Community 1 - "academy.ts"
Cohesion: 0.07
Nodes (23): illustrations, Props, Props, Props, emprendedoresCourse, q(), standardLessonQuiz(), ALL_COURSES (+15 more)

### Community 2 - "App.tsx"
Cohesion: 0.05
Nodes (23): Academy, BancoConocimiento, Blog, BlogArticle, CourseDetail, CourseLearn, NotFound, ServicioCiudad (+15 more)

### Community 3 - "FadeIn.tsx"
Cohesion: 0.08
Nodes (12): BENEFICIOS, CHIPS, HAY_IA, Msg, DESTACADOS, PoliticalBanner(), ICONOS, FadeIn() (+4 more)

### Community 4 - "dependencies"
Cohesion: 0.07
Nodes (27): firebase, framer-motion, @google/genai, lucide-react, dependencies, firebase, framer-motion, @google/genai (+19 more)

### Community 5 - "CourseDetail.tsx"
Cohesion: 0.10
Nodes (15): Props, Registro, CourseCertificate(), Props, Props, Estado, MISIONES, AuthContext (+7 more)

### Community 6 - "generate-academy-courses.mjs"
Cohesion: 0.09
Nodes (12): __dirname, empFinalExam, empLessonMeta, empLessons, empModules, emprendedoresCourse, oficinistasCourse, ofiFinalExam (+4 more)

### Community 7 - "compilerOptions"
Cohesion: 0.09
Nodes (21): DOM, DOM.Iterable, ES2022, node, vite/client, compilerOptions, allowImportingTsExtensions, allowJs (+13 more)

### Community 8 - "devDependencies"
Cohesion: 0.11
Nodes (19): autoprefixer, devDependencies, autoprefixer, postcss, tailwindcss, @types/node, @types/react, @types/react-dom (+11 more)

### Community 9 - "generate-sitemap.mjs"
Cohesion: 0.17
Nodes (8): ciudades, cursos, __dirname, hoy, posts, root, servicios, urls

### Community 10 - "BlogArticle.tsx"
Cohesion: 0.31
Nodes (7): BlogPost, blogPosts, getAdjacentPosts(), getPostBySlug(), BlogArticle(), article(), person()

### Community 11 - "manifest.json"
Cohesion: 0.22
Nodes (8): background_color, description, display, icons, name, short_name, start_url, theme_color

### Community 12 - "AiAssistant.tsx"
Cohesion: 0.53
Nodes (5): AiAssistant(), createBlob(), decode(), decodeAudioData(), navigateFunction

### Community 13 - "vercel.json"
Cohesion: 0.33
Nodes (5): buildCommand, headers, outputDirectory, rewrites, $schema

### Community 14 - "servicios-detalle.ts"
Cohesion: 0.40
Nodes (3): DETALLE, DetalleServicio, Plan

## Knowledge Gaps
- **132 isolated node(s):** `Academy`, `CourseDetail`, `CourseLearn`, `BancoConocimiento`, `Servicios` (+127 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `organization()` connect `schema.ts` to `App.tsx`, `BlogArticle.tsx`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Why does `graph()` connect `schema.ts` to `App.tsx`, `BlogArticle.tsx`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Why does `devDependencies` connect `devDependencies` to `dependencies`?**
  _High betweenness centrality (0.010) - this node is a cross-community bridge._
- **What connects `Academy`, `CourseDetail`, `CourseLearn` to the rest of the system?**
  _132 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `academy.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07399577167019028 - nodes in this community are weakly interconnected._
- **Should `App.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.053156146179401995 - nodes in this community are weakly interconnected._
- **Should `FadeIn.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07954545454545454 - nodes in this community are weakly interconnected._