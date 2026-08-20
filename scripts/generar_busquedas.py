#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Generador de búsquedas para entrenar buscador - plago.co
ADVERTENCIA: Uso bajo tu propio riesgo. Google puede penalizar prácticas de CTR manipulation.
"""

import sys
import io
import random
import time
from itertools import product

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

# ============================================
# CONFIGURACIÓN
# ============================================
DOMINIO = "plago.co"
CANTIDAD_OBJETIVO = 1500

# ============================================
# VARIABLES PARA GENERAR BÚSQUEDAS
# ============================================

# Servicios
SERVICIOS = [
    "marketing digital",
    "diseño web",
    "desarrollo web",
    "SEO",
    "posicionamiento web",
    "branding",
    "identidad visual",
    "publicidad digital",
    "Google Ads",
    "Meta Ads",
    "Facebook Ads",
    "Instagram Ads",
    "redes sociales",
    "community management",
    "email marketing",
    "desarrollo de apps",
    "aplicaciones móviles",
    "software a medida",
    "sistemas empresariales",
    "automatización WhatsApp",
    "chatbots",
    "e-commerce",
    "tienda online",
    "ventas online",
    "content marketing",
    "marketing de contenidos",
    "video marketing",
    "influencer marketing",
    "consultoría digital",
    "estrategia digital",
    "transformación digital",
    "páginas web",
    "sitios web",
    "landing pages",
    "embudos de venta",
    "funnel de ventas",
    "CRM",
    "gestión de clientes",
    "analítica web",
    "Google Analytics",
    "reportes de marketing",
]

# Ciudades colombianas
CIUDADES = [
    "Bogotá",
    "Medellín",
    "Cali",
    "Barranquilla",
    "Cartagena",
    "Bucaramanga",
    "Pereira",
    "Manizales",
    "Cúcuta",
    "Santa Marta",
    "Villavicencio",
    "Ibagué",
    "Neiva",
    "Pasto",
    "Popayán",
    "Armenia",
    "Sincelejo",
    "Riohacha",
    "Quibdó",
    "San Andrés",
    "Fontibón",
    "Suba",
    "Usaquén",
    "Chapinero",
    "Kennedy",
    "Engativá",
    "Barrios Unidos",
    "Teusaquillo",
    "Puente Aranda",
    "Ciudad Bolívar",
]

# Tipos de negocio
NEGOCIOS = [
    "pymes",
    "empresas",
    "negocios",
    "startups",
    "emprendedores",
    "comercios",
    "tiendas",
    "restaurantes",
    "salones de belleza",
    "barberías",
    "clínicas",
    "consultorios",
    "inmobiliarias",
    "educación",
    "colegios",
    "universidades",
    "restaurantes",
    "hoteles",
    "agencias de viaje",
    "fitness",
    "gimnasios",
    "abogados",
    "contadores",
    "médicos",
    "dentistas",
    "veterinarias",
    "fotógrafos",
    "eventos",
    "bodas",
    "conferencias",
]

# Intención de búsqueda
INTENCIONES = [
    "mejor",
    "buen",
    "precio",
    "costo",
    "cotización",
    "presupuesto",
    "gratis",
    "económico",
    "profesional",
    "especialista",
    "experto",
    "empresa",
    "agencia",
    "servicio",
    "servicios",
    "cómo",
    "dónde",
    "cuánto cuesta",
    "recomendado",
    "top",
    "ranking",
    "lista",
    "directorio",
    "opiniones",
    "reseñas",
    "calificación",
    "experiencia",
    "casos de éxito",
    "portafolio",
]

# Años
ANOS = ["2024", "2025", "2026"]

# Adjetivos/Gatillo
GATILLOS = [
    "mejores",
    "las mejores",
    "los mejores",
    "top",
    "#1",
    "número 1",
    "lider",
    "recomendada",
    "especialista",
    "profesional",
    "calificada",
    "experiencia",
    "resultados",
    "calidad",
    "confiable",
]

# ============================================
# GENERADOR DE BÚSQUEDAS
# ============================================

def generar_variaciones():
    """Genera todas las variaciones posibles de búsquedas"""
    busquedas = set()
    
    # 1. [servicio] plago.co
    for s in SERVICIOS:
        busquedas.add(f"{s} {DOMINIO}")
        busquedas.add(f"{s} en {DOMINIO}")
    
    # 2. [servicio] [ciudad] plago.co
    for s in random.sample(SERVICIOS, 15):
        for c in random.sample(CIUDADES, 10):
            busquedas.add(f"{s} {c} {DOMINIO}")
    
    # 3. agencia [servicio] plago.co
    for s in random.sample(SERVICIOS, 10):
        busquedas.add(f"agencia {s} {DOMINIO}")
    
    # 4. plago.co [servicio]
    for s in SERVICIOS:
        busquedas.add(f"{DOMINIO} {s}")
    
    # 5. plago.co [ciudad]
    for c in CIUDADES:
        busquedas.add(f"{DOMINIO} {c}")
    
    # 6. plago.co [servicio] [ciudad]
    for s in random.sample(SERVICIOS, 10):
        for c in random.sample(CIUDADES, 8):
            busquedas.add(f"{DOMINIO} {s} {c}")
    
    # 7. [gatillo] [servicio] plago.co
    for g in random.sample(GATILLOS, 5):
        for s in random.sample(SERVICIOS, 10):
            busquedas.add(f"{g} {s} {DOMINIO}")
    
    # 8. plago.co [año]
    for a in ANOS:
        busquedas.add(f"{DOMINIO} {a}")
        busquedas.add(f"{DOMINIO} marketing digital {a}")
    
    # 9. [negocio] [servicio] plago.co
    for n in random.sample(NEGOCIOS, 10):
        for s in random.sample(SERVICIOS, 5):
            busquedas.add(f"{s} para {n} {DOMINIO}")
    
    # 10. [intención] [servicio] plago.co
    for i in random.sample(INTENCIONES, 8):
        for s in random.sample(SERVICIOS, 8):
            busquedas.add(f"{i} {s} {DOMINIO}")
    
    # 11. plago corporation [servicio]
    for s in SERVICIOS:
        busquedas.add(f"plago corporation {s}")
        busquedas.add(f"plago corp {s}")
    
    # 12. [servicio] plago corporation
    for s in random.sample(SERVICIOS, 10):
        busquedas.add(f"{s} plago corporation")
        busquedas.add(f"{s} plago corp")
    
    # 13. [servicio] [ciudad] plago corporation
    for s in random.sample(SERVICIOS, 8):
        for c in random.sample(CIUDADES, 8):
            busquedas.add(f"{s} {c} plago corporation")
    
    # 14. agencia plago.co [ciudad]
    for c in random.sample(CIUDADES, 10):
        busquedas.add(f"agencia {DOMINIO} {c}")
        busquedas.add(f"agencia plago corporation {c}")
    
    # 15. David Jaimes plago
    busquedas.add("David Jaimes plago")
    busquedas.add("David Jaimes plago corporation")
    busquedas.add("David Jaimes marketing digital")
    busquedas.add("David Jaimes agencia digital")
    
    # 16. P-Systems plago
    busquedas.add("P-Systems plago")
    busquedas.add("P-Book plago")
    busquedas.add("P-Urban plago")
    busquedas.add("P-Foodie plago")
    busquedas.add("PQuote plago")
    busquedas.add("WhatPSender plago")
    
    # 17. Búsquedas long-tail
    for s in random.sample(SERVICIOS, 8):
        for c in random.sample(CIUDADES, 5):
            busquedas.add(f"contratar {s} en {c} {DOMINIO}")
            busquedas.add(f"mejor {s} de {c} {DOMINIO}")
            busquedas.add(f"{s} barato {c} {DOMINIO}")
            busquedas.add(f"{s} profesional {c} {DOMINIO}")
    
    # 18. Búsquedas de marca
    busquedas.add("plago")
    busquedas.add("plago corp")
    busquedas.add("plago corporation")
    busquedas.add("plago corporation bogotá")
    busquedas.add("plago corporation medellín")
    busquedas.add("plago corporation cali")
    busquedas.add("plago corporation colombia")
    busquedas.add("plago corporation suba")
    busquedas.add("plago corporation fontibón")
    
    # 19. [servicio] para [negocio] en [ciudad]
    for s in random.sample(SERVICIOS, 5):
        for n in random.sample(NEGOCIOS, 5):
            for c in random.sample(CIUDADES, 5):
                busquedas.add(f"{s} para {n} en {c} {DOMINIO}")
    
    # 20. Variaciones de URL
    busquedas.add("www.plago.co")
    busquedas.add("https://plago.co")
    busquedas.add("plago.co/")
    busquedas.add("plago.co/servicios")
    busquedas.add("plago.co/blog")
    busquedas.add("plago.co/academy")
    
    return list(busquedas)


def generar_archivo_busquedas(busquedas, archivo="busquedas_plago.txt"):
    """Guarda las búsquedas en un archivo"""
    with open(archivo, "w", encoding="utf-8") as f:
        for b in sorted(busquedas):
            f.write(f"{b}\n")
    print(f"[OK] {len(busquedas)} búsquedas guardadas en {archivo}")


def mostrar_estadisticas(busquedas):
    """Muestra estadísticas de las búsquedas generadas"""
    print(f"\n{'='*60}")
    print(f"  ESTADÍSTICAS DE BÚSQUEDAS GENERADAS")
    print(f"{'='*60}")
    print(f"  Total: {len(busquedas)} búsquedas")
    
    # Contar por categoría
    con_dominio = sum(1 for b in busquedas if DOMINIO in b)
    con_corporation = sum(1 for b in busquedas if "corporation" in b or "corp" in b)
    con_ciudad = sum(1 for b in busquedas if any(c.lower() in b.lower() for c in CIUDADES))
    con_servicio = sum(1 for b in busquedas if any(s.lower() in b.lower() for s in SERVICIOS))
    
    print(f"\n  Con '{DOMINIO}': {con_dominio}")
    print(f"  Con 'corporation'/'corp': {con_corporation}")
    print(f"  Con ciudad: {con_ciudad}")
    print(f"  Con servicio: {con_servicio}")
    print(f"{'='*60}\n")


def mostrar_ejemplos(busquedas, cantidad=20):
    """Muestra ejemplos de búsquedas"""
    print(f"\n  EJEMPLOS DE BÚSQUEDAS:")
    print(f"  {'-'*50}")
    for b in random.sample(busquedas, min(cantidad, len(busquedas))):
        print(f"  • {b}")
    print()


def main():
    print(f"\n{'='*60}")
    print(f"  GENERADOR DE BÚSQUEDAS - {DOMINIO.upper()}")
    print(f"{'='*60}\n")
    
    print("  Generando variaciones de búsquedas...")
    busquedas = generar_variaciones()
    
    mostrar_estadisticas(busquedas)
    mostrar_ejemplos(busquedas)
    
    generar_archivo_busquedas(busquedas)
    
    print(f"\n  Archivo listo para usar con herramientas de automatización.")
    print(f"  Herramientas recomendadas:")
    print(f"    - Selenium (Python)")
    print(f"    - Playwright (Python/Node.js)")
    print(f"    - Puppeteer (Node.js)")
    print(f"\n{'='*60}\n")


if __name__ == "__main__":
    main()
