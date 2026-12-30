# Sichqoncha va klaviatura. Buyruqlarni stdin dan JSON qator qilib oladi
$ErrorActionPreference='Stop'
try{[Console]::InputEncoding=[Text.Encoding]::UTF8;[Console]::OutputEncoding=New-Object Text.UTF8Encoding $false}catch{}
Add-Type -TypeDefinition @'
using System;using System.Text;using System.Threading;using System.Runtime.InteropServices;using System.Collections.Generic;
[ComImport,Guid("5CDF2C82-841E-4546-9722-0CF74078229A"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]public interface IVol{
 int a();int b();int c();int d();
 [PreserveSig]int SetScalar(float v,ref Guid g);
 int e();
 [PreserveSig]int GetScalar(out float v);
 int f();int g();int h();int i();
 [PreserveSig]int SetMute([MarshalAs(UnmanagedType.Bool)]bool m,ref Guid g);
 [PreserveSig]int GetMute([MarshalAs(UnmanagedType.Bool)]out bool m);}
[ComImport,Guid("D666063F-1587-4E43-81F1-B948E807363F"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]public interface IDev{[PreserveSig]int Activate(ref Guid id,int ctx,IntPtr p,[MarshalAs(UnmanagedType.IUnknown)]out object o);}
[ComImport,Guid("A95664D2-9614-4F35-A746-DE8DB63617E6"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]public interface IEnum{int a();[PreserveSig]int GetDefault(int flow,int role,out IDev d);}
[ComImport,Guid("BCDE0395-E52F-467C-8E3D-C4579291692E")]public class DevEnum{}
public static class ZB{
 static IVol Vol(){IDev d;Marshal.ThrowExceptionForHR(((IEnum)(new DevEnum())).GetDefault(0,1,out d));var id=typeof(IVol).GUID;object o;Marshal.ThrowExceptionForHR(d.Activate(ref id,23,IntPtr.Zero,out o));return (IVol)o;}
 public static int GetVol(){float v;Marshal.ThrowExceptionForHR(Vol().GetScalar(out v));return (int)Math.Round(v*100);}
 public static bool Muted(){bool m;Marshal.ThrowExceptionForHR(Vol().GetMute(out m));return m;}
 public static void SetVol(int p){var g=Guid.Empty;var x=Vol();Marshal.ThrowExceptionForHR(x.SetScalar(Math.Max(0,Math.Min(100,p))/100f,ref g));if(p>0)x.SetMute(false,ref g);}
 public static void Mute(bool m){var g=Guid.Empty;Marshal.ThrowExceptionForHR(Vol().SetMute(m,ref g));}
 [StructLayout(LayoutKind.Sequential)]public struct MI{public int dx,dy;public uint data,flags,time;public IntPtr extra;}
 [StructLayout(LayoutKind.Sequential)]public struct KI{public ushort vk,scan;public uint flags,time;public IntPtr extra;}
 [StructLayout(LayoutKind.Explicit)]public struct U{[FieldOffset(0)]public MI mi;[FieldOffset(0)]public KI ki;}
 [StructLayout(LayoutKind.Sequential)]public struct IN{public uint type;public U u;}
 [DllImport("user32.dll",SetLastError=true)]static extern uint SendInput(uint n,IN[] p,int cb);
 [DllImport("user32.dll")]public static extern bool SetProcessDPIAware();
 [DllImport("user32.dll")]public static extern int GetSystemMetrics(int i);
 [DllImport("user32.dll")]static extern bool SetCursorPos(int x,int y);
 [DllImport("user32.dll")]static extern IntPtr GetForegroundWindow();
 [DllImport("user32.dll")]static extern uint GetWindowThreadProcessId(IntPtr h,out uint pid);
 [DllImport("user32.dll",CharSet=CharSet.Unicode)]static extern int GetWindowText(IntPtr h,StringBuilder s,int n);
 [DllImport("user32.dll")]static extern bool SetForegroundWindow(IntPtr h);
 [DllImport("user32.dll")]static extern bool ShowWindow(IntPtr h,int c);
 [DllImport("user32.dll")]static extern bool IsIconic(IntPtr h);
 [DllImport("user32.dll")]static extern bool SetWindowPos(IntPtr h,IntPtr a,int x,int y,int w,int t,uint f);
 [DllImport("user32.dll")]static extern bool IsWindowVisible(IntPtr h);
 [DllImport("user32.dll",EntryPoint="GetWindowLongW")]static extern int GetStyle(IntPtr h,int i);
 public static string Top(long h){var p=new IntPtr(h);bool t=(GetStyle(p,-20)&8)!=0,v=IsWindowVisible(p)&&!IsIconic(p);if(IsIconic(p))ShowWindow(p,4);SetWindowPos(p,new IntPtr(-1),0,0,0,0,0x0001|0x0002|0x0010|0x0040|0x0200);return (t?"":"past ")+(v?"":"yashirin");}
 static void M(uint f,uint d){var a=new IN[1];a[0].type=0;a[0].u.mi.flags=f;a[0].u.mi.data=d;SendInput(1,a,Marshal.SizeOf(typeof(IN)));}
 static IN K(ushort vk,ushort sc,uint f){var i=new IN();i.type=1;i.u.ki.vk=vk;i.u.ki.scan=sc;i.u.ki.flags=f;return i;}
 static void S(List<IN> l){SendInput((uint)l.Count,l.ToArray(),Marshal.SizeOf(typeof(IN)));}
 public static void Click(int x,int y,bool right,int n){SetCursorPos(x*GetSystemMetrics(0)/1000,y*GetSystemMetrics(1)/1000);Thread.Sleep(60);for(int i=0;i<n;i++){M(right?8u:2u,0);M(right?16u:4u,0);Thread.Sleep(60);}}
 public static void Scroll(int d){M(0x800,unchecked((uint)(d*120)));}
 public static void Type(string s){foreach(char c in s){var l=new List<IN>();if(c=='\r')continue;if(c=='\n'){l.Add(K(16,0,0));l.Add(K(13,0,0));l.Add(K(13,0,2));l.Add(K(16,0,2));}else{l.Add(K(0,c,4));l.Add(K(0,c,6));}S(l);Thread.Sleep(4);}}
 public static void Keys(int[] v){var l=new List<IN>();foreach(int k in v)l.Add(K((ushort)k,0,Ext(k)));for(int i=v.Length-1;i>=0;i--)l.Add(K((ushort)v[i],0,Ext(v[i])|2));S(l);}
 static uint Ext(int k){return (k>=33&&k<=40||k==91)?1u:0u;}
 public static uint Pid(){uint p;GetWindowThreadProcessId(GetForegroundWindow(),out p);return p;}
 public static string Title(){var s=new StringBuilder(300);GetWindowText(GetForegroundWindow(),s,300);return s.ToString();}
 public static bool Focus(long h){var p=new IntPtr(h);if(IsIconic(p))ShowWindow(p,9);Keys(new int[]{18});if(SetForegroundWindow(p)){Thread.Sleep(60);if(GetForegroundWindow()==p)return true;}ShowWindow(p,6);ShowWindow(p,9);return SetForegroundWindow(p);}
}
'@
if($args -contains '-tekshir'){ 'ok'; exit }
[void][ZB]::SetProcessDPIAware()
function Kut($op,$t){
  $m=([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
  $k=$m.MakeGenericMethod($t).Invoke($null,@($op)); if(-not $k.Wait(4000)){throw 'kechikdi'}; $k.Result }
function Kuy{
  Add-Type -AssemblyName System.Runtime.WindowsRuntime
  $M=[Windows.Media.Control.GlobalSystemMediaTransportControlsSessionManager,Windows.Media.Control,ContentType=WindowsRuntime]
  $P=[Windows.Media.Control.GlobalSystemMediaTransportControlsSessionMediaProperties,Windows.Media.Control,ContentType=WindowsRuntime]
  @((Kut ($M::RequestAsync()) $M).GetSessions() | ForEach-Object { $x=Kut ($_.TryGetMediaPropertiesAsync()) $P; @{title="$($x.Title)";artist="$($x.Artist)";app="$($_.SourceAppUserModelId)";play=("$($_.GetPlaybackInfo().PlaybackStatus)" -eq 'Playing')} }) }
while($null -ne ($q=[Console]::In.ReadLine())){
  $r=@{id=0;ok=$true}
  try{ $c=$q | ConvertFrom-Json; $r.id=$c.id
    switch($c.op){
      'fg'{ $p=Get-Process -Id ([ZB]::Pid()) -ErrorAction SilentlyContinue; $r.proc="$($p.ProcessName)"; $r.title=[ZB]::Title() }
      'click'{ [ZB]::Click([int]$c.x,[int]$c.y,[bool]$c.right,[int]$c.n) }
      'scroll'{ [ZB]::Scroll([int]$c.d) }
      'type'{ [ZB]::Type([string]$c.text) }
      'keys'{ [ZB]::Keys([int[]]@($c.v)) }
      'wins'{ $r.list=@(Get-Process | Where-Object { $_.MainWindowHandle -ne 0 -and $_.MainWindowTitle } | ForEach-Object { @{proc=$_.ProcessName;title=$_.MainWindowTitle;h=[long]$_.MainWindowHandle} }) }
      'vol'{ if($null -ne $c.set){[ZB]::SetVol([int]$c.set)}; if($null -ne $c.mute){[ZB]::Mute([bool]$c.mute)}; $r.vol=[ZB]::GetVol(); $r.mute=[ZB]::Muted() }
      'holat'{ Add-Type -AssemblyName System.Windows.Forms; $w=[System.Windows.Forms.SystemInformation]::PowerStatus; $r.batareya=if("$($w.BatteryChargeStatus)" -match 'NoSystemBattery' -or $w.BatteryLifePercent -gt 1){-1}else{[int]($w.BatteryLifePercent*100)}; $r.quvvat=("$($w.PowerLineStatus)" -eq 'Online'); $d=New-Object IO.DriveInfo $env:SystemDrive; $r.bosh=[int]($d.AvailableFreeSpace/1GB); $r.jami=[int]($d.TotalSize/1GB) }
      'media'{ Add-Type -AssemblyName System.Runtime.WindowsRuntime
        $M=[Windows.Media.Control.GlobalSystemMediaTransportControlsSessionManager,Windows.Media.Control,ContentType=WindowsRuntime]
        $r.n=0; foreach($x in (Kut ($M::RequestAsync()) $M).GetSessions()){ if($c.app -and $x.SourceAppUserModelId -ne $c.app){continue}
          $o=switch($c.act){'pause'{$x.TryPauseAsync()}'play'{$x.TryPlayAsync()}'next'{$x.TrySkipNextAsync()}'prev'{$x.TrySkipPreviousAsync()}}
          if(Kut $o ([bool])){$r.n++} } }
      'tepa'{ $r.tuzatdi=[ZB]::Top([long]$c.h).Trim() }
      'avto'{ $k='HKCU:\Software\Microsoft\Windows\CurrentVersion\Run'
        $p=Get-ItemProperty $k -ErrorAction SilentlyContinue
        if($p){ foreach($x in $p.PSObject.Properties){ if($x.Name -notlike 'PS*' -and "$($x.Value)".IndexOf([string]$c.exe,[StringComparison]::OrdinalIgnoreCase) -ge 0 -and $x.Name -ne 'ZaryadboyRobot'){ Remove-ItemProperty $k -Name $x.Name } } }
        if($c.on){ Set-ItemProperty $k -Name 'ZaryadboyRobot' -Value ('"{0}" "{1}"' -f $c.exe,$c.dir) } else { Remove-ItemProperty $k -Name 'ZaryadboyRobot' -ErrorAction SilentlyContinue }
        $r.qiymat="$((Get-ItemProperty $k -ErrorAction SilentlyContinue).ZaryadboyRobot)" }
      'kuy'{ $r.list=@(Kuy) }
      'focus'{ $r.ok=[ZB]::Focus([long]$c.h) }
      default{ $r.ok=$false; $r.err='op' } } }
  catch{ $r.ok=$false; $r.err="$($_.Exception.Message)" }
  [Console]::Out.WriteLine(($r | ConvertTo-Json -Compress -Depth 4)) }
