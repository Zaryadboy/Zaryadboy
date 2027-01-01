# Butun ekran xaritasi: hamma ochiq oyna, vazifalar paneli va ish stolidagi tugmalar (UI Automation) hamda ekrandagi yozuvlar (Windows OCR). Rasm diskka yozilmaydi, internetga chiqmaydi
$ErrorActionPreference='Stop'
try{[Console]::InputEncoding=[Text.Encoding]::UTF8;[Console]::OutputEncoding=New-Object Text.UTF8Encoding $false}catch{}
if($args -contains '-tekshir'){ 'ok'; exit }
Add-Type -AssemblyName UIAutomationClient,UIAutomationTypes,WindowsBase,System.Drawing
Add-Type -TypeDefinition @'
using System;using System.Text;using System.Collections.Generic;using System.Runtime.InteropServices;
public static class ZX{
 [StructLayout(LayoutKind.Sequential)]public struct R{public int l,t,r,b;}
 [StructLayout(LayoutKind.Sequential)]public struct P{public int x,y;}
 delegate bool E(IntPtr h,IntPtr p);
 [DllImport("user32.dll")]public static extern bool SetProcessDPIAware();
 [DllImport("user32.dll")]public static extern int GetSystemMetrics(int i);
 [DllImport("user32.dll")]public static extern IntPtr GetForegroundWindow();
 [DllImport("user32.dll")]static extern bool EnumWindows(E f,IntPtr p);
 [DllImport("user32.dll")]static extern bool IsWindowVisible(IntPtr h);
 [DllImport("user32.dll")]static extern bool IsIconic(IntPtr h);
 [DllImport("user32.dll")]static extern bool GetWindowRect(IntPtr h,out R r);
 [DllImport("user32.dll",CharSet=CharSet.Unicode)]static extern int GetWindowText(IntPtr h,StringBuilder s,int n);
 [DllImport("user32.dll",CharSet=CharSet.Unicode)]static extern int GetClassName(IntPtr h,StringBuilder s,int n);
 [DllImport("user32.dll")]static extern uint GetWindowThreadProcessId(IntPtr h,out uint p);
 [DllImport("user32.dll")]static extern IntPtr WindowFromPoint(P p);
 [DllImport("user32.dll")]static extern IntPtr GetAncestor(IntPtr h,uint f);
 [DllImport("dwmapi.dll")]static extern int DwmGetWindowAttribute(IntPtr h,int a,out int v,int n);
 [DllImport("dwmapi.dll",EntryPoint="DwmGetWindowAttribute")]static extern int DwmR(IntPtr h,int a,out R v,int n);
 public class W{public long h;public uint pid;public string nom,sinf;public int x,y,w,t;}
 public static W Ol(IntPtr h){var s=new StringBuilder(300);GetWindowText(h,s,300);var c=new StringBuilder(120);GetClassName(h,c,120);uint p;GetWindowThreadProcessId(h,out p);R r;if(DwmR(h,9,out r,16)!=0)GetWindowRect(h,out r);return new W{h=h.ToInt64(),pid=p,nom=s.ToString(),sinf=c.ToString(),x=r.l,y=r.t,w=r.r-r.l,t=r.b-r.t};}
 public static List<W> Oynalar(){var l=new List<W>();int W0=GetSystemMetrics(0),H0=GetSystemMetrics(1);EnumWindows((h,p)=>{if(!IsWindowVisible(h)||IsIconic(h))return true;int ck=0;DwmGetWindowAttribute(h,14,out ck,4);if(ck!=0)return true;var w=Ol(h);if(w.w<40||w.t<20||w.x>=W0||w.y>=H0||w.x+w.w<=0||w.y+w.t<=0)return true;l.Add(w);return true;},IntPtr.Zero);return l;}
 public static long Nuqta(int x,int y){var h=WindowFromPoint(new P{x=x,y=y});return h==IntPtr.Zero?0:GetAncestor(h,2).ToInt64();}
}
'@
[void][ZX]::SetProcessDPIAware()
$A=[System.Windows.Automation.AutomationElement]; $CT=[System.Windows.Automation.ControlType]
$turlar=@{Button='tugma';SplitButton='tugma';Hyperlink='havola';Edit='maydon';Document='matn';ComboBox='tanlov';CheckBox='belgi';RadioButton='belgi';MenuItem='menyu';TabItem='tab';ListItem='qator';TreeItem='qator';DataItem='qator';Slider='surgich'}
$conds=[System.Windows.Automation.Condition[]]@($turlar.Keys | ForEach-Object { New-Object System.Windows.Automation.PropertyCondition ($A::ControlTypeProperty),($CT.GetField($_).GetValue($null)) })
$kor=New-Object System.Windows.Automation.AndCondition (,[System.Windows.Automation.Condition[]]@((New-Object System.Windows.Automation.OrCondition (,$conds)),(New-Object System.Windows.Automation.PropertyCondition ($A::IsOffscreenProperty),$false)))
$script:el=@()
$script:nomlar=@{}
function Dastur($id){ if(-not $script:nomlar.ContainsKey([int]$id)){ $script:nomlar[[int]$id]="$((Get-Process -Id $id -ErrorAction SilentlyContinue).ProcessName)" }; $script:nomlar[[int]$id] }
function Royxat($men){ @([ZX]::Oynalar() | Where-Object { $_.pid -ne $men -and ($_.nom -or $_.sinf -match '^(Shell_TrayWnd|Progman|WorkerW|#32768|Xaml_WindowedPopupClass)$') }) }
function Bayon($w){ @{h=$w.h;nom=$w.nom;sinf=$w.sinf;proc=(Dastur $w.pid);x=$w.x;y=$w.y;w=$w.w;t=$w.t} }
function Kut($op,$t){
  $m=([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
  $k=$m.MakeGenericMethod($t).Invoke($null,@($op)); if(-not $k.Wait(9000)){throw 'kechikdi'}; $k.Result }
function Yozuvlar($ekW,$ekH){
  Add-Type -AssemblyName System.Runtime.WindowsRuntime
  $OE=[Windows.Media.Ocr.OcrEngine,Windows.Foundation,ContentType=WindowsRuntime]
  $BD=[Windows.Graphics.Imaging.BitmapDecoder,Windows.Foundation,ContentType=WindowsRuntime]
  $SB=[Windows.Graphics.Imaging.SoftwareBitmap,Windows.Foundation,ContentType=WindowsRuntime]
  $OR=[Windows.Media.Ocr.OcrResult,Windows.Foundation,ContentType=WindowsRuntime]
  [void][Windows.Storage.Streams.IRandomAccessStream,Windows.Storage.Streams,ContentType=WindowsRuntime]
  $e=$OE::TryCreateFromUserProfileLanguages(); if($null -eq $e){throw 'ocr-yoq'}
  $k=[Math]::Min([double]$OE::MaxImageDimension/[Math]::Max($ekW,$ekH),$(if($ekW -lt 2000){1.5}else{1.0}))
  $b=New-Object System.Drawing.Bitmap $ekW,$ekH; $g=[System.Drawing.Graphics]::FromImage($b); $ms=New-Object IO.MemoryStream; $b2=$null
  try{ $g.CopyFromScreen(0,0,0,0,$b.Size); $b2=New-Object System.Drawing.Bitmap $b,([int]($ekW*$k)),([int]($ekH*$k)); $b2.Save($ms,[System.Drawing.Imaging.ImageFormat]::Bmp); $ms.Position=0
    $d=Kut ($BD::CreateAsync([System.IO.WindowsRuntimeStreamExtensions]::AsRandomAccessStream($ms))) $BD
    $s=Kut ($d.GetSoftwareBitmapAsync()) $SB
    $dv=@($e); $rl=@($OE::AvailableRecognizerLanguages | Where-Object { $_.LanguageTag -like 'ru*' })[0]; if($rl -and $e.RecognizerLanguage.LanguageTag -notlike 'ru*'){ $e2=$OE::TryCreateFromLanguage($rl); if($e2){$dv+=$e2} }
    $l=@(foreach($ee in $dv){ $o=Kut ($ee.RecognizeAsync($s)) $OR; $ru=[int]($ee.RecognizerLanguage.LanguageTag -like 'ru*'); foreach($q in $o.Lines){ $x1=1e9;$y1=1e9;$x2=0;$y2=0; foreach($z in $q.Words){ $r=$z.BoundingRect; $x1=[Math]::Min($x1,$r.X);$y1=[Math]::Min($y1,$r.Y);$x2=[Math]::Max($x2,$r.X+$r.Width);$y2=[Math]::Max($y2,$r.Y+$r.Height) }
      @{n="$($q.Text)";ru=$ru;x=[int]($x1/$k);y=[int]($y1/$k);w=[int](($x2-$x1)/$k);t=[int](($y2-$y1)/$k);h=[ZX]::Nuqta([int](($x1+$x2)/2/$k),[int](($y1+$y2)/2/$k))} } })
    @{list=$l;til="$($e.RecognizerLanguage.LanguageTag)";tillar=(@($OE::AvailableRecognizerLanguages | ForEach-Object { $_.LanguageTag }) -join ',')}
  }finally{ $g.Dispose();$b.Dispose(); if($b2){$b2.Dispose()}; $ms.Dispose() } }
while($null -ne ($q=[Console]::In.ReadLine())){
  $r=@{id=0;ok=$true}
  try{ $c=$q | ConvertFrom-Json; $r.id=$c.id
    $ekW=[ZX]::GetSystemMetrics(0); $ekH=[ZX]::GetSystemMetrics(1); $r.W=$ekW; $r.H=$ekH
    switch($c.op){
      'oynalar'{ $r.old=[ZX]::GetForegroundWindow().ToInt64(); $r.list=@(Royxat $c.men | ForEach-Object { Bayon $_ }) }
      'xarita'{
        $sw=[Diagnostics.Stopwatch]::StartNew(); $script:el=@(); $script:nomlar=@{}; $r.old=[ZX]::GetForegroundWindow().ToInt64()
        $cr=New-Object System.Windows.Automation.CacheRequest
        foreach($p in @($A::NameProperty,$A::ControlTypeProperty,$A::BoundingRectangleProperty,$A::IsPasswordProperty,$A::HelpTextProperty)){ $cr.Add($p) }
        $os=@(); $l=New-Object System.Collections.ArrayList; $n=-1
        foreach($w in (Royxat $c.men)){ $n++; $o=Bayon $w
          if($o.proc -match $c.yopiq){ $o.yopiq=$true; $os+=$o; continue }
          if($sw.ElapsedMilliseconds -gt 9000 -or $l.Count -ge 800){ $o.ulgurmadi=$true; $os+=$o; continue }
          $bor=0
          try{ $root=$A::FromHandle([IntPtr]$w.h); $s=$cr.Activate(); try{ $f=$root.FindAll([System.Windows.Automation.TreeScope]::Descendants,$kor) }finally{ $s.Dispose() }
            foreach($e in $f){ if($bor -ge 350){break}
              $b=$e.Cached.BoundingRectangle; if($b.IsEmpty -or $b.Width -lt 5 -or $b.Height -lt 5){continue}
              $x=[int]($b.X+$b.Width/2); $y=[int]($b.Y+$b.Height/2); if($x -lt 0 -or $y -lt 0 -or $x -ge $ekW -or $y -ge $ekH){continue}
              $t=$turlar[($e.Cached.ControlType.ProgrammaticName -replace '^ControlType\.','')]
              $nm="$($e.Cached.Name)".Trim(); if(-not $nm){$nm="$($e.Cached.HelpText)".Trim()}; if(-not $nm -and $t -ne 'maydon'){continue}
              if([ZX]::Nuqta($x,$y) -ne $w.h){continue}
              if($nm.Length -gt 80){$nm=$nm.Substring(0,80)}
              $script:el+=$e; $bor++; [void]$l.Add(@{t=$t;n=($nm -replace '\s+',' ');x=[int]$b.X;y=[int]$b.Y;w=[int]$b.Width;b=[int]$b.Height;o=$n;e=$script:el.Count-1;p=[bool]$e.Cached.IsPassword}) }
          }catch{ $o.xato="$($_.Exception.Message)" }
          $o.soni=$bor; $os+=$o }
        $r.oynalar=@($os); $r.list=@($l); $r.ms=$sw.ElapsedMilliseconds }
      'yozuv'{ $z=Yozuvlar $ekW $ekH; $r.list=@($z.list); $r.til=$z.til; $r.tillar=$z.tillar }
      'qayta'{ # bosishdan oldin: o'sha element hali joyidami, nomi o'shami
        $e=$script:el[[int]$c.e]; if($null -eq $e){throw 'yoq'}; if($e.Current.IsOffscreen){throw 'korinmaydi'}
        if("$($e.Current.Name)" -ne "$($e.Cached.Name)"){throw 'ozgardi'}; if(-not $e.Current.IsEnabled){throw 'ochirilgan'}
        $b=$e.Current.BoundingRectangle; $r.x=[int]($b.X+$b.Width/2); $r.y=[int]($b.Y+$b.Height/2) }
      'nuqta'{ $h=[ZX]::Nuqta([int]$c.x,[int]$c.y); $r.oyna=Bayon ([ZX]::Ol([IntPtr]$h)) }
      'parol'{ $r.parol=[bool]$A::FocusedElement.Current.IsPassword }
      default{ throw 'op' }
    } }catch{ $r.ok=$false; $r.err="$($_.Exception.Message)" }
  [Console]::Out.WriteLine(($r | ConvertTo-Json -Compress -Depth 4)); [Console]::Out.Flush()
}
