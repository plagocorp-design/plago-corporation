#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script de busqueda de marketing - ejecucion automatica
"""

import sys
import io
import time
import random
from datetime import datetime
from typing import List, Dict

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

try:
    from googlesearch import search
except ImportError:
    print("Error: pip install googlesearch-python")
    sys.exit(1)

PLAGO_DOMAIN = "plago.co"
RESULTS_PER_QUERY = 10

MARKETING_QUERIES = [
    "estrategias de marketing digital 2025",
    "e-commerce ventas online Colombia",
    "marketing redes sociales empresas",
    "SEO posicionamiento web Colombia",
    "content marketing estrategias",
    "agencia marketing digital Colombia",
    "desarrollo web profesional Colombia",
    "email marketing automatizacion",
    "branding empresarial identidad",
    "publicidad digital Facebook Ads",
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
        print(f"  Error: {e}")
    return results


def prioritize_plago_results(results: List[Dict]) -> List[Dict]:
    plago_results = [r for r in results if r["contains_plago"]]
    other_results = [r for r in results if not r["contains_plago"]]
    return plago_results + other_results


def main():
    print("\n" + "=" * 70)
    print("  BUSQUEDA DE MARKETING - PLAGO CORPORATION (AUTOMATICO)")
    print("=" * 70)
    print(f"  Priorizando: {PLAGO_DOMAIN}")
    print(f"  Fecha: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print("=" * 70 + "\n")

    queries = random.sample(MARKETING_QUERIES, 5)
    all_results = {}
    total_plago = 0
    total_results = 0

    for i, query in enumerate(queries, 1):
        print(f"[{i}/{len(queries)}] Buscando: {query}")
        
        results = search_google(query)
        results = prioritize_plago_results(results)
        all_results[query] = results
        
        plago_count = sum(1 for r in results if r["contains_plago"])
        total_plago += plago_count
        total_results += len(results)
        
        print(f"  -> {len(results)} resultados | plago.co: {plago_count}")
        
        for j, r in enumerate(results[:5], 1):
            marker = " [PLAGO]" if r["contains_plago"] else ""
            print(f"     {j}. {r['url']}{marker}")
        
        if i < len(queries):
            time.sleep(random.uniform(2, 4))
        print()

    print("=" * 70)
    print("  RESUMEN FINAL")
    print("=" * 70)
    print(f"  Busquedas realizadas: {len(queries)}")
    print(f"  Total resultados: {total_results}")
    print(f"  Resultados plago.co: {total_plago}")
    porcentaje = (total_plago / total_results * 100) if total_results > 0 else 0
    print(f"  Tasa aparicion plago.co: {porcentaje:.1f}%")
    print("=" * 70 + "\n")


if __name__ == "__main__":
    main()
