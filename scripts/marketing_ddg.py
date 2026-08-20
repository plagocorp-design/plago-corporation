#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script de busqueda de marketing - DuckDuckGo
"""

import sys
import io
import time
import random
from datetime import datetime
from typing import List, Dict

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

try:
    from duckduckgo_search import DDGS
except ImportError:
    print("Instalando duckduckgo_search...")
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "duckduckgo_search"])
    from duckduckgo_search import DDGS

PLAGO_DOMAIN = "plago.co"

MARKETING_QUERIES = [
    "estrategias marketing digital 2025 Colombia",
    "e-commerce ventas online Colombia",
    "marketing redes sociales empresas Colombia",
    "SEO posicionamiento web Colombia",
    "agencia marketing digital Colombia",
    "desarrollo web profesional Colombia",
    "email marketing automatizacion Colombia",
    "branding empresarial Colombia",
    "publicidad digital Facebook Ads Colombia",
    "content marketing estrategias Colombia",
]


def search_ddg(query: str, num_results: int = 10) -> List[Dict]:
    results = []
    try:
        with DDGS() as ddgs:
            for r in ddgs.text(query, region="es-es", max_results=num_results):
                url = r.get("href", "")
                results.append({
                    "url": url,
                    "title": r.get("title", ""),
                    "contains_plago": PLAGO_DOMAIN in url.lower(),
                    "query": query
                })
    except Exception as e:
        print(f"  Error: {e}")
    return results


def main():
    print("\n" + "=" * 70)
    print("  BUSQUEDA DE MARKETING - PLAGO CORPORATION (DuckDuckGo)")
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
        
        results = search_ddg(query)
        
        plago_results = [r for r in results if r["contains_plago"]]
        other_results = [r for r in results if not r["contains_plago"]]
        results = plago_results + other_results
        
        all_results[query] = results
        
        plago_count = len(plago_results)
        total_plago += plago_count
        total_results += len(results)
        
        print(f"  -> {len(results)} resultados | plago.co: {plago_count}")
        
        for j, r in enumerate(results[:5], 1):
            marker = " [PLAGO]" if r["contains_plago"] else ""
            print(f"     {j}. {r['url'][:80]}{marker}")
        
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
