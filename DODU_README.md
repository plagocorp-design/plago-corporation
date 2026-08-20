# Dodu - Servicio de Tareas Universitarias

## Descripción
Dodu es un servicio de Plago Corp dirigido a estudiantes universitarios en Colombia. La propuesta de valor principal es: "No solo te entregamos el trabajo. Te enseñamos cómo se hizo."

## Estructura del Proyecto

### Archivos creados:
- `src/types/dodo.ts` - Tipos TypeScript para Dodu
- `src/data/dodo.ts` - Datos estáticos (planes, estados, precios)
- `src/components/dodo/` - Componentes de la landing page
- `src/pages/dodo/` - Páginas de Dodu (landing, solicitar, panel, admin)

### Rutas:
- `/dodu` - Landing page principal
- `/dodu/solicitar` - Formulario de solicitud
- `/dodu/panel` - Panel del estudiante
- `/dodu/admin` - Panel de administración (protegido)

## Configuración de Firestore

### 1. Crear colección en Firestore
Crea una colección llamada `dodu_solicitudes` con la siguiente estructura:

```typescript
{
  id: string (autogenerado),
  nombre: string,
  whatsapp: string,
  correo?: string,
  materia: string,
  universidad?: string,
  fechaEntrega: string (ISO date),
  plan: 'basico' | 'estandar' | 'premium',
  archivoUrl?: string,
  archivoNombre?: string,
  comentarios?: string,
  estado: 'pendiente_cotizacion' | 'cotizado' | 'pagado' | 'en_proceso' | 'listo' | 'completado',
  precioCotizado?: number,
  createdAt: string (ISO timestamp),
  updatedAt: string (ISO timestamp),
  
  // Entregables
  trabajoUrl?: string,
  explicacionUrl?: string,
  videoUrl?: string,
  sesionAgendada?: string
}
```

### 2. Configurar reglas de Firestore
Agrega estas reglas en `firestore.rules`:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /dodu_solicitudes/{document=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

### 3. Configurar Firebase Storage (opcional)
Para subir archivos de tareas y entregables, configura Storage con las siguientes reglas:

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /dodu_archivos/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## Integración de Pagos (Wompi)

Para integrar Wompi, sigue estos pasos:

1. Crea una cuenta en Wompi (https://wompi.co)
2. Obtén tu API key pública y privada
3. Agrega las credenciales en `.env.local`:
   ```
   VITE_WOMPI_PUBLIC_KEY=tu_public_key
   VITE_WOMPI_PRIVATE_KEY=tu_private_key
   ```
4. Implementa el checkout de Wompi en el componente de pago

## Flujo Completo

1. **Estudiante** entra a `/dodu` y ve la landing page
2. **Estudiante** va a `/dodu/solicitar` y llena el formulario
3. Se crea un documento en Firestore con estado `pendiente_cotizacion`
4. **Admin** recibe notificación y cotiza en `/dodu/admin`
5. **Estudiante** paga (Wompi/Nequi)
6. Estado cambia a `pagado` → `en_proceso`
7. **Admin** resuelve la tarea + graba video (si aplica)
8. **Admin** sube los archivos al panel
9. Estado cambia a `listo`
10. **Estudiante** descarga desde `/dodu/panel`

## Pruebas

Para probar la aplicación:

```bash
# Iniciar servidor de desarrollo
npm run dev

# Abrir en navegador
http://localhost:3000/dodu
```

## Próximos Pasos

1. ✅ Landing page completa
2. ✅ Formulario de solicitud
3. ✅ Panel del estudiante
4. ✅ Panel admin
5. ⏳ Integración con Firestore real
6. ⏳ Upload de archivos a Firebase Storage
7. ⏳ Integración de pagos Wompi
8. ⏳ Notificaciones por WhatsApp
9. ⏳ Sistema de autenticación para estudiantes
10. ⏳ Dashboard de analytics

## Precios Orientativos

| Tipo de trabajo | Básico | Estándar | Premium |
|----------------|--------|-----------|---------|
| Ensayo corto (3-5 págs) | $28k-$48k | $56k-$96k | $88k-$160k |
| Ensayo medio (6-10 págs) | $48k-$68k | $80k-$120k | $100k-$140k |
| Proyecto largo | $72k-$104k | $120k-$176k | $176k-$240k |
| Ejercicios | $28k-$56k | $52k-$96k | $88k-$144k |
| Código/Programación | $40k-$72k | $72k-$120k | $132k-$200k |
| Presentación | $32k-$52k | $60k-$88k | $104k-$136k |

**Precios de lanzamiento con 20% de descuento aplicado.**

### Códigos de Invitación

Los códigos de invitación suman descuentos adicionales al 20% de lanzamiento:

- `DODU20` - 20% adicional (total 40% OFF)
- `PREMIUM` - 25% adicional (total 45% OFF)
- `BIENVENIDO` - 15% adicional (total 35% OFF)
- `AMIGO10` - 10% adicional (total 30% OFF)
- `ESTUDIANTE` - 5% adicional (total 25% OFF)

**Reglas:**
- Urgente (menos de 24-48 horas): +30% a +50%
- Muy técnico o de posgrado: se cotiza aparte
