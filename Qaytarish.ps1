$ErrorActionPreference='Stop'
try{
  $asos=Split-Path -Parent $MyInvocation.MyCommand.Path; $src=Join-Path $asos 'Zaryadboy'
  if(-not (Test-Path -LiteralPath (Join-Path $src 'package.json'))){ throw "Bu faylni fleshkadagi Zaryadboy-zaxira papkasidan oching." }
  $hujjat=if($env:ZB_HUJJAT){$env:ZB_HUJJAT}else{[Environment]::GetFolderPath('MyDocuments')}
  $dst=Join-Path $hujjat 'Zaryadboy'
  if(Test-Path -LiteralPath $dst){ throw "$dst allaqachon bor. Ustidan yozmayman. Avval uning nomini o'zgartiring." }
  Write-Host "Zaryadboy qaytarilmoqda: $dst"
  $vaqt="$dst.yarim"; if(Test-Path -LiteralPath $vaqt){ Remove-Item -LiteralPath $vaqt -Recurse -Force }
  Copy-Item -LiteralPath $src -Destination $vaqt -Recurse -Force
  Rename-Item -LiteralPath $vaqt -NewName 'Zaryadboy'
  if($env:ZB_HUJJAT){ Write-Host 'SINOV TAMOM'; exit 0 }
  if(-not (Get-Command node -ErrorAction SilentlyContinue)){
    Write-Host "Node.js yo'q, o'rnatyapman. Windows ruxsat so'rasa, Ha ni bosing."
    if(Get-Command winget -ErrorAction SilentlyContinue){ & winget install -e --id OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements | Out-Host }
    $env:Path=[Environment]::GetEnvironmentVariable('Path','Machine')+';'+[Environment]::GetEnvironmentVariable('Path','User')
    if(-not (Get-Command node -ErrorAction SilentlyContinue)){ throw "Node.js o'rnatilmadi. https://nodejs.org dan LTS versiyasini o'rnating, keyin $dst ichidagi Ornatish.bat ni bosing." }
  }
  & cmd /c "`"$dst\Ornatish.bat`""
}catch{ Write-Host "XATO: $($_.Exception.Message)"; exit 1 }
