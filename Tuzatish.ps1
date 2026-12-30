$ErrorActionPreference='Stop'
$men=Split-Path -Parent $MyInvocation.MyCommand.Path
$runKey='HKCU:\Software\Microsoft\Windows\CurrentVersion\Run'
$quyruq='\node_modules\electron\dist\electron.exe'
function Zb($r){ ($r) -and (Test-Path "$r\package.json") -and ((Get-Content "$r\package.json" -Raw) -match '"name":\s*"zaryadboy"') }
$joylar=@()
$jar=@(Get-CimInstance Win32_Process -Filter "Name='electron.exe'")
foreach($p in $jar){ $e="$($p.ExecutablePath)"; if($e.EndsWith($quyruq,'OrdinalIgnoreCase')){ $joylar+=$e.Substring(0,$e.Length-$quyruq.Length) } }
$run=Get-ItemProperty $runKey -ErrorAction SilentlyContinue
if($run){ foreach($p in $run.PSObject.Properties){ if("$($p.Value)" -match '"?([A-Za-z]:\\[^"]*?)\\node_modules\\electron\\dist\\electron\.exe'){ $r=$Matches[1]; if(Zb $r){ $joylar+=$r; if($r -ne $men){ Remove-ItemProperty $runKey -Name $p.Name } } } } }
$joylar=@($joylar | Select-Object -Unique | Where-Object { Zb $_ })
Write-Host "1/4 Eski Zaryadboy yopilmoqda..."
foreach($p in $jar){ foreach($r in $joylar){ if("$($p.ExecutablePath)" -eq "$r$quyruq"){ Stop-Process -Id $p.ProcessId -Force -ErrorAction SilentlyContinue } } }
Start-Sleep 2
Write-Host "2/4 Kalitlar va fayllar ko'chirilmoqda..."
foreach($r in $joylar){ if($r -eq $men){ continue }
  Write-Host "   Topildi: $r"
  $bor=(Test-Path "$men\.env") -and ((Get-Content "$men\.env" -Raw) -match '(?m)^GEMINI_API_KEY=\S')
  if((-not $bor) -and (Test-Path "$r\.env")){ Copy-Item "$r\.env" "$men\.env" -Force }
  if((-not (Test-Path "$men$quyruq")) -and (Test-Path "$r$quyruq")){ Copy-Item "$r\node_modules" "$men\node_modules" -Recurse -Force }
  if((-not (Test-Path "$men\model\model.tar.gz")) -and (Test-Path "$r\model\model.tar.gz")){ New-Item -ItemType Directory "$men\model" -Force | Out-Null; Copy-Item "$r\model\model.tar.gz" "$men\model\model.tar.gz" } }
Set-Location $men
Write-Host "3/4 Yetishmagan qismlar tekshirilmoqda..."
if(-not (Test-Path "$men$quyruq")){ if(-not (Get-Command node -ErrorAction SilentlyContinue)){ Write-Host "Node.js topilmadi: https://nodejs.org"; exit 1 }; & npm.cmd install --no-audit --no-fund; if($LASTEXITCODE -ne 0){ Write-Host "O'rnatishda xato chiqdi."; exit 1 } }
if(-not (Test-Path "$men\model\model.tar.gz")){ & node "$men\src\setup.js" }
Write-Host "4/4 Zaryadboy yoqilmoqda..."
Start-Process wscript.exe -ArgumentList "`"$men\Zaryadboy.vbs`""
Write-Host ""
Write-Host "Tayyor! Zaryadboy endi shu yerda yashaydi: $men"
