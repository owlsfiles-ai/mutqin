Unicode True
!ifndef ARCH
  !define ARCH "x64"
!endif
!ifndef SRC
  !define SRC "dist/win-unpacked"
!endif
Name "مُتقِن لمباراة التعليم"
OutFile "dist/Mutqin-Setup-1.0.0.0.5-${ARCH}.exe"
InstallDir "$LOCALAPPDATA\Programs\Mutqin"
RequestExecutionLevel user
SetCompressor /SOLID lzma
Page directory
Page instfiles
UninstPage uninstConfirm
UninstPage instfiles
Section "Install"
  SetOutPath "$INSTDIR"
  File /r "${SRC}\*.*"
  CreateShortcut "$DESKTOP\مُتقِن لمباراة التعليم.lnk" "$INSTDIR\Mutqin.exe"
  CreateDirectory "$SMPROGRAMS\مُتقِن لمباراة التعليم"
  CreateShortcut "$SMPROGRAMS\مُتقِن لمباراة التعليم\مُتقِن لمباراة التعليم.lnk" "$INSTDIR\Mutqin.exe"
  CreateShortcut "$SMPROGRAMS\مُتقِن لمباراة التعليم\إلغاء التثبيت.lnk" "$INSTDIR\Uninstall.exe"
  WriteUninstaller "$INSTDIR\Uninstall.exe"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\Mutqin" "DisplayName" "مُتقِن لمباراة التعليم"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\Mutqin" "DisplayVersion" "1.0.0.0.5"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\Mutqin" "Publisher" "Hamza"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\Mutqin" "UninstallString" "$INSTDIR\Uninstall.exe"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\Mutqin" "DisplayIcon" "$INSTDIR\Mutqin.exe"
SectionEnd
Section "Uninstall"
  RMDir /r "$INSTDIR"
  Delete "$DESKTOP\مُتقِن لمباراة التعليم.lnk"
  RMDir /r "$SMPROGRAMS\مُتقِن لمباراة التعليم"
  DeleteRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\Mutqin"
SectionEnd
