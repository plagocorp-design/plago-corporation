# Script de búsqueda de marketing para Plago Corporation (PowerShell)
# Versión simplificada sin dependencias externas

param(
    [string]$Query = "",
    [int]$MaxResults = 10
)

# Configuración
$PlagoDomain = "plago.co"

# Consultas de marketing predefinidas
$MarketingQueries = @(
    "estrategias marketing digital 2025",
    "e-commerce ventas online Colombia",
    "marketing redes sociales empresas",
    "SEO posicionamiento web Colombia",
    "content marketing estrategias",
    "email marketing automatización",
    "agencia marketing digital Colombia",
    "desarrollo web profesional Colombia",
    "branding empresarial identidad",
    "publicidad digital Facebook Ads"
)

function Search-Marketing {
    param(
        [string]$SearchQuery,
        [int]$Results = $MaxResults
    )
    
    Write-Host "`n🔍 Buscando: $SearchQuery" -ForegroundColor Cyan
    Write-Host ("-" * 60) -ForegroundColor DarkGray
    
    # Codificar la consulta para URL
    $encodedQuery = [System.Web.HttpUtility]::UrlEncode($SearchQuery)
    
    # Construir URL de búsqueda de Google
    $searchUrl = "https://www.google.com/search?q=$encodedQuery&hl=es&num=$Results"
    
    try {
        # Realizar petición HTTP
        $headers = @{
            "User-Agent" = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
        }
        $response = Invoke-WebRequest -Uri $searchUrl -Headers $headers -UseBasicParsing
        
        # Extraer enlaces (simplificado)
        $links = $response.Links | Where-Object { 
            $_.href -match "^http" -and 
            $_.href -notmatch "google" -and
            $_.href -notmatch "youtube.com/results"
        } | Select-Object -First $Results
        
        $count = 0
        foreach ($link in $links) {
            $count++
            $url = $link.href
            $containsPlago = $url -like "*$PlagoDomain*"
            
            if ($containsPlago) {
                Write-Host "  ⭐ $count. $url" -ForegroundColor Green
            } else {
                Write-Host "     $count. $url" -ForegroundColor White
            }
        }
        
        if ($count -eq 0) {
            Write-Host "  No se encontraron resultados." -ForegroundColor Yellow
        }
        
        return $count
    }
    catch {
        Write-Host "  Error: $($_.Exception.Message)" -ForegroundColor Red
        return 0
    }
}

# Agregar tipo para URL encoding
Add-Type -AssemblyName System.Web

Write-Host "`n" -NoNewline
Write-Host "=" * 60 -ForegroundColor Magenta
Write-Host "  SCRIPT DE BÚSQUEDA DE MARKETING - PLAGO CORPORATION" -ForegroundColor Magenta
Write-Host "=" * 60 -ForegroundColor Magenta
Write-Host "  Priorizando: $PlagoDomain" -ForegroundColor Cyan
Write-Host "=" * 60 -ForegroundColor Magenta

$totalResults = 0
$plagoResults = 0

if ($Query) {
    # Búsqueda personalizada
    $results = Search-Marketing -SearchQuery $Query
    $totalResults += $results
} else {
    # Búsquedas predefinidas
    Write-Host "`n📋 Consultas disponibles:" -ForegroundColor Yellow
    for ($i = 0; $i -lt $MarketingQueries.Count; $i++) {
        Write-Host "  $($i + 1). $($MarketingQueries[$i])"
    }
    Write-Host "  0. Buscar todas"
    Write-Host ""
    
    $selection = Read-Host "Selecciona una opción (1-$($MarketingQueries.Count) o 0 para todas)"
    
    if ($selection -eq "0") {
        $queriesToRun = $MarketingQueries
    } elseif ($selection -match "^\d+$" -and [int]$selection -ge 1 -and [int]$selection -le $MarketingQueries.Count) {
        $queriesToRun = @($MarketingQueries[[int]$selection - 1])
    } else {
        Write-Host "Opción no válida. Usando búsqueda rápida..." -ForegroundColor Yellow
        $queriesToRun = $MarketingQueries | Get-Random -Count 3
    }
    
    foreach ($query in $queriesToRun) {
        $results = Search-Marketing -SearchQuery $query
        $totalResults += $results
        
        # Pausa entre búsquedas
        Start-Sleep -Seconds (Get-Random -Minimum 2 -Maximum 5)
    }
}

Write-Host "`n" -NoNewline
Write-Host "=" * 60 -ForegroundColor Magenta
Write-Host "  RESUMEN" -ForegroundColor Magenta
Write-Host "=" * 60 -ForegroundColor Magenta
Write-Host "  Total de resultados: $totalResults" -ForegroundColor White
Write-Host "=" * 60 -ForegroundColor Magenta
Write-Host "`n✨ ¡Completado!`n" -ForegroundColor Green
