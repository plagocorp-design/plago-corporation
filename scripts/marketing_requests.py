#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script de busqueda de marketing - version con requests
"""

import sys
import io
import time
import random
import re
from datetime import datetime
from typing import List, Dict
from urllib.parse import quote_plus

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

try:
    import requests
    from bs4 import BeautifulSoup
except ImportError:
    print("Instalando dependencias...")
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "requests", "beautifulsoup4"])
    import requests
    from bs4 import BeautifulSoup

PLAGO_DOMAIN = "plago.co"

MARKETING_QUERIES = [
    "estrategias marketing digital 2025",
    "e-commerce ventas online Colombia",
    "marketing redes sociales empresas",
    "SEO posicionamiento web Colombia",
    "agencia marketing digital Colombia",
    "desarrollo web profesional Colombia",
    "email marketing automatizacion",
    "branding empresarial",
    "publicidad digital Facebook Ads",
    "content marketing estrategias",
]


def search_google(query: str, num_results: int = 10) -> List[Dict]:
    results = []
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept-Language": "es-ES,es;q=0.9",
    }
    
    try:
        url = f"https://www.google.com/search?q={quote_plus(query)}&hl=es&num={num_results}"
        response = requests.get(url, headers=headers, timeout=10)
        response.raise_for_status()
        
        soup = BeautifulSoup(response.text, "html.parser")
        
        for g in soup.find_all("div", class_="g"):
            anchors = g.find_all("a")
            if anchors:
                link = anchors[0].get("href", "")
                if link and link.startswith("http"):
                    results.append({
                        "url": link,
                        "contains_plago": PLAGO_DOMAIN in link.lower(),
                        "query": query
                    })
        
        if not results:
            for a in soup.find_all("a", href=True):
                href = a["href"]
                if href.startswith("/url?q="):
                    url_match = re.search(r'/url\?q=(https?://[^&]+)', href)
                    if url_match:
                        real_url = url_match.group(1)
                        if "google" not in real_url:
                            results.append({
                                "url": real_url,
                                "contains_plago": PLAGO_DOMAIN in real_url.lower(),
                                "query": query
                            })
        
        results = results[:num_results]
        
    except Exception as e:
        print(f"  Error: {e}")
    
    return results


def main():
    print("\n" + "=" * 70)
    print("  BUSQUEDA DE MARKETING - PLAGO CORPORATION")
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
            time.sleep(random.uniform(3, 6))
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
