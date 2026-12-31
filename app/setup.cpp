// VIceLink-Setup.exe: installs and removes VIceLink for the current user, in the look of the site. No admin rights.
// Options: /S (no window; the exit code is 0 only when everything is in place), --dir="FOLDER", --uninstall. The copy named Uninstall.exe always removes, also on a double-click (no option then).
#include <windows.h>
#include <windowsx.h>
#include <objidl.h>
#include <gdiplus.h>
#include <shlobj.h>
#include <shellapi.h>
#include <propsys.h>
#include <propvarutil.h>
#include <dwmapi.h>
#include <aclapi.h>
#include <shobjidl.h>
#include <string>
#include <algorithm>
#include "version.h"
using namespace Gdiplus;

static const wchar_t kKey[]=L"Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\VIceLink",kRun[]=L"Software\\Microsoft\\Windows\\CurrentVersion\\Run";
static const int W=760,H=460;
static HINSTANCE gInst;static float gZoom=1;
static Image* gBack;static PrivateFontCollection* gFonts;static FontFamily* gBold;
static bool gRemove,gDesk=true,gMenu=true,gAuto,gDone,gFail;static int gStep=-1,gHot;
static std::wstring gDir,gOld;   // where it goes, and where an earlier version is (empty: nowhere, or the same folder)

enum{TITLE,SUB,DESK,AUTO,INSTALL,WORK,DONE,OPEN,REMOVE,ASK,GONE,CLOSE,FAIL,RETRY,UPDATE,FOLDER,BROWSE,MENU,SPACE,NOSPACE,BAD,ADMIN,TEXTS};
static const wchar_t* kText[6][TEXTS]={
{L"",L"Talk, share your screen and find your friends in one window.",L"Desktop shortcut",L"Start with Windows",L"INSTALL",L"Installing…",L"VIceLink is ready.",L"OPEN VICELINK",L"UNINSTALL",L"Remove VIceLink from this PC? Your account and messages stay online.",L"VIceLink has been removed.",L"CLOSE",L"A file could not be written. Close VIceLink, then try again.",L"TRY AGAIN",L"UPDATE",L"Folder",L"Browse…",L"Start menu",L"Needs %1 MB, %2 GB free.",L"Not enough space: %1 MB needed.",L"VIceLink cannot be written in this folder. Choose another one.",L"This folder needs administrator rights: Windows will ask you for them."},
{L"",L"Parle, partage ton écran et retrouve tes amis dans une seule fenêtre.",L"Raccourci sur le bureau",L"Lancer avec Windows",L"INSTALLER",L"Installation…",L"VIceLink est prêt.",L"OUVRIR VICELINK",L"DÉSINSTALLER",L"Retirer VIceLink de ce PC ? Ton compte et tes messages restent en ligne.",L"VIceLink a été retiré.",L"FERMER",L"Un fichier n’a pas pu être écrit. Ferme VIceLink, puis réessaie.",L"RÉESSAYER",L"METTRE À JOUR",L"Dossier",L"Parcourir…",L"Menu Démarrer",L"Il faut %1 Mo, %2 Go libres.",L"Pas assez de place : il faut %1 Mo.",L"Impossible d’écrire dans ce dossier. Choisis-en un autre.",L"Ce dossier demande les droits administrateur : Windows te les demandera."},
{L"",L"Sprich, teile deinen Bildschirm und finde deine Freunde in einem Fenster.",L"Desktop-Verknüpfung",L"Mit Windows starten",L"INSTALLIEREN",L"Wird installiert…",L"VIceLink ist bereit.",L"VICELINK ÖFFNEN",L"DEINSTALLIEREN",L"VIceLink von diesem PC entfernen? Konto und Nachrichten bleiben online.",L"VIceLink wurde entfernt.",L"SCHLIESSEN",L"Eine Datei konnte nicht geschrieben werden. Schließe VIceLink und versuche es erneut.",L"ERNEUT VERSUCHEN",L"AKTUALISIEREN",L"Ordner",L"Durchsuchen…",L"Startmenü",L"Benötigt %1 MB, %2 GB frei.",L"Nicht genug Platz: %1 MB nötig.",L"In diesen Ordner kann nicht geschrieben werden. Wähle einen anderen.",L"Dieser Ordner braucht Administratorrechte: Windows fragt dich danach."},
{L"",L"Habla, comparte tu pantalla y encuentra a tus amigos en una sola ventana.",L"Acceso directo en el escritorio",L"Iniciar con Windows",L"INSTALAR",L"Instalando…",L"VIceLink está listo.",L"ABRIR VICELINK",L"DESINSTALAR",L"¿Quitar VIceLink de este PC? Tu cuenta y tus mensajes siguen en línea.",L"VIceLink se ha quitado.",L"CERRAR",L"No se pudo escribir un archivo. Cierra VIceLink e inténtalo de nuevo.",L"REINTENTAR",L"ACTUALIZAR",L"Carpeta",L"Examinar…",L"Menú Inicio",L"Necesita %1 MB, %2 GB libres.",L"No hay espacio suficiente: hacen falta %1 MB.",L"No se puede escribir en esta carpeta. Elige otra.",L"Esta carpeta necesita permisos de administrador: Windows te los pedirá."},
{L"",L"Parla, condividi lo schermo e ritrova i tuoi amici in una sola finestra.",L"Collegamento sul desktop",L"Avvia con Windows",L"INSTALLA",L"Installazione…",L"VIceLink è pronto.",L"APRI VICELINK",L"DISINSTALLA",L"Rimuovere VIceLink da questo PC? Account e messaggi restano online.",L"VIceLink è stato rimosso.",L"CHIUDI",L"Impossibile scrivere un file. Chiudi VIceLink e riprova.",L"RIPROVA",L"AGGIORNA",L"Cartella",L"Sfoglia…",L"Menu Start",L"Servono %1 MB, %2 GB liberi.",L"Spazio insufficiente: servono %1 MB.",L"Impossibile scrivere in questa cartella. Scegline un’altra.",L"Questa cartella richiede i diritti di amministratore: Windows te li chiederà."},
{L"",L"Общайся, показывай экран и находи друзей в одном окне.",L"Ярлык на рабочем столе",L"Запускать вместе с Windows",L"УСТАНОВИТЬ",L"Установка…",L"VIceLink готов.",L"ОТКРЫТЬ VICELINK",L"УДАЛИТЬ",L"Удалить VIceLink с этого ПК? Аккаунт и сообщения останутся в сети.",L"VIceLink удалён.",L"ЗАКРЫТЬ",L"Не удалось записать файл. Закрой VIceLink и попробуй снова.",L"ПОВТОРИТЬ",L"ОБНОВИТЬ",L"Папка",L"Обзор…",L"Меню «Пуск»",L"Нужно %1 МБ, свободно %2 ГБ.",L"Недостаточно места: нужно %1 МБ.",L"В эту папку нельзя записать. Выбери другую.",L"Для этой папки нужны права администратора: Windows их запросит."}};
static int gLang;static bool gUpdate;
static const wchar_t* T(int n){return kText[gLang][n];}
static HWND gWnd;

static std::wstring Known(REFKNOWNFOLDERID id){PWSTR p=nullptr;SHGetKnownFolderPath(id,KF_FLAG_CREATE,nullptr,&p);std::wstring s=p?p:L"";CoTaskMemFree(p);return s;}
// The same program installs and removes. Its file name decides when no option is given.
static bool Remover(const std::wstring& me){
    std::wstring n=me.substr(me.find_last_of(L"\\/")+1);CharLowerBuffW(&n[0],DWORD(n.size()));return n.find(L"uninstall")!=std::wstring::npos;
}
static bool There(const std::wstring& f){return GetFileAttributesW(f.c_str())!=INVALID_FILE_ATTRIBUTES;}
static bool Data(int id,const void*& p,DWORD& n){
    HRSRC r=FindResourceW(gInst,MAKEINTRESOURCEW(id),(LPCWSTR)RT_RCDATA);if(!r)return false;
    n=SizeofResource(gInst,r);p=LockResource(LoadResource(gInst,r));return p&&n;
}
// ---- The folder.
static const wchar_t* const kFiles[]={L"\\VIceLink.exe",L"\\WebView2Loader.dll",L"\\WebView2-LICENSE.txt",L"\\Uninstall.exe"};
static bool IsDir(const std::wstring& f){DWORD a=GetFileAttributesW(f.c_str());return a!=INVALID_FILE_ATTRIBUTES&&a&FILE_ATTRIBUTE_DIRECTORY;}
static std::wstring Parent(const std::wstring& f){size_t i=f.rfind(L'\\');return i==std::wstring::npos||i<3?f.substr(0,3):f.substr(0,i);}
// "D:\Some folder\VIceLink": a full address on a drive, in its usual writing. Empty when it is not one.
static std::wstring Tidy(std::wstring f){
    for(wchar_t& c:f)if(c==L'/')c=L'\\';
    if(f.size()<4||f.size()>200||!iswalpha(f[0])||f[1]!=L':'||f[2]!=L'\\'||f.find_first_of(L"\"<>|?*",0)!=std::wstring::npos||f.find(L':',2)!=std::wstring::npos)return L"";
    wchar_t full[MAX_PATH];DWORD n=GetFullPathNameW(f.c_str(),MAX_PATH,full,nullptr);if(!n||n>=MAX_PATH)return L"";
    f=full;while(f.size()>3&&f.back()==L'\\')f.pop_back();
    return f.size()>3?f:L"";
}
static std::wstring Known0(){   // the folder of the version in place
    wchar_t b[MAX_PATH]=L"";DWORD n=sizeof b;
    if(RegGetValueW(HKEY_CURRENT_USER,kKey,L"InstallLocation",RRF_RT_REG_SZ,nullptr,b,&n)==ERROR_SUCCESS){std::wstring f=Tidy(b);if(!f.empty()&&There(f+L"\\VIceLink.exe"))return f;}
    std::wstring f=Known(FOLDERID_LocalAppData)+L"\\Programs\\VIceLink";return There(f+L"\\VIceLink.exe")?f:L"";
}
static ULONGLONG Need(){
    ULONGLONG all=0;const void* p;DWORD n;for(int id:{10,11,12})if(Data(id,p,n))all+=n;
    wchar_t me[MAX_PATH];GetModuleFileNameW(nullptr,me,MAX_PATH);WIN32_FILE_ATTRIBUTE_DATA d{};if(GetFileAttributesExW(me,GetFileExInfoStandard,&d))all+=d.nFileSizeLow;
    return all;
}
enum Place{GOOD,FULL,REFUSED,RIGHTS};
static ULONGLONG gFree;
// Tried for real: a small folder is made and removed at the nearest place that exists.
static Place Look(const std::wstring& f){
    if(f.empty())return REFUSED;
    std::wstring at=f;while(!IsDir(at)){if(There(at))return REFUSED;std::wstring up=Parent(at);if(up==at)return REFUSED;at=up;}
    ULARGE_INTEGER left{};gFree=GetDiskFreeSpaceExW(at.c_str(),&left,nullptr,nullptr)?left.QuadPart:0;
    std::wstring tried=at+L"\\~vicelink"+std::to_wstring(GetCurrentProcessId());
    if(CreateDirectoryW(tried.c_str(),nullptr)){RemoveDirectoryW(tried.c_str());return gFree<Need()+(1u<<20)?FULL:GOOD;}
    DWORD why=GetLastError();
    // Windows can give the rights for a new folder only: one that exists already stays as its owner set it.
    return why==ERROR_ACCESS_DENIED&&at!=f&&GetDriveTypeW(f.substr(0,3).c_str())==DRIVE_FIXED?gFree<Need()+(1u<<20)?FULL:RIGHTS:REFUSED;
}
// Run once as administrator: it makes the new folder and gives it to the person at this desktop, nothing else.
static bool Give(const std::wstring& f){
    if(f.empty()||There(f))return false;
    DWORD pid=0;GetWindowThreadProcessId(GetShellWindow(),&pid);HANDLE p=pid?OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION,FALSE,pid):nullptr,t=nullptr;if(!p)return false;
    BOOL ok=OpenProcessToken(p,TOKEN_QUERY,&t);CloseHandle(p);if(!ok)return false;
    alignas(TOKEN_USER) BYTE who[sizeof(TOKEN_USER)+SECURITY_MAX_SID_SIZE]{};DWORD n=0;ok=GetTokenInformation(t,TokenUser,who,sizeof who,&n);CloseHandle(t);if(!ok)return false;
    if(!IsDir(Parent(f))&&SHCreateDirectoryExW(nullptr,Parent(f).c_str(),nullptr)!=ERROR_SUCCESS)return false;
    if(!CreateDirectoryW(f.c_str(),nullptr))return false;
    EXPLICIT_ACCESSW a{};a.grfAccessPermissions=FILE_GENERIC_READ|FILE_GENERIC_WRITE|FILE_GENERIC_EXECUTE|DELETE;a.grfAccessMode=GRANT_ACCESS;a.grfInheritance=SUB_CONTAINERS_AND_OBJECTS_INHERIT;
    BuildTrusteeWithSidW(&a.Trustee,((TOKEN_USER*)who)->User.Sid);
    PACL old=nullptr,now=nullptr;PSECURITY_DESCRIPTOR sd=nullptr;std::wstring name=f;
    ok=GetNamedSecurityInfoW(&name[0],SE_FILE_OBJECT,DACL_SECURITY_INFORMATION,nullptr,nullptr,&old,nullptr,&sd)==ERROR_SUCCESS&&SetEntriesInAclW(1,&a,old,&now)==ERROR_SUCCESS&&
        SetNamedSecurityInfoW(&name[0],SE_FILE_OBJECT,DACL_SECURITY_INFORMATION,nullptr,nullptr,now,nullptr)==ERROR_SUCCESS;
    if(now)LocalFree(now);
    if(sd)LocalFree(sd);
    if(!ok)RemoveDirectoryW(f.c_str());
    return ok;
}
static bool AskRights(){
    wchar_t me[MAX_PATH];GetModuleFileNameW(nullptr,me,MAX_PATH);std::wstring line=L"--give --dir=\""+gDir+L"\"";
    SHELLEXECUTEINFOW x{sizeof x};x.fMask=SEE_MASK_NOCLOSEPROCESS;x.hwnd=gWnd;x.lpVerb=L"runas";x.lpFile=me;x.lpParameters=line.c_str();x.nShow=SW_HIDE;
    if(!ShellExecuteExW(&x)||!x.hProcess)return false;
    DWORD code=1;WaitForSingleObject(x.hProcess,INFINITE);GetExitCodeProcess(x.hProcess,&code);CloseHandle(x.hProcess);return code==0;
}
static Place gPlace;
static void Browse(){
    IFileOpenDialog* d=nullptr;if(FAILED(CoCreateInstance(CLSID_FileOpenDialog,nullptr,CLSCTX_INPROC_SERVER,IID_IFileOpenDialog,(void**)&d)))return;
    d->SetOptions(FOS_PICKFOLDERS|FOS_FORCEFILESYSTEM|FOS_NOCHANGEDIR);
    std::wstring at=gDir;while(!IsDir(at)&&Parent(at)!=at)at=Parent(at);
    IShellItem* i=nullptr;if(SUCCEEDED(SHCreateItemFromParsingName(at.c_str(),nullptr,IID_IShellItem,(void**)&i))){d->SetFolder(i);i->Release();i=nullptr;}
    if(SUCCEEDED(d->Show(gWnd))&&SUCCEEDED(d->GetResult(&i))){
        PWSTR p=nullptr;
        if(SUCCEEDED(i->GetDisplayName(SIGDN_FILESYSPATH,&p))){
            // Always a folder of its own, so that nothing of someone else is beside its files.
            std::wstring f=p;CoTaskMemFree(p);while(f.size()>3&&f.back()==L'\\')f.pop_back();
            if(lstrcmpiW(f.substr(f.rfind(L'\\')+1).c_str(),L"VIceLink"))f+=f.back()==L'\\'?L"VIceLink":L"\\VIceLink";
            f=Tidy(f);if(!f.empty())gDir=f;
            gPlace=Look(gDir);
        }
        i->Release();
    }
    d->Release();
}
static bool Put(int id,const std::wstring& to){
    const void* p;DWORD n,done=0;if(!Data(id,p,n))return false;
    // The old window can take a moment to let go of its files.
    for(int i=0;i<15;i++){
        HANDLE f=CreateFileW(to.c_str(),GENERIC_WRITE,0,nullptr,CREATE_ALWAYS,FILE_ATTRIBUTE_NORMAL,nullptr);
        if(f!=INVALID_HANDLE_VALUE){BOOL ok=WriteFile(f,p,n,&done,nullptr);CloseHandle(f);return ok&&done==n;}
        Sleep(200);
    }
    return false;
}
static void Start(const std::wstring& exe,const wchar_t* args,DWORD wait){
    std::wstring line=L"\""+exe+L"\" "+args;STARTUPINFOW s{sizeof s};PROCESS_INFORMATION p{};
    if(!CreateProcessW(exe.c_str(),&line[0],nullptr,nullptr,FALSE,0,nullptr,nullptr,&s,&p))return;
    if(wait)WaitForSingleObject(p.hProcess,wait);
    CloseHandle(p.hThread);CloseHandle(p.hProcess);
}
static void StopApp(){for(const std::wstring& d:{gDir,gOld})if(!d.empty()&&There(d+L"\\VIceLink.exe")){Start(d+L"\\VIceLink.exe",L"--quit",6000);break;}}
// Only the files that this setup wrote. The folder goes too when nothing else is in it.
static bool Clear(const std::wstring& d){
    bool ok=true;for(auto f:kFiles){std::wstring p=d+f;for(int i=0;i<15&&There(p)&&!DeleteFileW(p.c_str());i++)Sleep(200);ok=ok&&!There(p);}
    RemoveDirectoryW(d.c_str());return ok;
}
static bool Shortcut(const std::wstring& at){
    IShellLinkW* l=nullptr;bool ok=false;if(FAILED(CoCreateInstance(CLSID_ShellLink,nullptr,CLSCTX_INPROC_SERVER,IID_IShellLinkW,(void**)&l)))return false;
    l->SetPath((gDir+L"\\VIceLink.exe").c_str());l->SetWorkingDirectory(gDir.c_str());
    IPropertyStore* s=nullptr;
    if(SUCCEEDED(l->QueryInterface(IID_IPropertyStore,(void**)&s))){
        // System.AppUserModel.ID: the notifications of Windows then carry the name and icon of VIceLink.
        PROPERTYKEY k={{0x9F4C2855,0x9F79,0x4B39,{0xA8,0xD0,0xE1,0xD4,0x2D,0xE1,0xD5,0xF3}},5};
        PROPVARIANT v{};v.vt=VT_LPWSTR;v.pwszVal=(LPWSTR)L"VIMP.VIceLink";s->SetValue(k,v);s->Commit();s->Release();
    }
    IPersistFile* f=nullptr;if(SUCCEEDED(l->QueryInterface(IID_IPersistFile,(void**)&f))){ok=SUCCEEDED(f->Save(at.c_str(),TRUE));f->Release();}
    l->Release();return ok;
}
static void Reg(const wchar_t* n,const std::wstring& v){RegSetKeyValueW(HKEY_CURRENT_USER,kKey,n,REG_SZ,v.c_str(),DWORD((v.size()+1)*2));}
static const int kSteps=6;
static bool Step(int n){
    std::wstring menu=Known(FOLDERID_Programs)+L"\\VIceLink.lnk",desk=Known(FOLDERID_Desktop)+L"\\VIceLink.lnk",exe=gDir+L"\\VIceLink.exe",un=gDir+L"\\Uninstall.exe";
    if(gRemove)switch(n){
        case 0:StopApp();return true;
        case 1:DeleteFileW(menu.c_str());DeleteFileW(desk.c_str());return true;
        case 2:RegDeleteKeyValueW(HKEY_CURRENT_USER,kRun,L"VIceLink");RegDeleteTreeW(HKEY_CURRENT_USER,kKey);RegDeleteTreeW(HKEY_CURRENT_USER,L"Software\\VIceLink");RegDeleteTreeW(HKEY_CURRENT_USER,L"Software\\Classes\\vicelinkapp");return true;
        case 3:return Clear(gDir);
        case 4:{ // The browser data of the window only: a fixed folder that belongs to VIceLink.
            std::wstring d=Known(FOLDERID_LocalAppData)+L"\\VIceLink",z=d+L"\\Data";z.append(2,L'\0');
            SHFILEOPSTRUCTW o{};o.wFunc=FO_DELETE;o.pFrom=z.c_str();o.fFlags=FOF_NO_UI;
            std::wstring kept=d+L"\\Store";kept.append(2,L'\0');SHFILEOPSTRUCTW k{};k.wFunc=FO_DELETE;k.pFrom=kept.c_str();k.fFlags=FOF_NO_UI;SHFileOperationW(&k);
            // The browser processes of the window can hold their files for a moment after it closed.
            for(int i=0;i<15&&There(d+L"\\Data");i++){SHFileOperationW(&o);if(There(d+L"\\Data"))Sleep(200);}
            DeleteFileW((d+L"\\VIceLink-Update.exe").c_str());RemoveDirectoryW(d.c_str());return true;}
        default:return true;
    }
    switch(n){
        case 0:StopApp();return true;
        case 1:if(!IsDir(gDir)&&gPlace==RIGHTS&&!AskRights())return false;
            SHCreateDirectoryExW(nullptr,gDir.c_str(),nullptr);return Put(10,exe);
        case 2:return Put(11,gDir+L"\\WebView2Loader.dll")&&Put(12,gDir+L"\\WebView2-LICENSE.txt");
        case 3:{wchar_t me[MAX_PATH];GetModuleFileNameW(nullptr,me,MAX_PATH);return !lstrcmpiW(me,un.c_str())||CopyFileW(me,un.c_str(),FALSE);}
        case 4:if(gMenu)Shortcut(menu);else DeleteFileW(menu.c_str());
            if(gDesk)Shortcut(desk);else DeleteFileW(desk.c_str());
            if(gAuto){std::wstring v=L"\""+exe+L"\" --tray";RegSetKeyValueW(HKEY_CURRENT_USER,kRun,L"VIceLink",REG_SZ,v.c_str(),DWORD((v.size()+1)*2));}
            else RegDeleteKeyValueW(HKEY_CURRENT_USER,kRun,L"VIceLink");
            return true;
        default:{Reg(L"DisplayName",L"VIceLink");Reg(L"DisplayVersion",VL_WIDE);Reg(L"Publisher",L"Bozak Gaming");Reg(L"DisplayIcon",exe);Reg(L"InstallLocation",gDir);
            Reg(L"UninstallString",L"\""+un+L"\" --uninstall");Reg(L"QuietUninstallString",L"\""+un+L"\" --uninstall /S");
            DWORD one=1;RegSetKeyValueW(HKEY_CURRENT_USER,kKey,L"NoModify",REG_DWORD,&one,4);RegSetKeyValueW(HKEY_CURRENT_USER,kKey,L"NoRepair",REG_DWORD,&one,4);
            DWORD kb=DWORD(Need()/1024);RegSetKeyValueW(HKEY_CURRENT_USER,kKey,L"EstimatedSize",REG_DWORD,&kb,4);
            // Another folder was chosen: the earlier version leaves the old one, last, once everything is in place.
            if(!gOld.empty())Clear(gOld);
            return true;}
    }
}
static const RectF kGo(44,386,300,54),kX(708,14,36,36),kDesk(44,342,230,30),kMenu(284,342,190,30),kAuto(484,342,240,30),kPath(44,252,520,42),kPick(576,252,140,42);
static bool Options(){return !gRemove&&!gDone&&!gFail&&gStep<0;}
// Straight corners, as in the launcher's theme (src/launcher/look.inc).
static void Round(GraphicsPath& p,RectF r,float){p.AddRectangle(r);}
static void Paint(HDC dc){
    RECT c;GetClientRect(gWnd,&c);Bitmap buf(c.right,c.bottom,PixelFormat32bppPARGB);Graphics g(&buf);
    g.SetSmoothingMode(SmoothingModeAntiAlias);g.SetInterpolationMode(InterpolationModeHighQualityBicubic);g.SetPixelOffsetMode(PixelOffsetModeHalf);g.SetTextRenderingHint(TextRenderingHintAntiAlias);
    g.ScaleTransform(gZoom,gZoom);if(gBack)g.DrawImage(gBack,RectF(0,0,W,H));
    FontFamily ui(L"Segoe UI");const FontFamily* plain=ui.IsAvailable()?&ui:FontFamily::GenericSansSerif();
    const FontFamily* strong=gBold&&gLang!=5?gBold:plain;INT style=strong==gBold?(gBold->IsStyleAvailable(FontStyleRegular)?FontStyleRegular:FontStyleBold):FontStyleBold;
    Font text(plain,16,FontStyleRegular,UnitPixel),big(strong,24,style,UnitPixel);
    SolidBrush white(Color(255,255,255,255)),soft(Color(255,234,219,239)),night(Color(255,44,27,64));
    StringFormat mid;mid.SetAlignment(StringAlignmentCenter);mid.SetLineAlignment(StringAlignmentCenter);StringFormat side;side.SetLineAlignment(StringAlignmentCenter);
    const wchar_t* line=gFail?T(FAIL):gDone?T(gRemove?GONE:DONE):gStep>=0?T(gRemove?REMOVE:WORK):T(gRemove?ASK:SUB);
    if(!(gRemove&&gStep>=0&&!gDone&&!gFail))g.DrawString(line,-1,&text,RectF(41,Options()?208.f:216.f,660,50),nullptr,&white);
    if(Options()){
        {   // the folder, its button, and what there is to know about it
            GraphicsPath p,q;Round(p,kPath,14);Round(q,kPick,14);SolidBrush b(Color(176,44,27,64)),h(gHot==5?Color(78,255,255,255):Color(42,255,255,255));
            g.FillPath(&b,&p);g.FillPath(&h,&q);
            if(gPlace==REFUSED||gPlace==FULL){Pen k(Color(255,255,156,203),1.4f);g.DrawPath(&k,&p);}
            Font smallFont(plain,13,FontStyleRegular,UnitPixel),name(plain,15,FontStyleRegular,UnitPixel);StringFormat path;path.SetLineAlignment(StringAlignmentCenter);path.SetTrimming(StringTrimmingEllipsisPath);path.SetFormatFlags(StringFormatFlagsNoWrap);
            RectF in(kPath.X+12,kPath.Y,kPath.Width-20,kPath.Height);g.DrawString(gDir.c_str(),-1,&name,in,&path,&white);
            g.DrawString(T(BROWSE),-1,&name,kPick,&mid,&white);
            std::wstring say=T(gPlace==REFUSED?BAD:gPlace==FULL?NOSPACE:SPACE);if(gPlace==RIGHTS)say=T(ADMIN);
            auto put=[&](const wchar_t* what,const std::wstring& v){size_t i=say.find(what);if(i!=std::wstring::npos)say.replace(i,2,v);};
            put(L"%1",std::to_wstring((Need()+(1u<<20)-1)>>20));put(L"%2",std::to_wstring(gFree>>30));
            SolidBrush bad(Color(255,255,156,203));g.DrawString(say.c_str(),-1,&smallFont,RectF(45,299,676,36),nullptr,gPlace==GOOD?&soft:&bad);
        }
        const RectF at[3]={kDesk,kMenu,kAuto};const bool on[3]={gDesk,gMenu,gAuto};const int label[3]={DESK,MENU,AUTO},code[3]={3,6,4};
        for(int i=0;i<3;i++){
            GraphicsPath p;Round(p,RectF(at[i].X,at[i].Y+4,22,22),10);
            if(on[i]){SolidBrush b(Color(255,255,156,203));g.FillPath(&b,&p);Pen k(Color(255,44,27,64),2.6f);k.SetStartCap(LineCapRound);k.SetEndCap(LineCapRound);
                PointF v[3]={{at[i].X+6,at[i].Y+15},{at[i].X+10,at[i].Y+19},{at[i].X+16.5f,at[i].Y+11}};g.DrawLines(&k,v,3);}
            else{SolidBrush b(Color(150,44,27,64));g.FillPath(&b,&p);Pen k(gHot==code[i]?Color(255,255,255,255):Color(120,255,255,255),1.4f);g.DrawPath(&k,&p);}
            g.DrawString(T(label[i]),-1,&text,RectF(at[i].X+32,at[i].Y,at[i].Width-30,30),&side,&soft);
        }
    }
    if(gStep>=0&&!gDone&&!gFail){
        RectF bar(44,404,672,12);GraphicsPath p;Round(p,bar,12);SolidBrush b(Color(176,44,27,64));g.FillPath(&b,&p);
        float w=(std::max)(12.f,bar.Width*gStep/kSteps);GraphicsPath q;Round(q,RectF(bar.X,bar.Y,w,12),12);
        SolidBrush f(Color(255,255,156,203));g.FillPath(&f,&q);
    }else{
        bool off=Options()&&(gPlace==REFUSED||gPlace==FULL);
        GraphicsPath p;Round(p,kGo,18);bool hot=gHot==1&&!off;
        SolidBrush f(hot?Color(255,255,255,255):Color(255,255,156,203));SolidBrush grey(Color(255,150,122,160));g.FillPath(off?(Brush*)&grey:(Brush*)&f,&p);
        g.DrawString(gFail?T(RETRY):gDone?T(gRemove?CLOSE:OPEN):T(gRemove?REMOVE:gUpdate?UPDATE:INSTALL),-1,&big,kGo,&mid,&night);
    }
    if(gHot==2){GraphicsPath p;Round(p,kX,12);SolidBrush b(Color(70,255,255,255));g.FillPath(&b,&p);}
    Pen x(Color(255,255,255,255),2);x.SetStartCap(LineCapRound);x.SetEndCap(LineCapRound);
    g.DrawLine(&x,kX.X+12,kX.Y+12,kX.X+24,kX.Y+24);g.DrawLine(&x,kX.X+24,kX.Y+12,kX.X+12,kX.Y+24);
    Graphics(dc).DrawImage(&buf,0,0);
}
static int Hit(LPARAM l){
    PointF p(GET_X_LPARAM(l)/gZoom,GET_Y_LPARAM(l)/gZoom);bool busy=gStep>=0&&!gDone&&!gFail;
    if(kX.Contains(p))return 2;
    if(!busy&&kGo.Contains(p))return 1;
    if(Options()&&kDesk.Contains(p))return 3;
    if(Options()&&kAuto.Contains(p))return 4;
    if(Options()&&(kPath.Contains(p)||kPick.Contains(p)))return 5;
    if(Options()&&kMenu.Contains(p))return 6;
    return 0;
}
static void Act(int h){
    bool busy=gStep>=0&&!gDone&&!gFail;
    if(h==2&&!busy)DestroyWindow(gWnd);
    if(h==3)gDesk=!gDesk;
    if(h==4)gAuto=!gAuto;
    if(h==5)Browse();
    if(h==6)gMenu=!gMenu;
    if(h==1){
        if(gDone){if(!gRemove)Start(gDir+L"\\VIceLink.exe",L"",0);DestroyWindow(gWnd);return;}
        // The place is looked at again: it can have changed since.
        if(!gRemove){gPlace=Look(gDir);if(gPlace==REFUSED||gPlace==FULL){gFail=false;gStep=-1;InvalidateRect(gWnd,nullptr,FALSE);return;}gOld=Known0();if(!lstrcmpiW(gOld.c_str(),gDir.c_str()))gOld.clear();}
        gFail=false;gStep=0;SetTimer(gWnd,1,90,nullptr);
    }
    InvalidateRect(gWnd,nullptr,FALSE);
}
static LRESULT CALLBACK Proc(HWND w,UINT m,WPARAM a,LPARAM l){
    switch(m){
    case WM_ERASEBKGND:return 1;
    case WM_PAINT:{PAINTSTRUCT p;Paint(BeginPaint(w,&p));EndPaint(w,&p);return 0;}
    case WM_MOUSEMOVE:{int h=Hit(l);if(h!=gHot){gHot=h;InvalidateRect(w,nullptr,FALSE);}TRACKMOUSEEVENT t{sizeof t,TME_LEAVE,w,0};TrackMouseEvent(&t);return 0;}
    case WM_MOUSELEAVE:gHot=0;InvalidateRect(w,nullptr,FALSE);return 0;
    case WM_SETCURSOR:if(LOWORD(l)==HTCLIENT){SetCursor(LoadCursorW(nullptr,gHot?IDC_HAND:IDC_ARROW));return TRUE;}break;
    case WM_LBUTTONDOWN:if(!Hit(l)){ReleaseCapture();SendMessageW(w,WM_NCLBUTTONDOWN,HTCAPTION,0);}return 0;
    case WM_LBUTTONUP:Act(Hit(l));return 0;
    case WM_KEYDOWN:if(a==VK_ESCAPE)Act(2);if(a==VK_RETURN&&(gStep<0||gDone||gFail))Act(1);return 0;
    case WM_TIMER:
        KillTimer(w,1);
        if(gStep<kSteps){if(Step(gStep)){gStep++;SetTimer(w,1,110,nullptr);}else gFail=true;}
        else gDone=true;
        InvalidateRect(w,nullptr,FALSE);return 0;
    case WM_CLOSE:Act(2);return 0;
    case WM_DESTROY:PostQuitMessage(0);return 0;
    }
    return DefWindowProcW(w,m,a,l);
}
int WINAPI wWinMain(HINSTANCE h,HINSTANCE,LPWSTR line,int){
    SetDefaultDllDirectories(LOAD_LIBRARY_SEARCH_SYSTEM32);   // started from Downloads: a DLL left there is never loaded
    gInst=h;SetProcessDpiAwarenessContext(DPI_AWARENESS_CONTEXT_SYSTEM_AWARE);
    if(FAILED(CoInitializeEx(nullptr,COINIT_APARTMENTTHREADED)))return 1;
    wchar_t me[MAX_PATH];GetModuleFileNameW(nullptr,me,MAX_PATH);
    gRemove=wcsstr(line,L"--uninstall")||Remover(me);bool quiet=wcsstr(line,L"/S");
    std::wstring asked;int words=0;LPWSTR* word=CommandLineToArgvW(GetCommandLineW(),&words);
    for(int i=1;word&&i<words;i++)if(!wcsncmp(word[i],L"--dir=",6)){asked=word[i]+6;while(!asked.empty()&&asked.back()==L'"')asked.pop_back();asked=Tidy(asked);if(asked.empty())return 2;}
    LocalFree(word);
    if(wcsstr(line,L"--give"))return Give(asked)?0:1;
    std::wstring here=me;here=here.substr(0,here.rfind(L'\\'));gOld=Known0();
    if(gRemove){
        // The folder that this copy is in, else the one Windows knows.
        gDir=!asked.empty()?asked:Remover(me)&&There(here+L"\\VIceLink.exe")?here:!gOld.empty()?gOld:Known(FOLDERID_LocalAppData)+L"\\Programs\\VIceLink";gOld.clear();
    }else{
        gDir=!asked.empty()?asked:!gOld.empty()?gOld:Known(FOLDERID_LocalAppData)+L"\\Programs\\VIceLink";gUpdate=!gOld.empty()&&!lstrcmpiW(gOld.c_str(),gDir.c_str());
        if(!gOld.empty()){gDesk=There(Known(FOLDERID_Desktop)+L"\\VIceLink.lnk");gMenu=There(Known(FOLDERID_Programs)+L"\\VIceLink.lnk");gAuto=RegGetValueW(HKEY_CURRENT_USER,kRun,L"VIceLink",RRF_RT_REG_SZ,nullptr,nullptr,nullptr)==ERROR_SUCCESS;}
        else if(quiet)gDesk=false;   // without a window nobody was asked: the Start menu only
        gPlace=Look(gDir);if(quiet&&gPlace!=GOOD)return gPlace==FULL?3:2;
        if(gUpdate)gOld.clear();
    }
    std::wstring first=gDir+L"\\Uninstall.exe";
    if(gRemove&&!lstrcmpiW(me,first.c_str())){
        // A program cannot delete itself: a copy in the temporary folder does the work.
        wchar_t t[MAX_PATH];GetTempPathW(MAX_PATH,t);SetCurrentDirectoryW(t); // a folder in use as current directory cannot be removed
        std::wstring copy=std::wstring(t)+L"VIceLink-Uninstall.exe";
        if(!CopyFileW(me,copy.c_str(),FALSE)){ // still in use by a window left open
            copy=std::wstring(t)+L"VIceLink-Uninstall-"+std::to_wstring(GetCurrentProcessId())+L".exe";if(!CopyFileW(me,copy.c_str(),FALSE))return 1;}
        Start(copy,((quiet?L"--uninstall /S --dir=\"":L"--uninstall --dir=\"")+gDir+L"\"").c_str(),0);return 0;
    }
    HANDLE one=CreateMutexW(nullptr,FALSE,L"Local\\VIceLinkSetup");
    if(quiet&&one)WaitForSingleObject(one,120000);
    if(quiet){
        // A shortcut that was removed on purpose does not come back with an update.
        bool ok=true;for(int i=0;i<kSteps&&ok;i++)ok=Step(i);
        // Update started by VIceLink: it comes back even if a file could not be replaced.
        if(!gRemove&&wcsstr(line,L"--restart"))Start(gDir+L"\\VIceLink.exe",wcsstr(line,L"--tray")?L"--tray":L"",0);
        return ok?0:1;
    }
    switch(PRIMARYLANGID(GetUserDefaultUILanguage())){case LANG_FRENCH:gLang=1;break;case LANG_GERMAN:gLang=2;break;case LANG_SPANISH:gLang=3;break;case LANG_ITALIAN:gLang=4;break;case LANG_RUSSIAN:gLang=5;break;}
    if(const wchar_t* p=wcsstr(line,L"--lang="))gLang=p[7]>=L'0'&&p[7]<=L'5'?p[7]-L'0':gLang;
    GdiplusStartupInput in;ULONG_PTR tok;GdiplusStartup(&tok,&in,nullptr);
    const void* p;DWORD n;
    if(Data(20,p,n)){HGLOBAL m=GlobalAlloc(GMEM_MOVEABLE,n);memcpy(GlobalLock(m),p,n);GlobalUnlock(m);IStream* s=nullptr;if(SUCCEEDED(CreateStreamOnHGlobal(m,TRUE,&s)))gBack=new Image(s);}
    if(Data(21,p,n)){gFonts=new PrivateFontCollection;gFonts->AddMemoryFont(p,n);INT got=0;static FontFamily f;if(gFonts->GetFamilies(1,&f,&got)==Ok&&got)gBold=&f;}
    gZoom=GetDpiForSystem()/96.f;
    WNDCLASSEXW c{sizeof c};c.style=CS_DROPSHADOW;c.lpfnWndProc=Proc;c.hInstance=h;c.lpszClassName=L"VIceLinkSetup";c.hIcon=LoadIconW(h,MAKEINTRESOURCEW(1));c.hCursor=LoadCursorW(nullptr,IDC_ARROW);RegisterClassExW(&c);
    int w=int(W*gZoom),t=int(H*gZoom);
    gWnd=CreateWindowExW(WS_EX_APPWINDOW,c.lpszClassName,L"VIceLink",WS_POPUP|WS_MINIMIZEBOX|WS_SYSMENU,(GetSystemMetrics(SM_CXSCREEN)-w)/2,(GetSystemMetrics(SM_CYSCREEN)-t)/2,w,t,nullptr,nullptr,h,nullptr);
    ShowWindow(gWnd,SW_SHOW);SetForegroundWindow(gWnd);
    MSG m;while(GetMessageW(&m,nullptr,0,0)>0){TranslateMessage(&m);DispatchMessageW(&m);}
    return 0;
}
