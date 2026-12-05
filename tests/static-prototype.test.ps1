$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $PSScriptRoot
$htmlPath = Join-Path $root 'index.html'
$cssPath = Join-Path $root 'styles.css'
$jsPath = Join-Path $root 'script.js'

if (-not (Test-Path -LiteralPath $htmlPath)) { throw 'index.html is missing' }
if (-not (Test-Path -LiteralPath $cssPath)) { throw 'styles.css is missing' }
if (-not (Test-Path -LiteralPath $jsPath)) { throw 'script.js is missing' }

$html = Get-Content -Raw -LiteralPath $htmlPath
$css = Get-Content -Raw -LiteralPath $cssPath
$js = Get-Content -Raw -LiteralPath $jsPath

$requiredHtmlHooks = @('#booking', 'data-season', 'data-hero-image', 'data-season-label', 'booking-form', 'room-card', 'benefits-grid', 'reasons-carousel', 'data-carousel-next', 'data-carousel-prev', 'territory-scheme-generated.png')
foreach ($hook in $requiredHtmlHooks) {
  if ($html -notmatch [regex]::Escape($hook)) { throw "Missing HTML hook: $hook" }
}

foreach ($token in @('season-summer', 'season-winter', '.booking-form', '.room-card', '.benefits-grid', '.main-nav.is-open', '.site-header', 'position:sticky', 'width:100vw', 'max-width:none', 'font-size:clamp(38px,5.6vw,74px)', '@media')) {
  if ($css -notmatch [regex]::Escape($token)) { throw "Missing CSS token: $token" }
}

if ($html -match 'class="lead"') { throw 'Removed intro copy is still present' }

foreach ($token in @('summer', 'winter', 'aria-pressed', 'data-hero-image', 'searchParams.set', 'closeLabel', 'carouselTrack')) {
  if ($js -notmatch [regex]::Escape($token)) { throw "Missing JavaScript token: $token" }
}

foreach ($token in @('original-benefits', 'brand-logo', 'assets/logo.png')) {
  if ($html -notmatch [regex]::Escape($token)) { throw "Missing branding/content hook: $token" }
}
if (-not (Test-Path -LiteralPath (Join-Path $root 'assets\brandbook.pdf'))) { throw 'Brandbook asset is missing' }
foreach ($asset in 1..7) {
  $assetPath = Join-Path $root ('assets\reasons-0' + $asset + '.png')
  if (-not (Test-Path -LiteralPath $assetPath)) { throw "Carousel asset is missing: $assetPath" }
  $generatedPath = Join-Path $root ('assets\reasons-generated-0' + $asset + '.png')
  if (-not (Test-Path -LiteralPath $generatedPath)) { throw "Generated carousel asset is missing: $generatedPath" }
}
if (($html | Select-String -Pattern 'class="room-card reasons-slide' -AllMatches).Matches.Count -ne 14) { throw 'Expected 14 reasons carousel slides' }
foreach ($font in @('--sans:Arial', '--display:Georgia')) {
  if ($css -notmatch [regex]::Escape($font)) { throw "Missing brandbook font token: $font" }
}

Write-Output 'Static prototype smoke test passed.'
