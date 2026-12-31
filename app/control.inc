// ---- Help on this PC: a friend moves the mouse and the keyboard, during a call where this person shares a whole screen.
// The page only passes the wish on. The question is asked HERE, in a window of the application, each time; without a yes given here
// nothing moves, whatever the page says. While it lasts a band stays on top with its button, and Escape on the real keyboard cuts at once.
// VIceLink never runs as an administrator: Windows keeps the programs that do, and its own security screens, out of reach.
namespace help{
enum{Off,Asking,On};
static int state=Off;static HWND win=nullptr;static std::wstring who;static RECT screen{};static ULONGLONG born=0,heard=0;static int hot=0;
static bool held[256]{};static unsigned buttons=0;
static void Send(INPUT& i){SendInput(1,&i,sizeof i);}
static void Key(WORD vk,bool down){
    INPUT i{};i.type=INPUT_KEYBOARD;i.ki.wVk=vk;i.ki.wScan=WORD(MapVirtualKeyW(vk,MAPVK_VK_TO_VSC));i.ki.dwFlags=down?0:KEYEVENTF_KEYUP;
    // The keys of the block between the letters and the numbers, and the Windows keys, are "extended" ones.
    if((vk>=VK_PRIOR&&vk<=VK_DOWN)||vk==VK_INSERT||vk==VK_DELETE||vk==VK_LWIN||vk==VK_RWIN||vk==VK_APPS||vk==VK_DIVIDE||vk==VK_NUMLOCK||vk==VK_RCONTROL||vk==VK_RMENU||vk==VK_SNAPSHOT)i.ki.dwFlags|=KEYEVENTF_EXTENDEDKEY;
    held[vk&255]=down;Send(i);
}
static void Button(int n,bool down){
    static const DWORD d[5]={MOUSEEVENTF_LEFTDOWN,MOUSEEVENTF_MIDDLEDOWN,MOUSEEVENTF_RIGHTDOWN,MOUSEEVENTF_XDOWN,MOUSEEVENTF_XDOWN},u[5]={MOUSEEVENTF_LEFTUP,MOUSEEVENTF_MIDDLEUP,MOUSEEVENTF_RIGHTUP,MOUSEEVENTF_XUP,MOUSEEVENTF_XUP};
    if(n<0||n>4)return;INPUT i{};i.type=INPUT_MOUSE;i.mi.dwFlags=down?d[n]:u[n];if(n>2)i.mi.mouseData=n==3?XBUTTON1:XBUTTON2;
    if(GetSystemMetrics(SM_SWAPBUTTON)&&(n==0||n==2))i.mi.dwFlags=down?d[2-n]:u[2-n];   // a left-handed mouse
    if(down)buttons|=1u<<n;else buttons&=~(1u<<n);Send(i);
}
static void Release(){for(int k=0;k<256;k++)if(held[k])Key(WORD(k),false);for(int n=0;n<5;n++)if(buttons>>n&1)Button(n,false);}
static void Ear(bool on){RAWINPUTDEVICE r{1,6,DWORD(on?RIDEV_INPUTSINK:RIDEV_REMOVE),on?win:nullptr};RegisterRawInputDevices(&r,1,sizeof r);}
static void End(const wchar_t* say){
    if(state==Off)return;
    if(state==On){Release();Ear(false);}
    state=Off;HWND w=win;win=nullptr;if(w)DestroyWindow(w);if(say)Tell(say);
}
static RECT Yes(){return RECT{CardPx(236),CardPx(142),CardPx(436),CardPx(182)};}
static RECT No(){return RECT{CardPx(24),CardPx(142),CardPx(224),CardPx(182)};}
static RECT Cut(HWND w){RECT r;GetClientRect(w,&r);return RECT{r.right-CardPx(108),CardPx(6),r.right-CardPx(8),r.bottom-CardPx(6)};}
static void Paint(HDC dc,HWND w){
    RECT r;GetClientRect(w,&r);
    TRIVERTEX v[2]={{0,0,0x2e00,0x1600,0x4400,0},{r.right,r.bottom,0x5a00,0x2600,0x5c00,0}};GRADIENT_RECT g{0,1};GradientFill(dc,v,2,&g,1,GRADIENT_FILL_RECT_H);
    auto fill=[&](RECT at,COLORREF c){HBRUSH b=CreateSolidBrush(c);FillRect(dc,&at,b);DeleteObject(b);};
    auto say=[&](const std::wstring& t,int px,int weight,COLORREF c,RECT at,UINT how){
        HFONT f=CreateFontW(-CardPx(px),0,0,0,weight,FALSE,FALSE,FALSE,DEFAULT_CHARSET,OUT_DEFAULT_PRECIS,CLIP_DEFAULT_PRECIS,CLEARTYPE_QUALITY,DEFAULT_PITCH,L"Segoe UI");
        HGDIOBJ was=SelectObject(dc,f);SetBkMode(dc,TRANSPARENT);SetTextColor(dc,c);DrawTextW(dc,t.c_str(),-1,&at,how|DT_NOPREFIX);SelectObject(dc,was);DeleteObject(f);
    };
    const UINT mid=DT_CENTER|DT_VCENTER|DT_SINGLELINE;
    if(state==On){
        fill(RECT{0,0,CardPx(4),r.bottom},RGB(255,61,154));
        say(who+T(L" controls this PC  \u00B7  Esc to stop",L" contrôle ce PC  \u00B7  Échap pour couper"),14,FW_BOLD,RGB(255,255,255),RECT{CardPx(18),0,Cut(w).left-CardPx(8),r.bottom},DT_LEFT|DT_VCENTER|DT_SINGLELINE|DT_END_ELLIPSIS);
        fill(Cut(w),hot==1?RGB(255,110,180):RGB(255,61,154));say(T(L"Stop",L"Arrêter"),14,FW_BOLD,RGB(255,255,255),Cut(w),mid);return;
    }
    fill(RECT{0,0,r.right,CardPx(4)},RGB(255,61,154));
    say(who+T(L" asks to control your PC",L" demande à contrôler ton PC"),19,FW_BOLD,RGB(255,255,255),RECT{CardPx(24),CardPx(22),r.right-CardPx(24),CardPx(50)},DT_LEFT|DT_SINGLELINE|DT_END_ELLIPSIS);
    say(T(L"This person will move your mouse and your keyboard, as if they sat here. Accept only somebody you trust. You can stop at any time with Esc.",L"Cette personne pourra bouger ta souris et taper au clavier, comme si elle était devant ton PC. N’accepte que quelqu’un en qui tu as confiance. Tu peux couper à tout moment avec Échap."),14,FW_NORMAL,RGB(232,220,246),RECT{CardPx(24),CardPx(58),r.right-CardPx(24),CardPx(134)},DT_LEFT|DT_WORDBREAK);
    fill(No(),hot==2?RGB(255,110,180):RGB(255,61,154));say(T(L"Refuse",L"Refuser"),15,FW_BOLD,RGB(255,255,255),No(),mid);
    fill(Yes(),hot==1?RGB(118,84,150):RGB(92,62,122));say(T(L"Accept",L"Accepter"),15,FW_BOLD,RGB(255,255,255),Yes(),mid);
}
static void Start(){
    state=On;hot=0;heard=GetTickCount64();ZeroMemory(held,sizeof held);buttons=0;
    // In the middle of the top of the shared screen; it never takes the keyboard.
    SetWindowLongPtrW(win,GWL_EXSTYLE,WS_EX_TOPMOST|WS_EX_TOOLWINDOW|WS_EX_NOACTIVATE);
    const int w=CardPx(470),h=CardPx(40);SetWindowPos(win,HWND_TOPMOST,(screen.left+screen.right-w)/2,screen.top+CardPx(6),w,h,SWP_NOACTIVATE|SWP_SHOWWINDOW|SWP_FRAMECHANGED);
    InvalidateRect(win,nullptr,TRUE);Ear(true);Tell(L"CONTROL\tyes");
}
static LRESULT CALLBACK WinProc(HWND w,UINT m,WPARAM a,LPARAM b){
    switch(m){
    case WM_ERASEBKGND:return 1;
    case WM_PAINT:{PAINTSTRUCT p;HDC dc=BeginPaint(w,&p);RECT r;GetClientRect(w,&r);HDC mem=CreateCompatibleDC(dc);HBITMAP bmp=CreateCompatibleBitmap(dc,r.right,r.bottom);HGDIOBJ was=SelectObject(mem,bmp);Paint(mem,w);BitBlt(dc,0,0,r.right,r.bottom,mem,0,0,SRCCOPY);SelectObject(mem,was);DeleteObject(bmp);DeleteDC(mem);EndPaint(w,&p);return 0;}
    case WM_MOUSEACTIVATE:return MA_NOACTIVATE;
    case WM_MOUSEMOVE:{POINT p{(short)LOWORD(b),(short)HIWORD(b)};RECT y=state==On?Cut(w):Yes(),n=No();int now=PtInRect(&y,p)?1:state==Asking&&PtInRect(&n,p)?2:0;if(now!=hot){hot=now;InvalidateRect(w,nullptr,FALSE);}return 0;}
    case WM_LBUTTONUP:{
        POINT p{(short)LOWORD(b),(short)HIWORD(b)};RECT y=Yes(),n=No(),c=Cut(w);
        if(state==On){if(PtInRect(&c,p))End(L"CONTROL\toff");return 0;}
        if(PtInRect(&n,p)){End(L"CONTROL\tno");return 0;}
        // A click already on its way when the window came up is not a yes.
        if(PtInRect(&y,p)&&GetTickCount64()-born>900)Start();
        return 0;}
    case WM_INPUT:{
        RAWINPUT r{};UINT n=sizeof r;
        // hDevice is empty for what SendInput types: only the real keyboard cuts.
        if(state==On&&GetRawInputData((HRAWINPUT)b,RID_INPUT,&r,&n,sizeof(RAWINPUTHEADER))!=UINT(-1)&&r.header.dwType==RIM_TYPEKEYBOARD&&r.header.hDevice&&r.data.keyboard.VKey==VK_ESCAPE&&!(r.data.keyboard.Flags&RI_KEY_BREAK))PostMessageW(w,WM_APP,0,0);
        break;}
    case WM_APP:End(L"CONTROL\toff");return 0;
    case WM_TIMER:
        if(state==Asking&&GetTickCount64()-born>30000){End(L"CONTROL\tno");return 0;}
        if(state==On&&(!gCall||GetTickCount64()-heard>8000)){End(L"CONTROL\toff");return 0;}
        if(state==On)SetWindowPos(w,HWND_TOPMOST,0,0,0,0,SWP_NOMOVE|SWP_NOSIZE|SWP_NOACTIVATE);
        return 0;
    case WM_CLOSE:End(state==On?L"CONTROL\toff":L"CONTROL\tno");return 0;
    }
    return DefWindowProcW(w,m,a,b);
}
// The screen that is shared: its number in the list of Windows, as the browser counts them.
static RECT ScreenOf(int n){
    DISPLAY_DEVICEW d{};d.cb=sizeof d;DEVMODEW m{};m.dmSize=sizeof m;
    if(n>=0&&n<16&&EnumDisplayDevicesW(nullptr,DWORD(n),&d,0)&&(d.StateFlags&DISPLAY_DEVICE_ACTIVE)&&EnumDisplaySettingsExW(d.DeviceName,ENUM_CURRENT_SETTINGS,&m,0))
        return RECT{m.dmPosition.x,m.dmPosition.y,m.dmPosition.x+LONG(m.dmPelsWidth),m.dmPosition.y+LONG(m.dmPelsHeight)};
    return RECT{0,0,GetSystemMetrics(SM_CXSCREEN),GetSystemMetrics(SM_CYSCREEN)};
}
static void Ask(const std::wstring& s){
    // ask <screen> <name>
    size_t at=s.find(L'\t');if(at==std::wstring::npos||state!=Off||!gCall||!gTest.empty()){if(state==Off)Tell(L"CONTROL\tno");return;}
    who=s.substr(at+1,24);for(auto& c:who)if(c<32)c=L' ';if(who.empty()){Tell(L"CONTROL\tno");return;}
    screen=ScreenOf(_wtoi(s.c_str()));
    static const ATOM made=[]{WNDCLASSW c{};c.style=CS_DROPSHADOW;c.lpfnWndProc=WinProc;c.hInstance=GetModuleHandleW(nullptr);c.hCursor=LoadCursorW(nullptr,IDC_ARROW);c.lpszClassName=L"VIceLinkHelp";return RegisterClassW(&c);}();
    const int w=CardPx(460),h=CardPx(206);
    win=made?CreateWindowExW(WS_EX_TOPMOST|WS_EX_TOOLWINDOW|WS_EX_NOACTIVATE,L"VIceLinkHelp",kName,WS_POPUP,(screen.left+screen.right-w)/2,(screen.top+screen.bottom-h)/2,w,h,nullptr,nullptr,GetModuleHandleW(nullptr),nullptr):nullptr;
    if(!win){Tell(L"CONTROL\tno");return;}
    state=Asking;hot=0;born=GetTickCount64();SetTimer(win,1,500,nullptr);ShowWindow(win,SW_SHOWNOACTIVATE);MessageBeep(MB_ICONQUESTION);
}
static void Order(const std::wstring& s){
    if(Starts(s,L"ask\t")){Ask(s.substr(4));return;}
    if(s==L"stop"){End(nullptr);return;}
    if(state!=On)return;
    heard=GetTickCount64();int x=0,y=0;
    if(swscanf(s.c_str(),L"m\t%d\t%d",&x,&y)==2){
        x=std::min(65535,std::max(0,x));y=std::min(65535,std::max(0,y));
        const double px=screen.left+x/65535.0*(screen.right-screen.left-1),py=screen.top+y/65535.0*(screen.bottom-screen.top-1);
        const int vx=GetSystemMetrics(SM_XVIRTUALSCREEN),vy=GetSystemMetrics(SM_YVIRTUALSCREEN),vw=GetSystemMetrics(SM_CXVIRTUALSCREEN),vh=GetSystemMetrics(SM_CYVIRTUALSCREEN);
        INPUT i{};i.type=INPUT_MOUSE;i.mi.dx=LONG((px-vx+.5)*65536/vw);i.mi.dy=LONG((py-vy+.5)*65536/vh);i.mi.dwFlags=MOUSEEVENTF_MOVE|MOUSEEVENTF_ABSOLUTE|MOUSEEVENTF_VIRTUALDESK;Send(i);
    }else if(swscanf(s.c_str(),L"b\t%d\t%d",&x,&y)==2)Button(x,y!=0);
    else if(swscanf(s.c_str(),L"w\t%d\t%d",&x,&y)==2){
        for(int k=0;k<2;k++)if(int d=std::min(1200,std::max(-1200,k?y:x))){INPUT i{};i.type=INPUT_MOUSE;i.mi.dwFlags=k?MOUSEEVENTF_WHEEL:MOUSEEVENTF_HWHEEL;i.mi.mouseData=DWORD(k?-d:d);Send(i);}
    }else if(swscanf(s.c_str(),L"k\t%d\t%d",&x,&y)==2){if(x>7&&x<255)Key(WORD(x),y!=0);}
    else if(Starts(s,L"t\t")&&s.size()<=6){
        // A letter as it is written there, whatever the keyboard here. The keys that would make a shortcut of it are let go first.
        for(int vk:{VK_CONTROL,VK_LCONTROL,VK_RCONTROL,VK_MENU,VK_LMENU,VK_RMENU,VK_LWIN,VK_RWIN})if(held[vk])Key(WORD(vk),false);
        for(size_t n=2;n<s.size();n++)for(int up=0;up<2;up++){INPUT i{};i.type=INPUT_KEYBOARD;i.ki.wScan=s[n];i.ki.dwFlags=KEYEVENTF_UNICODE|(up?KEYEVENTF_KEYUP:0);Send(i);}
    }
}
}
