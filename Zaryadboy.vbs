Set f=CreateObject("Scripting.FileSystemObject")
d=f.GetParentFolderName(WScript.ScriptFullName)
CreateObject("WScript.Shell").Run """" & d & "\node_modules\electron\dist\electron.exe"" """ & d & """",0,False
