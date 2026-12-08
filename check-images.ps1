Add-Type -AssemblyName System.Drawing
Get-ChildItem 'c:/Users/venuc/Desktop/My work/AI Interview/mtb website/public/images/solutions/*.png' | ForEach-Object {
    $img = [System.Drawing.Image]::FromFile($_.FullName)
    Write-Host "$($_.Name): $($img.Width)x$($img.Height) px, $([math]::Round($_.Length/1MB, 2)) MB"
    $img.Dispose()
}
Get-ChildItem 'c:/Users/venuc/Desktop/My work/AI Interview/mtb website/public/images/hero-elevator-lobby.png' | ForEach-Object {
    $img = [System.Drawing.Image]::FromFile($_.FullName)
    Write-Host "$($_.Name): $($img.Width)x$($img.Height) px, $([math]::Round($_.Length/1MB, 2)) MB"
    $img.Dispose()
}
