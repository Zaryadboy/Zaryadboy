# Oynadagi tugma va maydonlarni nomi bilan topadi (Windows UI Automation). Ekran rasmi kerak emas
$ErrorActionPreference='Stop'
try{[Console]::InputEncoding=[Text.Encoding]::UTF8;[Console]::OutputEncoding=New-Object Text.UTF8Encoding $false}catch{}
if($args -contains '-tekshir'){ 'ok'; exit }
Add-Type -AssemblyName UIAutomationClient,UIAutomationTypes
Add-Type -TypeDefinition @'
using System;using System.Runtime.InteropServices;
public static class ZU{
 [DllImport("user32.dll")]public static extern bool SetProcessDPIAware();
 [DllImport("user32.dll")]public static extern IntPtr GetForegroundWindow();
 [DllImport("user32.dll")]public static extern int GetSystemMetrics(int i);}
'@
[void][ZU]::SetProcessDPIAware()
$A=[System.Windows.Automation.AutomationElement]; $CT=[System.Windows.Automation.ControlType]
$turlar=[ordered]@{Button='tugma';SplitButton='tugma';Hyperlink='havola';Edit='maydon';Document='matn';ComboBox='tanlov';CheckBox='belgi';RadioButton='belgi';MenuItem='menyu';TabItem='tab';ListItem='qator';TreeItem='qator';DataItem='qator'}
$conds=[System.Windows.Automation.Condition[]]@($turlar.Keys | ForEach-Object { New-Object System.Windows.Automation.PropertyCondition ($A::ControlTypeProperty),($CT.GetField($_).GetValue($null)) })
$tur=New-Object System.Windows.Automation.OrCondition (,$conds)
$kor=New-Object System.Windows.Automation.AndCondition (,[System.Windows.Automation.Condition[]]@($tur,(New-Object System.Windows.Automation.PropertyCondition ($A::IsOffscreenProperty),$false),(New-Object System.Windows.Automation.PropertyCondition ($A::IsEnabledProperty),$true)))
$script:el=@(); $script:oyna=[IntPtr]::Zero
function Olish($e,$p){ $o=$null; if($e.TryGetCurrentPattern($p,[ref]$o)){$o}else{$null} }
while($null -ne ($q=[Console]::In.ReadLine())){
  $r=@{id=0;ok=$true}
  try{ $c=$q | ConvertFrom-Json; $r.id=$c.id
    switch($c.op){
      'royxat'{
        $script:oyna=[ZU]::GetForegroundWindow(); $script:el=@(); $l=@()
        $cr=New-Object System.Windows.Automation.CacheRequest
        foreach($p in @($A::NameProperty,$A::ControlTypeProperty,$A::BoundingRectangleProperty,$A::IsPasswordProperty,$A::AutomationIdProperty,$A::HelpTextProperty)){ $cr.Add($p) }
        $root=$A::FromHandle($script:oyna); $r.oyna="$($root.Current.Name)"
        $s=$cr.Activate(); try{ $f=$root.FindAll([System.Windows.Automation.TreeScope]::Descendants,$kor) }finally{ $s.Dispose() }
        $ekW=[ZU]::GetSystemMetrics(0); $ekH=[ZU]::GetSystemMetrics(1); $k="$($c.q)".ToLower()
        foreach($e in $f){ if($l.Count -ge 140){break}
          $b=$e.Cached.BoundingRectangle; if($b.IsEmpty -or $b.Width -lt 4 -or $b.Height -lt 4){continue}
          $x=$b.X+$b.Width/2; $y=$b.Y+$b.Height/2; if($x -lt 0 -or $y -lt 0 -or $x -gt $ekW -or $y -gt $ekH){continue}
          $t=$turlar[($e.Cached.ControlType.ProgrammaticName -replace '^ControlType\.','')]; $n="$($e.Cached.Name)".Trim(); if(-not $n){$n="$($e.Cached.HelpText)".Trim()}
          if(-not $n -and $t -ne 'maydon' -and $t -ne 'matn'){continue}
          if($n.Length -gt 80){$n=$n.Substring(0,80)}; if($k -and -not $n.ToLower().Contains($k)){continue}
          $script:el+=$e; $l+=@{t=$t;n=$n;x=[int]($x*1000/$ekW);y=[int]($y*1000/$ekH);p=[bool]$e.Cached.IsPassword} }
        $r.list=$l }
      'bos'{
        $i=[int]$c.i-1; if($i -lt 0 -or $i -ge $script:el.Count){throw 'raqam-yoq'}
        if([ZU]::GetForegroundWindow() -ne $script:oyna){throw 'oyna-almashdi'}
        $e=$script:el[$i]; if("$($e.Current.Name)".Trim() -ne "$($e.Cached.Name)".Trim()){throw 'tugma-ozgardi'}
        $v=Olish $e ([System.Windows.Automation.InvokePattern]::Pattern)
        if($v){$v.Invoke();$r.usul='invoke'}else{
          $v=Olish $e ([System.Windows.Automation.TogglePattern]::Pattern); if($v){$v.Toggle();$r.usul='toggle'}else{
            $v=Olish $e ([System.Windows.Automation.SelectionItemPattern]::Pattern); if($v){$v.Select();$r.usul='select'}else{
              $v=Olish $e ([System.Windows.Automation.ExpandCollapsePattern]::Pattern); if($v -and "$($v.Current.ExpandCollapseState)" -eq 'Collapsed'){$v.Expand();$r.usul='expand'}else{$r.usul='sichqoncha'} } } } }
      'fokus'{
        $i=[int]$c.i-1; if($i -lt 0 -or $i -ge $script:el.Count){throw 'raqam-yoq'}
        if([ZU]::GetForegroundWindow() -ne $script:oyna){throw 'oyna-almashdi'}
        $e=$script:el[$i]; if($e.Current.IsPassword){throw 'parol'}
        $e.SetFocus(); $r.parol=[bool]$A::FocusedElement.Current.IsPassword }
      default{ throw 'op' }
    } }catch{ $r.ok=$false; $r.err="$($_.Exception.Message)" }
  [Console]::Out.WriteLine(($r | ConvertTo-Json -Compress -Depth 4)); [Console]::Out.Flush()
}
