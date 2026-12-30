$ErrorActionPreference='Stop'
$src=Split-Path -Parent $MyInvocation.MyCommand.Path
$holat=Join-Path $src 'zaxira-holat.txt'
function Yoz($s){ Write-Host $s; Add-Content -LiteralPath $holat -Value ("{0:yyyy-MM-dd HH:mm:ss} {1}" -f (Get-Date),$s) -Encoding UTF8 }
Set-Content -LiteralPath $holat -Value '' -Encoding UTF8
function Fleshka { @(if($env:ZB_SINOV){ [pscustomobject]@{DeviceID=$env:ZB_SINOV;FreeSpace=5GB;VolumeName='SINOV'} } else { Get-CimInstance Win32_LogicalDisk -Filter 'DriveType=2' | Where-Object { $_.FreeSpace -gt 0 } }) }
try{
  $f=@(Fleshka)
  if($f.Count -eq 0){ Write-Host "Fleshkani noutbukka tiqing, kutyapman (5 daqiqa)..." }
  for($i=0;$f.Count -eq 0 -and $i -lt 100;$i++){ Start-Sleep 3; $f=@(Fleshka) }
  if($f.Count -eq 0){ throw "Fleshka topilmadi." }
  if($f.Count -gt 1){ throw "Bir nechta fleshka ulangan. Bittasini qoldirib, qayta bosing." }
  $d=$f[0]
  Yoz "Fleshka: $($d.DeviceID) $($d.VolumeName), bo'sh joy: $([math]::Round($d.FreeSpace/1GB,1)) GB"
  $sep=[IO.Path]::DirectorySeparatorChar
  function Royxat { Get-ChildItem -LiteralPath $src -Force | Where-Object { $_.Name -ne 'node_modules' } | ForEach-Object { if($_.PSIsContainer){ Get-ChildItem -LiteralPath $_.FullName -Recurse -File -Force }else{ $_ } } | Where-Object { $r=$_.FullName.Substring($src.Length+1); $r -notmatch '^node_modules[\\/]' -and $r -notmatch '^[^\\/]+\.log$' -and $r -ne 'zaxira-holat.txt' } }
  $l=@(Royxat); $hajm=($l | Measure-Object Length -Sum).Sum
  if($d.FreeSpace -lt $hajm+50MB){ throw "Fleshkada joy yetmaydi. Kerak: $([math]::Round($hajm/1MB)) MB." }
  $asos="$($d.DeviceID)$sep"+'Zaryadboy-zaxira'; $dst=Join-Path $asos 'Zaryadboy'
  New-Item -ItemType Directory -Force -Path $dst | Out-Null
  Yoz "$($l.Count) ta fayl, $([math]::Round($hajm/1MB)) MB nusxalanmoqda. Fleshkani sug'urmang!"
  $n=0;$xato=@()
  foreach($x in $l){
    $r=$x.FullName.Substring($src.Length+1); $t=Join-Path $dst $r; $ok=$false
    New-Item -ItemType Directory -Force -Path ([IO.Path]::GetDirectoryName($t)) | Out-Null
    for($u=0;$u -lt 3 -and -not $ok;$u++){ try{ [IO.File]::Copy($x.FullName,$t,$true); $ok=(Get-FileHash -LiteralPath $x.FullName).Hash -eq (Get-FileHash -LiteralPath $t).Hash }catch{ Start-Sleep 1 } }
    if(-not $ok){ $xato+=$r }
    $n++; if($n % 20 -eq 0){ Write-Host "  $n / $($l.Count)" }
  }
  foreach($q in 'Qaytarish.bat','Qaytarish.ps1'){ [IO.File]::Copy((Join-Path $src $q),(Join-Path $asos $q),$true) }
  if($xato.Count){ throw "Bu fayllar ko'chmadi: $($xato -join ', ')" }
  if(-not (Test-Path -LiteralPath (Join-Path $dst '.env'))){ throw "Kalitlar fayli (.env) nusxada yo'q." }
  Yoz "TAYYOR: $n ta fayl nusxalandi va solishtirildi. Kalitlar ham bor."
  Write-Host "Endi fleshkani 'Xavfsiz chiqarish' orqali oling."
}catch{ Yoz "XATO: $($_.Exception.Message)"; exit 1 }
