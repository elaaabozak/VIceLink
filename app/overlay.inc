// VIceLink over the game of any program (30/12/2026, the user). Alt + V puts this window above the game, Alt + V or a click on the game
// takes it back. Nothing is put in the game or in its program: it is the same window. The key is only taken while such a game is in front;
// with VI-Engine the launcher does it (game_social.inc). A game in exclusive full screen has to be in a borderless window.
namespace over{
static const int kKey=9;static UINT mods=MOD_ALT,vk='V';static bool refused=false;
static HWND game=nullptr;static bool open=false,taken=false,wasSeen=false;static WINDOWPLACEMENT before{};
static bool Allowed(){DWORD v=1,n=sizeof v;RegGetValueW(HKEY_CURRENT_USER,kSaved,L"Overlay",RRF_RT_REG_DWORD,nullptr,&v,&n);return v!=0;}
static std::wstring FileOf(HWND w){
    DWORD pid=0;GetWindowThreadProcessId(w,&pid);HANDLE p=pid?OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION,FALSE,pid):nullptr;if(!p)return L"";
    wchar_t s[MAX_PATH*2];DWORD n=MAX_PATH*2;const bool ok=QueryFullProcessImageNameW(p,0,s,&n);CloseHandle(p);return ok?std::wstring(s,n):L"";
}
// Full screen, but no game: Windows itself, the screenshot tools, the browsers and the video players (31/12/2026, the user).
static bool NoGame(const std::wstring& file,const wchar_t* base){
    wchar_t dir[MAX_PATH]=L"";const UINT n=GetWindowsDirectoryW(dir,MAX_PATH);
    if(n&&file.size()>n&&file[n]==L'\\'&&!_wcsnicmp(file.c_str(),dir,n))return true;
    for(auto e:{L"SnippingTool.exe",L"ScreenClippingHost.exe",L"ScreenSketch.exe",L"GameBar.exe",L"GameBarFTServer.exe",L"PowerToys.exe",L"ShareX.exe",L"Lightshot.exe",L"Greenshot.exe",L"Flameshot.exe",L"obs64.exe",
        L"NVIDIA Overlay.exe",L"NVIDIA Share.exe",L"chrome.exe",L"msedge.exe",L"firefox.exe",L"brave.exe",L"opera.exe",L"vivaldi.exe",L"vlc.exe",L"mpv.exe",L"mpc-hc64.exe",L"Microsoft.Media.Player.exe",L"Video.UI.exe",
        L"PhotosApp.exe",L"Photos.exe",L"Discord.exe",L"POWERPNT.EXE",L"Code.exe",L"devenv.exe"})if(!lstrcmpiW(base,e))return true;
    return false;
}
static bool Runner(HWND w){
    if(!w||w==gWnd)return false;const std::wstring file=FileOf(w);if(file.empty())return false;
    const auto base=PathFindFileNameW(file.c_str());
    if(!lstrcmpiW(base,L"VIEngine.exe"))return false; // The launcher owns that shortcut.
    for(const auto& item:library::entries)if(!lstrcmpiW(file.c_str(),item.second.target.c_str()))return true;
    if(KnownGame(base))return true;
    if(NoGame(file,base))return false;
    RECT rect{};MONITORINFO info{sizeof info};
    if(w!=GetShellWindow()&&w!=GetDesktopWindow()&&GetWindowRect(w,&rect)&&GetMonitorInfoW(MonitorFromWindow(w,MONITOR_DEFAULTTONEAREST),&info)&&EqualRect(&rect,&info.rcMonitor))return true;
    if(!lstrcmpiW(file.c_str(),runner::Path(L"own").c_str()))return true;
    const wchar_t* name=file.c_str()+file.rfind(L'\\')+1;
    for(const auto& k:runner::kKnown)if(!lstrcmpiW(name,k.exe))return true;
    for(auto n:{L"victory.exe",L"victory-amd.exe",L"bandaid.exe",L"pegasus.exe",L"miranda.exe",L"shadder.exe",L"minixs.exe",L"luna.exe",L"leonida.exe"})if(!lstrcmpiW(name,n))return true;
    return false;
}
static void Close(bool back){
    if(!open)return;
    open=false;SetWindowLongPtrW(gWnd,GWL_STYLE,(GetWindowLongPtrW(gWnd,GWL_STYLE)&~LONG_PTR(WS_POPUP))|WS_OVERLAPPEDWINDOW);
    SetWindowPos(gWnd,HWND_NOTOPMOST,0,0,0,0,SWP_NOMOVE|SWP_NOSIZE|SWP_NOACTIVATE|SWP_FRAMECHANGED);
    if(!wasSeen)ShowWindow(gWnd,SW_HIDE);
    before.showCmd=!wasSeen?SW_HIDE:before.showCmd==SW_SHOWMAXIMIZED?SW_SHOWMAXIMIZED:SW_SHOWMINNOACTIVE;
    SetWindowPlacement(gWnd,&before);
    if(back&&IsWindow(game))SetForegroundWindow(game);
    // Behind the game again, not reduced: it may be on another screen.
    if(wasSeen&&before.showCmd==SW_SHOWMINNOACTIVE){before.showCmd=SW_SHOWNOACTIVATE;SetWindowPlacement(gWnd,&before);if(IsWindow(game))SetWindowPos(gWnd,game,0,0,0,0,SWP_NOMOVE|SWP_NOSIZE|SWP_NOACTIVATE);}
    Fit();
}
static void Open(){
    if(open||gFull||!Runner(GetForegroundWindow()))return;
    game=GetForegroundWindow();RECT r{};if(!GetWindowRect(game,&r))return;
    before={sizeof before};if(!GetWindowPlacement(gWnd,&before))return;
    wasSeen=IsWindowVisible(gWnd)&&!IsIconic(gWnd);
    const int w=int(r.right-r.left)*86/100,h=int(r.bottom-r.top)*88/100;if(w<480||h<360)return;
    open=true;SetWindowLongPtrW(gWnd,GWL_STYLE,(GetWindowLongPtrW(gWnd,GWL_STYLE)&~LONG_PTR(WS_OVERLAPPEDWINDOW))|WS_POPUP);
    if(IsIconic(gWnd)||IsZoomed(gWnd))ShowWindow(gWnd,SW_SHOWNOACTIVATE);
    SetWindowPos(gWnd,HWND_TOPMOST,r.left+(r.right-r.left-w)/2,r.top+(r.bottom-r.top-h)/2,w,h,SWP_FRAMECHANGED|SWP_SHOWWINDOW);
    SetForegroundWindow(gWnd);Fit();Focus();
    // Which game it is: the page shows its tab. A program that runs the game (not a known game itself) is GTA VI.
    const std::wstring file=FileOf(game);bool port=!file.empty()&&!lstrcmpiW(file.c_str(),runner::Path(L"own").c_str());
    const wchar_t* name=PathFindFileNameW(file.c_str());for(const auto& k:runner::kKnown)if(!lstrcmpiW(name,k.exe))port=true;
    const std::wstring which=port?L"gta6":KnownGame(name)?GameOn():L"";if(!which.empty())Tell(L"OVER\t"+which);
}
// Every second and a half: is such a game in front?
static void Look(){
    if(open)return;
    const bool want=vk&&Allowed()&&Runner(GetForegroundWindow());
    if(want&&!taken){
        taken=RegisterHotKey(gWnd,kKey,mods|MOD_NOREPEAT,vk);
        if(!taken&&!refused)Tell(L"HOTKEY\t4\t0");
        refused=!taken;
        // Said once for each game started: the overlay is there, and its key.
        static DWORD told=0;DWORD pid=0;GetWindowThreadProcessId(GetForegroundWindow(),&pid);
        if(taken&&pid!=told){
            told=pid;std::wstring key;
            for(auto [bit,name]:{std::pair<UINT,const wchar_t*>{MOD_CONTROL,L"Ctrl + "},{MOD_ALT,L"Alt + "},{MOD_SHIFT,T(L"Shift + ",L"Maj + ")},{MOD_WIN,L"Win + "}})if(mods&bit)key+=name;
            wchar_t s[48]=L"";if(vk>='0'&&vk<='9'||vk>='A'&&vk<='Z'){s[0]=wchar_t(vk);s[1]=0;}else GetKeyNameTextW(LONG(MapVirtualKeyW(vk,MAPVK_VK_TO_VSC)<<16),s,48);
            Toast(L"TOAST\twon\tVIceLink\t"+key+s+T(L": show the VIceLink overlay",L" : afficher l'overlay VIceLink"));
        }
    }
    else if(!want&&taken){UnregisterHotKey(gWnd,kKey);taken=false;}
}
static void End(){if(taken)UnregisterHotKey(gWnd,kKey);taken=false;}
}
