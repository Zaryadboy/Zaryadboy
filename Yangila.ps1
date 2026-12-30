$ErrorActionPreference='Stop'
$yangi=Split-Path -Parent $MyInvocation.MyCommand.Path
$eski=$null
$run=Get-ItemProperty 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run'
foreach($p in $run.PSObject.Properties){ if("$($p.Value)" -match '"?([^"]*[^"\\])\\node_modules\\electron\\dist\\electron\.exe'){ $r=$Matches[1]; if((Test-Path "$r\package.json") -and ((Get-Content "$r\package.json" -Raw) -match '"name":\s*"zaryadboy"')){ $eski=$r } } }
if(-not $eski){ if(Test-Path "$yangi\node_modules\electron\dist\electron.exe"){$eski=$yangi}else{ Write-Host "O'rnatilgan Zaryadboy topilmadi. Shu papkadagi Ornatish.bat ni bosing."; exit 1 } }
Write-Host "Zaryadboy shu yerda: $eski"
Get-Process electron -ErrorAction SilentlyContinue | Where-Object { $_.Path -eq "$eski\node_modules\electron\dist\electron.exe" } | Stop-Process -Force
Start-Sleep 1
if($eski -ne $yangi){ foreach($d in 'src','ui'){ Copy-Item "$yangi\$d\*" "$eski\$d" -Recurse -Force }; Copy-Item "$yangi\Zaryadboy.vbs" $eski -Force }
Start-Process wscript.exe -ArgumentList "`"$eski\Zaryadboy.vbs`""
Write-Host "Yangilandi! Kalitlaringiz joyida qoldi."
