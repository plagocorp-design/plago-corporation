#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Automatizador de búsquedas - plago.co
Ejecuta búsquedas en Google de forma automática.

IMPORTANTE: Instalar dependencias primero:
pip install playwright
playwright install chromium
"""

import sys
import io
import random
import time
import os
from datetime import datetime

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

# Intentar importar playwright
try:
    from playwright.sync_api import sync_playwright
except ImportError:
    print("Instalando playwright...")
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "playwright"])
    subprocess.check_call([sys.executable, "-m", "playwright", "install", "chromium"])
    from playwright.sync_api import sync_playwright


# ============================================
# CONFIGURACIÓN
# ============================================
ARCHIVO_BUSQUEDAS = "busquedas_plago.txt"
URL_GOOGLE = "https://www.google.com/search?q={}&hl=es&gl=co"
MAX_BUSQUEDAS = 50  # Máximo por sesión para evitar bloqueos
DELAY_MIN = 5       # Segundos mínimos entre búsquedas
DELAY_MAX = 15      # Segundos máximos entre búsquedas
CLICK_EN_RESULTADO = True  # Hacer clic en resultado de plago.co si aparece


def cargar_busquedas(archivo):
    """Carga las búsquedas desde el archivo"""
    if not os.path.exists(archivo):
        print(f"[ERROR] No se encontró {archivo}")
        print("Ejecuta primero: python generar_busquedas.py")
        sys.exit(1)
    
    with open(archivo, "r", encoding="utf-8") as f:
        busquedas = [line.strip() for line in f if line.strip()]
    
    return busquedas


def ejecutar_busqueda(page, busqueda, num, total):
    """Ejecuta una búsqueda individual en Google"""
    print(f"\n[{num}/{total}] Buscando: {busqueda}")
    
    try:
        # Ir a Google
        url = URL_GOOGLE.format(busqueda.replace(" ", "+"))
        page.goto(url, wait_until="domcontentloaded", timeout=30000)
        
        # Esperar a que cargue
        time.sleep(random.uniform(2, 4))
        
        # Buscar resultado de plago.co
        if CLICK_EN_RESULTADO:
            try:
                # Buscar enlaces que contengan plago.co
                links = page.query_selector_all("a")
                for link in links:
                    href = link.get_attribute("href") or ""
                    if "plago.co" in href.lower() or "plago corporation" in href.lower():
                        print(f"  [!] Encontrado plago.co - Haciendo clic...")
                        link.click()
                        time.sleep(random.uniform(3, 6))
                        
                        # Volver a Google para continuar
                        page.go_back()
                        time.sleep(random.uniform(2, 4))
                        break
            except Exception as e:
                print(f"  [!] No se pudo hacer clic: {e}")
        
        # Simular comportamiento humano
        page.mouse.move(random.randint(100, 800), random.randint(100, 600))
        time.sleep(random.uniform(1, 3))
        
        print(f"  [OK] Completada")
        return True
        
    except Exception as e:
        print(f"  [ERROR] {e}")
        return False


def main():
    print(f"\n{'='*60}")
    print(f"  AUTOMATIZADOR DE BÚSQUEDAS - plago.co")
    print(f"{'='*60}")
    print(f"  Fecha: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print(f"  Max por sesión: {MAX_BUSQUEDAS}")
    print(f"  Delay: {DELAY_MIN}-{DELAY_MAX} segundos")
    print(f"{'='*60}\n")
    
    # Cargar búsquedas
    busquedas = cargar_busquedas(ARCHIVO_BUSQUEDAS)
    print(f"  [OK] {len(busquedas)} búsquedas disponibles\n")
    
    # Mezclar aleatoriamente
    random.shuffle(busquedas)
    
    # Seleccionar cantidad a ejecutar
    cantidad = min(MAX_BUSQUEDAS, len(busquedas))
    print(f"  Se ejecutarán {cantidad} búsquedas de esta sesión\n")
    
    input("  Presiona ENTER para iniciar...")
    
    # Iniciar navegador
    with sync_playwright() as p:
        browser = p.chromium.launch(
            headless=False,  # False = mostrar navegador
            args=[
                "--disable-blink-features=AutomationControlled",
                "--no-sandbox",
            ]
        )
        
        context = browser.new_context(
            viewport={"width": 1366, "height": 768},
            user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
            locale="es-CO",
        )
        
        # Inyectar script anti-detección
        context.add_init_script("""
            Object.defineProperty(navigator, 'webdriver', {get: () => undefined});
        """)
        
        page = context.new_page()
        
        exitosas = 0
        fallidas = 0
        
        for i, busqueda in enumerate(busquedas[:cantidad], 1):
            if ejecutar_busqueda(page, busqueda, i, cantidad):
                exitosas += 1
            else:
                fallidas += 1
            
            # Delay aleatorio
            if i < cantidad:
                delay = random.uniform(DELAY_MIN, DELAY_MAX)
                print(f"  Esperando {delay:.1f} segundos...")
                time.sleep(delay)
        
        browser.close()
    
    # Resumen
    print(f"\n{'='*60}")
    print(f"  RESUMEN DE LA SESIÓN")
    print(f"{'='*60}")
    print(f"  Exitosas: {exitosas}")
    print(f"  Fallidas: {fallidas}")
    print(f"  Total: {cantidad}")
    print(f"{'='*60}\n")
    
    # Guardar log
    with open("log_busquedas.txt", "a", encoding="utf-8") as f:
        f.write(f"\n--- Sesión: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')} ---\n")
        f.write(f"Exitosas: {exitosas} | Fallidas: {fallidas} | Total: {cantidad}\n")


if __name__ == "__main__":
    main()
