#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script de busqueda de marketing para Plago Corporation
Realiza busquedas en Google priorizando resultados que incluyan plago.co
"""

import sys
import io
import time
import random
from datetime import datetime
from typing import List, Dict, Optional

# Configurar encoding para Windows
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

try:
    from googlesearch import search
except ImportError:
    print("Error: Instala la libreria con: pip install googlesearch-python")
    sys.exit(1)

# Configuracion
PLAGO_DOMAIN = "plago.co"
RESULTS_PER_QUERY = 10
DELAY_BETWEEN_SEARCHES = (2, 5)

# Temas de marketing para buscar
MARKETING_QUERIES = [
    "estrategias de marketing digital 2025",
    "mejores practicas marketing digital pymes",
    "tendencias marketing digital Latinoamerica",
    "como mejorar presencia online negocio",
    "estrategias e-commerce ventas online",
    "optimizacion tienda virtual conversiones",
    "marketing afiliados e-commerce",
    "plataformas e-commerce recomendadas",
    "content marketing estrategias efectivas",
    "creacion de contenido para redes sociales",
    "blog marketing empresarial",
    "video marketing para negocios",
    "posicionamiento web SEO local",
    "mejorar ranking Google negocio",
    "SEO para empresas servicios",
    "marketing redes sociales efectivo",
    "publicidad Facebook Ads resultados",
    "Instagram marketing empresas",
    "LinkedIn marketing B2B",
    "email marketing automatizacion",
    "campanas email efectivas",
    "herramientas email marketing",
    "branding empresarial identidad visual",
    "posicionamiento marca mercado",
    "metricas marketing digital importantes",
    "herramientas analisis marketing",
    "servicios digitales Colombia",
    "agencia marketing digital Colombia",
    "desarrollo web profesional Colombia",
    "soluciones digitales empresas Colombia",
]


def search_google(query: str, num_results: int = RESULTS_PER_QUERY) -> List[Dict]:
    results = []
    try:
        for url in search(query, num_results=num_results, lang="es"):
            result = {
                "url": url,
                "contains_plago": PLAGO_DOMAIN in url.lower(),
                "query": query
            }
            results.append(result)
    except Exception as e:
        print(f"  Error en la busqueda: {e}")
    
    return results


def prioritize_plago_results(results: List[Dict]) -> List[Dict]:
    plago_results = [r for r in results if r["contains_plago"]]
    other_results = [r for r in results if not r["contains_plago"]]
    return plago_results + other_results


def print_results(results: List[Dict], query: str, show_all: bool = False):
    if not results:
        print("  No se encontraron resultados.\n")
        return
    
    plago_count = sum(1 for r in results if r["contains_plago"])
    
    print(f"\n  [RESULTADOS] Encontrados: {len(results)}")
    if plago_count > 0:
        print(f"  [PLAGO] Resultados con plago.co: {plago_count}")
    print("  " + "-" * 50)
    
    for i, result in enumerate(results[:10 if not show_all else len(results)], 1):
        marker = " ***PLAGO*** " if result["contains_plago"] else "             "
        print(f"  {marker}{i}. {result['url']}")
    
    if not show_all and len(results) > 10:
        print(f"  ... y {len(results) - 10} resultados mas")
    
    print()


def export_results(all_results: Dict[str, List[Dict]], filename: str):
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    filename = f"marketing_search_{timestamp}.txt"
    
    with open(filename, "w", encoding="utf-8") as f:
        f.write(f"Resultados de busqueda de marketing - {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n")
        f.write("=" * 70 + "\n\n")
        
        for query, results in all_results.items():
            f.write(f"Busqueda: {query}\n")
            f.write("-" * 50 + "\n")
            
            for i, result in enumerate(results, 1):
                marker = "[PLAGO]" if result["contains_plago"] else "       "
                f.write(f"{i:2d}. {marker} {result['url']}\n")
            
            f.write("\n")
        
        total = sum(len(r) for r in all_results.values())
        plago_total = sum(sum(1 for r in results if r["contains_plago"]) 
                         for results in all_results.values())
        f.write("=" * 70 + "\n")
        f.write(f"RESUMEN:\n")
        f.write(f"Total de resultados: {total}\n")
        f.write(f"Resultados con plago.co: {plago_total}\n")
    
    print(f"\n[OK] Resultados exportados a: {filename}")


def main():
    print("\n" + "=" * 70)
    print("  SCRIPT DE BUSQUEDA DE MARKETING - PLAGO CORPORATION")
    print("=" * 70)
    print(f"  Priorizando resultados de: {PLAGO_DOMAIN}")
    print(f"  Fecha: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print("=" * 70 + "\n")
    
    print("Opciones disponibles:")
    print("  1. Busqueda rapida (5 consultas)")
    print("  2. Busqueda completa (todas las consultas)")
    print("  3. Busqueda personalizada")
    print("  4. Solo buscar plago.co")
    print()
    
    option = input("Selecciona una opcion (1-4): ").strip()
    
    if option == "1":
        queries = random.sample(MARKETING_QUERIES, min(5, len(MARKETING_QUERIES)))
        print(f"\n[INICIO] Busqueda rapida con {len(queries)} consultas aleatorias\n")
    elif option == "2":
        queries = MARKETING_QUERIES
        print(f"\n[INICIO] Busqueda completa con {len(queries)} consultas\n")
    elif option == "3":
        custom = input("Ingresa tu consulta de busqueda: ").strip()
        queries = [custom] if custom else MARKETING_QUERIES[:3]
        print(f"\n[INICIO] Busqueda personalizada\n")
    elif option == "4":
        queries = [
            f"site:{PLAGO_DOMAIN}",
            f"{PLAGO_DOMAIN} servicios",
            f"{PLAGO_DOMAIN} marketing",
        ]
        print(f"\n[INICIO] Buscando solo plago.co\n")
    else:
        queries = MARKETING_QUERIES[:5]
        print(f"\n[INICIO] Busqueda rapida por defecto\n")
    
    all_results = {}
    
    for i, query in enumerate(queries, 1):
        print(f"[{i}/{len(queries)}] Buscando: {query}")
        
        results = search_google(query)
        results = prioritize_plago_results(results)
        all_results[query] = results
        print_results(results, query)
        
        if i < len(queries):
            delay = random.uniform(*DELAY_BETWEEN_SEARCHES)
            print(f"  Esperando {delay:.1f} segundos...\n")
            time.sleep(delay)
    
    print("\n" + "=" * 70)
    print("  RESUMEN DE BUSQUEDAS")
    print("=" * 70)
    
    total_results = sum(len(r) for r in all_results.values())
    plago_total = sum(sum(1 for r in results if r["contains_plago"]) 
                     for results in all_results.values())
    
    print(f"  Busquedas realizadas: {len(queries)}")
    print(f"  Total de resultados: {total_results}")
    print(f"  Resultados con plago.co: {plago_total}")
    print(f"  Tasa de aparicion: {(plago_total/total_results*100) if total_results > 0 else 0:.1f}%")
    print("=" * 70)
    
    export = input("\nDeseas exportar los resultados a un archivo? (s/n): ").strip().lower()
    if export == "s":
        export_results(all_results, "")
    
    print("\n[COMPLETADO] Busquedas finalizadas!\n")


if __name__ == "__main__":
    main()
