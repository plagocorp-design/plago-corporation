# Scripts de Búsqueda de Marketing - Plago Corporation

Scripts para realizar búsquedas de marketing en Google priorizando resultados que incluyan **plago.co**.

## Opciones Disponibles

### 1. Script Python (Recomendado)

**Requisitos:**
- Python 3.7 o superior
- pip install googlesearch-python

**Instalación:**
```bash
cd scripts
pip install -r requirements_marketing.txt
```

**Uso:**
```bash
python marketing_search.py
```

**Características:**
- Búsqueda rápida (5 consultas aleatorias)
- Búsqueda completa (todas las consultas)
- Búsqueda personalizada
- Exportación a archivo de texto
- Pausas automáticas para evitar bloqueos

---

### 2. Script PowerShell (Sin dependencias)

**Uso:**
```powershell
.\marketing_search.ps1
```

**Parámetros opcionales:**
```powershell
# Búsqueda personalizada
.\marketing_search.ps1 -Query "marketing digital Colombia"

# Con número máximo de resultados
.\marketing_search.ps1 -Query "e-commerce" -MaxResults 20
```

---

## Temas de Marketing Incluidos

- Marketing digital
- E-commerce y ventas online
- Contenido y content marketing
- SEO y posicionamiento web
- Redes sociales
- Email marketing
- Branding
- Analytics y métricas

---

## Notas Importantes

- Google puede bloquear búsquedas automatizadas si se ejecutan muy rápido
- El script incluye pausas automáticas para evitar bloqueos
- Se recomienda no ejecutar más de 20 búsquedas por sesión
- Para uso intensivo, considera usar la API oficial de Google
