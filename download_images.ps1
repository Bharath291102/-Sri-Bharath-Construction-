# PowerShell script to download brand images
# Run this script: .\download_images.ps1

$outputDir = "assets\images\brands"
New-Item -ItemType Directory -Force -Path $outputDir | Out-Null

# Image URLs mapping
$imageUrls = @{
    # Cement Brands
    'ultratech-cement.png' = 'https://logos-world.net/wp-content/uploads/2021/02/UltraTech-Cement-Logo.png'
    'ambuja-cement.png' = 'https://logos-world.net/wp-content/uploads/2021/02/Ambuja-Cement-Logo.png'
    'acc-cement.png' = 'https://logos-world.net/wp-content/uploads/2021/02/ACC-Logo.png'
    'shree-cement.png' = 'https://logos-world.net/wp-content/uploads/2021/02/Shree-Cement-Logo.png'
    'dalmia-cement.png' = 'https://logos-world.net/wp-content/uploads/2021/02/Dalmia-Cement-Logo.png'
    'ramco-cement.png' = 'https://logos-world.net/wp-content/uploads/2021/02/Ramco-Cement-Logo.png'
    'jsw-cement.png' = 'https://logos-world.net/wp-content/uploads/2021/02/JSW-Cement-Logo.png'
    
    # Steel Brands
    'tata-tmt.png' = 'https://logos-world.net/wp-content/uploads/2020/04/Tata-Logo.png'
    'jsw-steel.png' = 'https://logos-world.net/wp-content/uploads/2021/02/JSW-Steel-Logo.png'
    'sail-tmt.png' = 'https://logos-world.net/wp-content/uploads/2021/02/SAIL-Logo.png'
    'kamdhenu-tmt.png' = 'https://logos-world.net/wp-content/uploads/2021/02/Kamdhenu-Logo.png'
    'shyam-steel.png' = 'https://logos-world.net/wp-content/uploads/2021/02/Shyam-Steel-Logo.png'
    'jindal-steel.png' = 'https://logos-world.net/wp-content/uploads/2021/02/Jindal-Steel-Logo.png'
    
    # Wiring Brands
    'polycab-wires.png' = 'https://logos-world.net/wp-content/uploads/2021/02/Polycab-Logo.png'
    'havells-wires.png' = 'https://logos-world.net/wp-content/uploads/2021/02/Havells-Logo.png'
    'finolex-wires.png' = 'https://logos-world.net/wp-content/uploads/2021/02/Finolex-Logo.png'
    'anchor-wires.png' = 'https://logos-world.net/wp-content/uploads/2021/02/Anchor-Logo.png'
    'rr-kabel.png' = 'https://logos-world.net/wp-content/uploads/2021/02/RR-Kabel-Logo.png'
    'vguard-wires.png' = 'https://logos-world.net/wp-content/uploads/2021/02/V-Guard-Logo.png'
    
    # Plumbing Brands
    'finolex-pipes.png' = 'https://logos-world.net/wp-content/uploads/2021/02/Finolex-Logo.png'
    'astral-pipes.png' = 'https://logos-world.net/wp-content/uploads/2021/02/Astral-Logo.png'
    'supreme-pipes.png' = 'https://logos-world.net/wp-content/uploads/2021/02/Supreme-Logo.png'
    'prince-pipes.png' = 'https://logos-world.net/wp-content/uploads/2021/02/Prince-Logo.png'
    'ashirvad-pipes.png' = 'https://logos-world.net/wp-content/uploads/2021/02/Ashirvad-Logo.png'
    
    # Putty Brands
    'asian-paints-putty.png' = 'https://logos-world.net/wp-content/uploads/2021/02/Asian-Paints-Logo.png'
    'berger-putty.png' = 'https://logos-world.net/wp-content/uploads/2021/02/Berger-Paints-Logo.png'
    'nerolac-putty.png' = 'https://logos-world.net/wp-content/uploads/2021/02/Nerolac-Logo.png'
    'indigo-paints-putty.png' = 'https://logos-world.net/wp-content/uploads/2021/02/Indigo-Paints-Logo.png'
    
    # Paint Brands
    'asian-paints.png' = 'https://logos-world.net/wp-content/uploads/2021/02/Asian-Paints-Logo.png'
    'berger-paints.png' = 'https://logos-world.net/wp-content/uploads/2021/02/Berger-Paints-Logo.png'
    'nerolac-paints.png' = 'https://logos-world.net/wp-content/uploads/2021/02/Nerolac-Logo.png'
    'indigo-paints.png' = 'https://logos-world.net/wp-content/uploads/2021/02/Indigo-Paints-Logo.png'
    'dulux-paints.png' = 'https://logos-world.net/wp-content/uploads/2021/02/Dulux-Logo.png'
    
    # Door Brands
    'century-doors.png' = 'https://logos-world.net/wp-content/uploads/2021/02/Century-Logo.png'
    'greenply-doors.png' = 'https://logos-world.net/wp-content/uploads/2021/02/Greenply-Logo.png'
    'merino-doors.png' = 'https://logos-world.net/wp-content/uploads/2021/02/Merino-Logo.png'
    'godrej-doors.png' = 'https://logos-world.net/wp-content/uploads/2021/02/Godrej-Logo.png'
}

Write-Host "Downloading images to $outputDir...`n" -ForegroundColor Cyan

$successCount = 0
$failedCount = 0

foreach ($filename in $imageUrls.Keys) {
    $url = $imageUrls[$filename]
    $filepath = Join-Path $outputDir $filename
    
    try {
        Write-Host "Downloading $filename... " -NoNewline
        
        # Use WebClient which sometimes works better for downloads
        $webClient = New-Object System.Net.WebClient
        $webClient.Headers.Add('User-Agent', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36')
        $webClient.DownloadFile($url, $filepath)
        $webClient.Dispose()
        
        if (Test-Path $filepath) {
            $fileSize = (Get-Item $filepath).Length / 1KB
            $fileSizeRounded = [math]::Round($fileSize, 1)
            Write-Host "[OK] ($fileSizeRounded KB)" -ForegroundColor Green
            $successCount++
        } else {
            Write-Host "[FAILED]: File not created" -ForegroundColor Red
            $failedCount++
        }
        Start-Sleep -Milliseconds 300  # Small delay between downloads
    }
    catch {
        Write-Host "[FAILED]: $($_.Exception.Message)" -ForegroundColor Red
        $failedCount++
    }
}

Write-Host ""
Write-Host ("="*50) -ForegroundColor Cyan
Write-Host "Download complete!" -ForegroundColor Green
Write-Host "Successfully downloaded: $successCount images" -ForegroundColor Green
Write-Host "Failed: $failedCount images" -ForegroundColor $(if ($failedCount -gt 0) { "Red" } else { "Green" })
Write-Host "`nNote: Brick and window product images need to be downloaded manually" -ForegroundColor Yellow

