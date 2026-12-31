// VIceLink for Windows: its own window, with a tray icon. The whole page (code, pictures, fonts) is in this program (carry.mjs):
// the site only gives the data. Each file is answered here at its usual address, https://<site>/..., so accounts, cookies and
// links stay the same as on the site, and the site needs no opening for another origin.
#define NOMINMAX
#include "site.h"
#include <windows.h>
#include <shellapi.h>
#include <shlobj.h>
#include <dwmapi.h>
#include <winhttp.h>
#include <bcrypt.h>
#include <wincrypt.h>
#include <shlwapi.h>
#include <algorithm>
#include <cmath>
#include <cstdio>
#include <functional>
#include <map>
#include <string>
#include <vector>
namespace Gdiplus{using std::min;using std::max;}
#include <gdiplus.h>
#include "WebView2.h"
#include "version.h"

// MinGW does not read the identifiers written in the MSVC way.
#ifdef __MINGW32__
#define ID(X) template<> const GUID& __mingw_uuidof<X>(){return IID_##X;}
ID(ICoreWebView2CreateCoreWebView2ControllerCompletedHandler)
ID(ICoreWebView2CreateCoreWebView2EnvironmentCompletedHandler)
ID(ICoreWebView2DocumentTitleChangedEventHandler)
ID(ICoreWebView2NavigationCompletedEventHandler)
ID(ICoreWebView2NavigationStartingEventHandler)
ID(ICoreWebView2NewWindowRequestedEventHandler)
ID(ICoreWebView2PermissionRequestedEventHandler)
ID(ICoreWebView2ProcessFailedEventHandler)
ID(ICoreWebView2Controller2)
ID(ICoreWebView2Settings2)
ID(ICoreWebView2WebMessageReceivedEventHandler)
ID(ICoreWebView2AcceleratorKeyPressedEventHandler)
ID(ICoreWebView2ContainsFullScreenElementChangedEventHandler)
ID(ICoreWebView2HistoryChangedEventHandler)
ID(ICoreWebView2SourceChangedEventHandler)
ID(ICoreWebView2WindowCloseRequestedEventHandler)
ID(ICoreWebView2WebResourceRequestedEventHandler)
ID(ICoreWebView2ExecuteScriptCompletedHandler)
#undef ID
#endif

static const wchar_t kHome[]=VL_SITE L"/visocial",kName[]=L"VIceLink";
static const wchar_t kRun[]=L"Software\\Microsoft\\Windows\\CurrentVersion\\Run";
// --test="FOLDER" [--offline]: a trial beside the real one. Its own data, no tray icon, no update, a window outside the screen;
// it writes page.png and result.txt in the folder, then closes by itself.
static std::wstring gTest;static bool gNoNet;
static const wchar_t *kClass=L"VIceLinkWindow",*kSaved=L"Software\\VIceLink";
static const UINT WM_TRAY=WM_APP+1,WM_UPDATE=WM_APP+4,WM_MOD=WM_APP+6,WM_SOUND=WM_APP+7,WM_RUNNER=WM_APP+8;
static UINT gShow,gServers,gTaskbar,gButton;
static HWND gWnd;
static ICoreWebView2Controller* gCtrl;
static ICoreWebView2* gPage;
static ICoreWebView2Environment* gEnv;
static bool gQuit,gOffline,gCall;
static ULONGLONG gLooked;   // when the splash last looked for a new version, 0: not yet
static std::wstring gFound;   // a newer version that is not taken yet: the page says it
static volatile int gTaken;   // what is downloaded of it, in percent
static NOTIFYICONDATAW gTray{sizeof gTray};
// The language of the page once it has said it (kept for the next start), Windows' until then.
static int gFrench=-1;
static bool French(){
    if(gFrench<0){DWORD v=2,n=sizeof v;RegGetValueW(HKEY_CURRENT_USER,kSaved,L"French",RRF_RT_REG_DWORD,nullptr,&v,&n);gFrench=v<2?int(v):PRIMARYLANGID(GetUserDefaultUILanguage())==LANG_FRENCH;}
    return gFrench==1;
}
static const wchar_t* T(const wchar_t* en,const wchar_t* fr){return French()?fr:en;}
#include "theme_box.inc"
#include "mods.inc"
#include "sound.inc"
#include <shobjidl.h>
#include "runner.inc"
#include "library.inc"
static int ThemeBox(HWND owner,const wchar_t* text,const wchar_t* title,UINT type){
    const wchar_t* const words[4]={L"OK",T(L"Yes",L"Oui"),T(L"No",L"Non"),T(L"Cancel",L"Annuler")};
    return theme_box::Ask(owner,text,title,type,words);
}

// One small COM handler for every WebView2 event.
template<class I,class R,class A> struct Hook final:I{
    using F=std::function<HRESULT(R,A)>;LONG n=1;F f;
    explicit Hook(F x):f(std::move(x)){}
    HRESULT STDMETHODCALLTYPE QueryInterface(REFIID id,void** p) override{
        if(id==IID_IUnknown||id==__uuidof(I)){*p=this;AddRef();return S_OK;}
        *p=nullptr;return E_NOINTERFACE;
    }
    ULONG STDMETHODCALLTYPE AddRef() override{return InterlockedIncrement(&n);}
    ULONG STDMETHODCALLTYPE Release() override{ULONG r=InterlockedDecrement(&n);if(!r)delete this;return r;}
    HRESULT STDMETHODCALLTYPE Invoke(R a,A b) override{return f(a,b);}
};

static bool Starts(const std::wstring& s,const wchar_t* p){return s.rfind(p,0)==0;}
static std::wstring Take(LPWSTR p){std::wstring s=p?p:L"";CoTaskMemFree(p);return s;}
static bool Ours(const std::wstring& u){return Starts(u,VL_SITE L"/");}
// ---- What the program carries, and what it keeps.
struct Carried{const wchar_t* path;int id;const wchar_t* type;};
static const Carried kCarried[]={
#include "carry.h"
};
static std::wstring Home(){   // where the data of this person is
    if(!gTest.empty())return gTest;
    PWSTR base=nullptr;SHGetKnownFolderPath(FOLDERID_LocalAppData,0,nullptr,&base);return Take(base)+L"\\VIceLink";
}
// The last known channels and messages, for a start without a connection. One file for each, that only this Windows account can read (DPAPI).
static std::wstring Store(){return Home()+L"\\Store";}
static const size_t kMost=4u<<20;
static bool KeyOk(const std::wstring& k){
    if(k.empty()||k.size()>60)return false;
    for(wchar_t c:k)if(!((c>=L'a'&&c<=L'z')||(c>=L'0'&&c<=L'9')||c==L'-'||c==L'_'||c==L'.')||k[0]==L'.')return false;
    return true;
}
static void Keep(const std::wstring& key,const std::wstring& text){
    if(!KeyOk(key)||text.size()>kMost)return;
    int n=WideCharToMultiByte(CP_UTF8,0,text.data(),int(text.size()),nullptr,0,nullptr,nullptr);std::string b(size_t(n),0);
    WideCharToMultiByte(CP_UTF8,0,text.data(),int(text.size()),&b[0],n,nullptr,nullptr);
    DATA_BLOB in{DWORD(b.size()),(BYTE*)&b[0]},out{};
    if(!CryptProtectData(&in,nullptr,nullptr,nullptr,nullptr,CRYPTPROTECT_UI_FORBIDDEN,&out))return;
    CreateDirectoryW(Store().c_str(),nullptr);std::wstring to=Store()+L"\\"+key+L".dat",part=to+L".new";DWORD done=0;
    HANDLE f=CreateFileW(part.c_str(),GENERIC_WRITE,0,nullptr,CREATE_ALWAYS,FILE_ATTRIBUTE_NORMAL,nullptr);
    if(f!=INVALID_HANDLE_VALUE){
        BOOL ok=WriteFile(f,out.pbData,out.cbData,&done,nullptr)&&done==out.cbData;CloseHandle(f);
        if(!ok||!MoveFileExW(part.c_str(),to.c_str(),MOVEFILE_REPLACE_EXISTING))DeleteFileW(part.c_str());
    }
    LocalFree(out.pbData);
}
static bool Recall(const std::wstring& key,std::string& text){
    if(!KeyOk(key))return false;
    HANDLE f=CreateFileW((Store()+L"\\"+key+L".dat").c_str(),GENERIC_READ,FILE_SHARE_READ,nullptr,OPEN_EXISTING,0,nullptr);if(f==INVALID_HANDLE_VALUE)return false;
    DWORD size=GetFileSize(f,nullptr),got=0;std::string b(size<kMost*4?size:0,0);
    BOOL ok=!b.empty()&&ReadFile(f,&b[0],DWORD(b.size()),&got,nullptr)&&got==b.size();CloseHandle(f);if(!ok)return false;
    DATA_BLOB in{DWORD(b.size()),(BYTE*)&b[0]},out{};
    if(!CryptUnprotectData(&in,nullptr,nullptr,nullptr,nullptr,CRYPTPROTECT_UI_FORBIDDEN,&out))return false;
    text.assign((char*)out.pbData,out.cbData);LocalFree(out.pbData);return true;
}
// Only the channels in ",a,b,c," stay. Empty: nothing stays.
static void Sweep(const std::wstring& stay){
    WIN32_FIND_DATAW d;HANDLE h=FindFirstFileW((Store()+L"\\*").c_str(),&d);if(h==INVALID_HANDLE_VALUE)return;
    do{
        std::wstring n=d.cFileName;if(d.dwFileAttributes&FILE_ATTRIBUTE_DIRECTORY||n.size()<4)continue;
        std::wstring key=n.substr(0,n.rfind(L".dat"));
        if(stay.empty()||(Starts(key,L"room-")&&stay.find(L","+key.substr(5)+L",")==std::wstring::npos))DeleteFileW((Store()+L"\\"+n).c_str());
    }while(FindNextFileW(h,&d));
    FindClose(h);
}
static HRESULT Reply(ICoreWebView2WebResourceRequestedEventArgs* a,const void* p,size_t n,int code,const std::wstring& head){
    IStream* s=SHCreateMemStream((const BYTE*)p,UINT(n));ICoreWebView2WebResourceResponse* r=nullptr;
    if(SUCCEEDED(gEnv->CreateWebResourceResponse(s,code,code==200?L"OK":L"Not Found",head.c_str(),&r))&&r){a->put_Response(r);r->Release();}
    if(s)s->Release();
    return S_OK;
}
// Every request of the window for a file of the page: from this program. Anything else, such as /api/, goes to the site.
static HRESULT Asked(ICoreWebView2WebResourceRequestedEventArgs* a){
    ICoreWebView2WebResourceRequest* q=nullptr;if(FAILED(a->get_Request(&q))||!q)return S_OK;
    LPWSTR u=nullptr,m=nullptr;q->get_Uri(&u);q->get_Method(&m);q->Release();std::wstring url=Take(u),how=Take(m);
    if(!Ours(url)||(how!=L"GET"&&how!=L"HEAD"))return S_OK;
    std::wstring path=url.substr(15);path=path.substr(0,path.find(L'#'));size_t ask=path.find(L'?');std::wstring query=ask==std::wstring::npos?L"":path.substr(ask+1);path=path.substr(0,ask);
    const std::wstring same=L"Cache-Control: no-store\r\nX-Content-Type-Options: nosniff\r\nCross-Origin-Resource-Policy: same-origin";
    if(path==L"/app/cover"){
        auto bytes=library::Cover(Starts(query,L"id=")?query.substr(3):L"");
        return Reply(a,bytes.data(),bytes.size(),bytes.empty()?404:200,L"Content-Type: image/jpeg\r\n"+same);
    }
    if(path==L"/app/store"){
        std::string text;bool ok=Starts(query,L"k=")&&Recall(query.substr(2),text);
        return Reply(a,text.data(),text.size(),ok?200:404,L"Content-Type: application/json; charset=utf-8\r\n"+same);
    }
    if(path==L"/visocial"||path==L"/visocial/")path=L"/visocial.html";
    for(const Carried& c:kCarried)if(path==c.path){
        HRSRC r=FindResourceW(nullptr,MAKEINTRESOURCEW(c.id),(LPCWSTR)RT_RCDATA);if(!r)return S_OK;
        std::wstring head=std::wstring(L"Content-Type: ")+c.type+L"\r\n"+same;
        // The same rules as on the site (server.mjs).
        if(path==L"/visocial.html")head+=L"\r\nContent-Security-Policy: default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; img-src 'self' blob: data: https://shared.fastly.steamstatic.com https://cdn.akamai.steamstatic.com https://images.gog-statics.com https://static-cdn.jtvnw.net https://*.giphy.com https://i.ytimg.com; media-src 'self' blob:; frame-src https://www.youtube-nocookie.com https://open.spotify.com; connect-src 'self' https://api.giphy.com; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'"
            L"\r\nReferrer-Policy: strict-origin-when-cross-origin\r\nPermissions-Policy: microphone=(self), camera=()";
        else if(path==L"/legal.html")head+=L"\r\nContent-Security-Policy: default-src 'self'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'\r\nReferrer-Policy: no-referrer";
        return Reply(a,LockResource(LoadResource(nullptr,r)),SizeofResource(nullptr,r),200,head);
    }
    return S_OK;
}
// Only VIceLink and its legal page stay in the window. Everything else goes to the browser.
static bool Inside(const std::wstring& u){
    return u==kHome||Starts(u,VL_SITE L"/visocial?")||Starts(u,VL_SITE L"/visocial#")||Starts(u,VL_SITE L"/visocial/")||
        Starts(u,VL_SITE L"/visocial.html")||Starts(u,VL_SITE L"/legal.html")||Starts(u,L"data:text/html")||u==L"about:blank";
}
static void Outside(const std::wstring& u){
    if(Starts(u,L"https://")||Starts(u,L"http://"))ShellExecuteW(nullptr,L"open",u.c_str(),nullptr,nullptr,SW_SHOWNORMAL);
    // A server of the page: the launcher opens it in multiplayer. An address and a port, nothing else (the launcher checks them again).
    // The other projects of the Servers page, with their own launcher: a name or an address, and a port.
    else for(const wchar_t* p:{L"vimp://connect/",L"sixmp://connect/"})if(Starts(u,p)&&u.size()<=290&&u.find_first_not_of(L"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.-:",wcslen(p))==std::wstring::npos){ShellExecuteW(nullptr,L"open",u.c_str(),nullptr,nullptr,SW_SHOWNORMAL);return;}
    if(Starts(u,L"vimp://join/")&&u.size()<=33&&u.find_first_not_of(L"0123456789.:",12)==std::wstring::npos)ShellExecuteW(nullptr,L"open",u.c_str(),nullptr,nullptr,SW_SHOWNORMAL);
}
// ---- Internet tabs. The page draws the tabs and the address bar; each site has its own view, placed below them in its own child window.
// A site never talks to the app: no messages, no host objects. The page only gives http and https addresses.
struct Site{HWND host;ICoreWebView2Controller* ctrl;ICoreWebView2* view;std::wstring first;bool full;};
static std::map<int,Site> gSites;
static int gFront;static RECT gPlace;static bool gCover;   // the site shown, where, and whether the page itself is in full screen
static std::wstring InviteLink(const wchar_t* line);
static void Tell(const std::wstring& s){if(gPage)gPage->PostWebMessageAsString(s.c_str());}
static bool Web(const std::wstring& u){return u.size()<4000&&(Starts(u,L"https://")||Starts(u,L"http://"));}
static void FitSites(bool seen){
    RECT all;GetClientRect(gWnd,&all);
    for(auto& [id,s]:gSites){
        bool on=seen&&id==gFront;RECT r=s.full?all:gPlace;
        if(on){
            SetWindowPos(s.host,HWND_TOP,r.left,r.top,r.right-r.left,r.bottom-r.top,SWP_NOACTIVATE|SWP_SHOWWINDOW);
            RECT in{0,0,r.right-r.left,r.bottom-r.top};if(s.ctrl)s.ctrl->put_Bounds(in);
        }else ShowWindow(s.host,SW_HIDE);
        if(s.ctrl)s.ctrl->put_IsVisible(on);
    }
}
static void Fit(){
    if(!gCtrl)return;
    RECT r;GetClientRect(gWnd,&r);
    if(r.right>0&&r.bottom>0)gCtrl->put_Bounds(r);
    // The page then knows that nobody looks at it, and sends Windows notifications. The voice continues.
    bool seen=IsWindowVisible(gWnd)&&!IsIconic(gWnd);
    gCtrl->put_IsVisible(seen);FitSites(seen&&!gCover);
}
// The keyboard goes to the site when one is shown, otherwise to the page.
static void Focus(){
    auto i=gSites.find(gFront);ICoreWebView2Controller* c=i!=gSites.end()&&i->second.ctrl?i->second.ctrl:gCtrl;
    if(c)c->MoveFocus(COREWEBVIEW2_MOVE_FOCUS_REASON_PROGRAMMATIC);
}
template<class I,class R,class A> static Hook<I,R,A>* Make(std::function<HRESULT(R,A)> f){return new Hook<I,R,A>(std::move(f));}
// A video or a screen share in full screen takes the whole monitor.
static WINDOWPLACEMENT gBefore{sizeof gBefore};static bool gFull;
static void Full(bool on){
    if(on==gFull)return;
    LONG_PTR style=GetWindowLongPtrW(gWnd,GWL_STYLE);
    if(on){
        MONITORINFO m{sizeof m};if(!GetWindowPlacement(gWnd,&gBefore)||!GetMonitorInfoW(MonitorFromWindow(gWnd,MONITOR_DEFAULTTONEAREST),&m))return;
        gFull=true;SetWindowLongPtrW(gWnd,GWL_STYLE,style&~LONG_PTR(WS_OVERLAPPEDWINDOW));
        SetWindowPos(gWnd,HWND_TOP,m.rcMonitor.left,m.rcMonitor.top,m.rcMonitor.right-m.rcMonitor.left,m.rcMonitor.bottom-m.rcMonitor.top,SWP_NOOWNERZORDER|SWP_FRAMECHANGED);
    }else{
        gFull=false;SetWindowLongPtrW(gWnd,GWL_STYLE,style|WS_OVERLAPPEDWINDOW);SetWindowPlacement(gWnd,&gBefore);
        SetWindowPos(gWnd,nullptr,0,0,0,0,SWP_NOMOVE|SWP_NOSIZE|SWP_NOZORDER|SWP_NOOWNERZORDER|SWP_FRAMECHANGED);
    }
    Fit();
}
static void DropSite(int id){
    auto i=gSites.find(id);if(i==gSites.end())return;
    Site s=i->second;gSites.erase(i);if(gFront==id)gFront=0;
    if(s.full)Full(false);
    if(s.ctrl){s.ctrl->Close();s.ctrl->Release();}
    if(s.view)s.view->Release();
    DestroyWindow(s.host);
}
static void DropSites(){while(!gSites.empty())DropSite(gSites.begin()->first);}
// Address, title and arrows of a site, for its tab.
static void TellSite(int id){
    auto i=gSites.find(id);if(i==gSites.end()||!i->second.view)return;
    LPWSTR u=nullptr,t=nullptr;BOOL back=FALSE,next=FALSE;ICoreWebView2* v=i->second.view;
    v->get_Source(&u);v->get_DocumentTitle(&t);v->get_CanGoBack(&back);v->get_CanGoForward(&next);
    std::wstring url=Take(u),name=Take(t);for(wchar_t& c:name)if(c<32)c=L' ';
    if(Web(url))Tell(L"WEB\tat\t"+std::to_wstring(id)+L"\t"+url+L"\t"+name.substr(0,200)+(back?L"\t1":L"\t0")+(next?L"\t1":L"\t0"));
}
static HRESULT SiteReady(int id,HRESULT hr,ICoreWebView2Controller* c){
    auto i=gSites.find(id);
    if(i==gSites.end()){if(c)c->Close();return S_OK;}   // closed before it was ready
    if(FAILED(hr)||!c||FAILED(c->get_CoreWebView2(&i->second.view))||!i->second.view){DropSite(id);Tell(L"WEB\tgone\t"+std::to_wstring(id));return S_OK;}
    i->second.ctrl=c;c->AddRef();ICoreWebView2* v=i->second.view;
    ICoreWebView2Settings* s=nullptr;
    if(SUCCEEDED(v->get_Settings(&s))){s->put_IsWebMessageEnabled(FALSE);s->put_AreHostObjectsAllowed(FALSE);s->put_AreDevToolsEnabled(FALSE);s->Release();}
    EventRegistrationToken t;
    v->add_SourceChanged(Make<ICoreWebView2SourceChangedEventHandler,ICoreWebView2*,ICoreWebView2SourceChangedEventArgs*>(
        [id](ICoreWebView2*,ICoreWebView2SourceChangedEventArgs*)->HRESULT{TellSite(id);return S_OK;}),&t);
    v->add_HistoryChanged(Make<ICoreWebView2HistoryChangedEventHandler,ICoreWebView2*,IUnknown*>([id](ICoreWebView2*,IUnknown*)->HRESULT{TellSite(id);return S_OK;}),&t);
    v->add_DocumentTitleChanged(Make<ICoreWebView2DocumentTitleChangedEventHandler,ICoreWebView2*,IUnknown*>([id](ICoreWebView2*,IUnknown*)->HRESULT{TellSite(id);return S_OK;}),&t);
    v->add_NewWindowRequested(Make<ICoreWebView2NewWindowRequestedEventHandler,ICoreWebView2*,ICoreWebView2NewWindowRequestedEventArgs*>(
        [](ICoreWebView2*,ICoreWebView2NewWindowRequestedEventArgs* a)->HRESULT{
            // A small window with a chosen size, such as a sign-in, stays a window. Anything else becomes a tab, if the person clicked.
            ICoreWebView2WindowFeatures* w=nullptr;BOOL sized=FALSE,clicked=FALSE;a->get_IsUserInitiated(&clicked);
            if(SUCCEEDED(a->get_WindowFeatures(&w))&&w){w->get_HasSize(&sized);w->Release();}
            if(clicked&&sized)return S_OK;
            LPWSTR p=nullptr;a->get_Uri(&p);std::wstring u=Take(p);a->put_Handled(TRUE);
            if(clicked&&Web(u))Tell(L"WEB\tnew\t"+u);
            return S_OK;}),&t);
    v->add_WindowCloseRequested(Make<ICoreWebView2WindowCloseRequestedEventHandler,ICoreWebView2*,IUnknown*>(
        [id](ICoreWebView2*,IUnknown*)->HRESULT{Tell(L"WEB\tgone\t"+std::to_wstring(id));return S_OK;}),&t);
    v->add_ContainsFullScreenElementChanged(Make<ICoreWebView2ContainsFullScreenElementChangedEventHandler,ICoreWebView2*,IUnknown*>(
        [id](ICoreWebView2* w,IUnknown*)->HRESULT{
            auto k=gSites.find(id);if(k==gSites.end())return S_OK;
            BOOL on=FALSE;w->get_ContainsFullScreenElement(&on);k->second.full=on;Full(on);Fit();return S_OK;}),&t);
    v->add_ProcessFailed(Make<ICoreWebView2ProcessFailedEventHandler,ICoreWebView2*,ICoreWebView2ProcessFailedEventArgs*>(
        [](ICoreWebView2* w,ICoreWebView2ProcessFailedEventArgs* a)->HRESULT{
            COREWEBVIEW2_PROCESS_FAILED_KIND k{};a->get_ProcessFailedKind(&k);
            if(k==COREWEBVIEW2_PROCESS_FAILED_KIND_RENDER_PROCESS_EXITED)w->Reload();
            return S_OK;}),&t);
    // The keys of the tabs also work while the site has the keyboard.
    c->add_AcceleratorKeyPressed(Make<ICoreWebView2AcceleratorKeyPressedEventHandler,ICoreWebView2Controller*,ICoreWebView2AcceleratorKeyPressedEventArgs*>(
        [](ICoreWebView2Controller*,ICoreWebView2AcceleratorKeyPressedEventArgs* a)->HRESULT{
            COREWEBVIEW2_KEY_EVENT_KIND k{};UINT key=0;a->get_KeyEventKind(&k);a->get_VirtualKey(&key);
            if(k!=COREWEBVIEW2_KEY_EVENT_KIND_KEY_DOWN||!(GetKeyState(VK_CONTROL)&0x8000)||GetKeyState(VK_MENU)&0x8000)return S_OK;
            bool shift=GetKeyState(VK_SHIFT)&0x8000;
            const wchar_t* what=key==VK_TAB?shift?L"prev":L"next":shift?nullptr:key==L'T'?L"t":key==L'W'?L"w":key==L'L'?L"l":nullptr;
            if(!what)return S_OK;
            a->put_Handled(TRUE);if(gCtrl)gCtrl->MoveFocus(COREWEBVIEW2_MOVE_FOCUS_REASON_PROGRAMMATIC);
            Tell(std::wstring(L"TABKEY\t")+what);return S_OK;}),&t);
    Fit();v->Navigate(i->second.first.c_str());return S_OK;
}
static void OpenSite(int id,const std::wstring& u,bool move){
    auto i=gSites.find(id);
    if(i!=gSites.end()){
        if(!i->second.view)i->second.first=u;
        else if(move)i->second.view->Navigate(u.c_str());
        else TellSite(id);
        return;
    }
    if(!gEnv||gSites.size()>=12)return;
    static const wchar_t kSite[]=L"VIceLinkSite";static ATOM made=[]{WNDCLASSW c{};c.lpfnWndProc=DefWindowProcW;c.hInstance=GetModuleHandleW(nullptr);c.lpszClassName=kSite;c.hbrBackground=CreateSolidBrush(RGB(255,255,255));return RegisterClassW(&c);}();
    HWND h=made?CreateWindowExW(0,kSite,L"",WS_CHILD|WS_CLIPSIBLINGS|WS_CLIPCHILDREN,0,0,10,10,gWnd,nullptr,GetModuleHandleW(nullptr),nullptr):nullptr;
    if(!h)return;
    gSites[id]={h,nullptr,nullptr,u,false};
    if(FAILED(gEnv->CreateCoreWebView2Controller(h,Make<ICoreWebView2CreateCoreWebView2ControllerCompletedHandler,HRESULT,ICoreWebView2Controller*>(
        [id](HRESULT hr,ICoreWebView2Controller* c)->HRESULT{return SiteReady(id,hr,c);}))))DropSite(id);
}
// Where the game's mods are: beside VI Launcher, which the setup of VI-Engine wrote down. Empty without the game.
static std::wstring Mods(){
    if(!gTest.empty())return gTest+L"\\mods";
    wchar_t p[MAX_PATH]{};DWORD n=sizeof p;
    if(RegGetValueW(HKEY_CURRENT_USER,L"Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\VILauncher",L"InstallLocation",RRF_RT_REG_SZ,nullptr,p,&n)!=ERROR_SUCCESS||!*p)return L"";
    std::wstring dir=p;while(!dir.empty()&&dir.back()==L'\\')dir.pop_back();
    dir+=L"\\Content";
    return vi_mods::There(dir+L"\\App\\VIEngine.exe")?dir+L"\\mods":L"";
}
#include "ports.inc"
// Another program's folder follows VIceLink's own copy, and the page knows that saves are not for it (no "s"), and that it can be changed ("m").
static std::wstring ModsSay(){
    const std::wstring own=Mods();if(!own.empty())return vi_mods::Say(own);
    if(ports::Folder().empty())return L"MODS\t0\t0rm";
    std::wstring s=vi_mods::Say(ports::Library());const std::wstring head=L"MODS\t1\t";size_t end=s.find(L'\t',head.size());
    return head+L"0rm"+(end==std::wstring::npos?L"":s.substr(end));
}
static void ModOrder(const std::wstring& s){
    std::vector<std::wstring> p;for(size_t a=0;a<=s.size()&&p.size()<8;){size_t b=s.find(L'\t',a);if(b==std::wstring::npos)b=s.size();p.push_back(s.substr(a,b-a));a=b+1;}
    if(p.size()==1){Tell(ModsSay());return;}
    if(p.size()==2&&p[1]==L"folder"){PostMessageW(gWnd,WM_RUNNER,2,0);return;}
    const std::wstring own=Mods(),folder=own.empty()?ports::Folder():L"";
    if(!folder.empty()&&p.size()==2&&p[1]==L"open"){ShellExecuteW(gWnd,L"explore",folder.c_str(),nullptr,nullptr,SW_SHOWNORMAL);return;}
    if(!folder.empty())CreateDirectoryW(ports::Library().c_str(),nullptr);
    const std::wstring said=vi_mods::Order(p,!own.empty()?own:folder.empty()?L"":ports::Library(),gWnd,WM_MOD);
    if(!said.empty())Tell(said);
    if(Starts(said,L"MODSET\t")){ports::Follow(folder);Tell(ModsSay());}
}
// WEB <what> <tab> ... from the page.
static void SiteOrder(const std::wstring& s){
    std::vector<std::wstring> p;for(size_t a=4;a<=s.size()&&p.size()<8;){size_t b=s.find(L'\t',a);if(b==std::wstring::npos)b=s.size();p.push_back(s.substr(a,b-a));a=b+1;}
    if(p.empty())return;
    const std::wstring& what=p[0];int id=p.size()>1?_wtoi(p[1].c_str()):0;auto i=gSites.find(id);ICoreWebView2* v=i==gSites.end()?nullptr:i->second.view;
    if(what==L"hide"){gFront=0;Fit();}
    if(what==L"show"&&p.size()==6&&id>0){
        int x=_wtoi(p[2].c_str()),y=_wtoi(p[3].c_str()),w=_wtoi(p[4].c_str()),h=_wtoi(p[5].c_str());
        if(w>0&&h>0){gFront=id;gPlace={x,y,x+w,y+h};Fit();}
    }
    if((what==L"open"||what==L"go")&&p.size()==3&&id>0&&Web(p[2]))OpenSite(id,p[2],what==L"go");
    if(what==L"close")DropSite(id);
    // After the page was loaded again: only the tabs that it still shows are kept.
    if(what==L"keep"){
        std::wstring list=L","+(p.size()>1?p[1]:L"")+L",";gFront=0;std::vector<int> old;
        for(auto& [n,x]:gSites)if(list.find(L","+std::to_wstring(n)+L",")==std::wstring::npos)old.push_back(n);
        for(int n:old)DropSite(n);
        Fit();
    }
    if(v&&what==L"back")v->GoBack();
    if(v&&what==L"next")v->GoForward();
    if(v&&what==L"again")v->Reload();
}
// ---- Red bubble on the icon in the taskbar, and near the clock. -1: a dot without a number.
static DWORD gDot=0xec2048;   // the colour of the small bubble near the clock
static HICON Bubble(int n,int size,HICON under){
    BITMAPV5HEADER h{};h.bV5Size=sizeof h;h.bV5Width=size;h.bV5Height=-size;h.bV5Planes=1;h.bV5BitCount=32;h.bV5Compression=BI_BITFIELDS;
    h.bV5RedMask=0xff0000;h.bV5GreenMask=0xff00;h.bV5BlueMask=0xff;h.bV5AlphaMask=0xff000000;
    DWORD* px=nullptr;HDC dc=CreateCompatibleDC(nullptr);HBITMAP pic=CreateDIBSection(dc,(BITMAPINFO*)&h,DIB_RGB_COLORS,(void**)&px,nullptr,0);
    if(!pic||!px){if(pic)DeleteObject(pic);DeleteDC(dc);return nullptr;}
    HGDIOBJ old=SelectObject(dc,pic);
    // Over the icon near the clock the bubble is small and has no number.
    double r=under?size*(gDot==0xec2048?.29:.34):size*(n<0?.34:.5),cx=under?size-r:size/2.0,cy=under?size-r:size/2.0;
    if(under)DrawIconEx(dc,0,0,under,size,size,0,nullptr,DI_NORMAL);
    GdiFlush();std::vector<DWORD> base(px,px+size*size);
    if(!under){
        RECT all{0,0,size,size};HBRUSH red=CreateSolidBrush(RGB(236,32,72));FillRect(dc,&all,red);DeleteObject(red);
        if(n>0){
            std::wstring text=n>9?L"9+":std::to_wstring(n);
            HFONT f=CreateFontW(-MulDiv(size,n>9?62:76,100),0,0,0,FW_BOLD,FALSE,FALSE,FALSE,DEFAULT_CHARSET,OUT_DEFAULT_PRECIS,CLIP_DEFAULT_PRECIS,ANTIALIASED_QUALITY,DEFAULT_PITCH,L"Segoe UI");
            HGDIOBJ was=SelectObject(dc,f);SetBkMode(dc,TRANSPARENT);SetTextColor(dc,RGB(255,255,255));
            DrawTextW(dc,text.c_str(),-1,&all,DT_CENTER|DT_VCENTER|DT_SINGLELINE|DT_NOCLIP);SelectObject(dc,was);DeleteObject(f);
        }
        GdiFlush();
    }
    for(int y=0;y<size;y++)for(int x=0;x<size;x++){
        int in=0;for(int k=0;k<16;k++){double dx=x+(k%4+.5)/4-cx,dy=y+(k/4+.5)/4-cy;in+=dx*dx+dy*dy<=r*r;}
        DWORD& d=px[y*size+x];DWORD top=under?gDot:d&0xffffff,low=under?base[y*size+x]:0;double a=in/16.0;
        // "low" is already multiplied by its transparency. An icon expects colours that are not.
        double la=(low>>24)/255.0,oa=a+la*(1-a);DWORD v=DWORD(oa*255+.5)<<24;
        for(int sh=0;sh<24;sh+=8){double c=oa>0?(((top>>sh)&255)*a+((low>>sh)&255)*(1-a))/oa:0;v|=DWORD(c>255?255:c+.5)<<sh;}
        d=v;
    }
    SelectObject(dc,old);DeleteDC(dc);
    HBITMAP mask=CreateBitmap(size,size,1,1,nullptr);ICONINFO i{TRUE,0,0,mask,pic};HICON icon=CreateIconIndirect(&i);DeleteObject(mask);DeleteObject(pic);return icon;
}
static int gWaiting,gTalk;static HICON gPlain,gMarked;   // gTalk: 0 no call, 1 in a call, 2 speaking
static void Tray(DWORD op);
// Near the clock: pink light while this person speaks, dim pink in a call; otherwise red when something waits.
static void TrayDot(){
    gDot=gTalk==2?0xff4fb0:gTalk?0x7d4a78:0xec2048;
    HICON was=gMarked;gMarked=gWaiting||gTalk?Bubble(1,GetSystemMetrics(SM_CXSMICON),gPlain):nullptr;gDot=0xec2048;
    gTray.hIcon=gMarked?gMarked:gPlain;Tray(NIM_MODIFY);if(was)DestroyIcon(was);
}
static void Waiting(){
    ITaskbarList3* bar=nullptr;
    if(SUCCEEDED(CoCreateInstance(CLSID_TaskbarList,nullptr,CLSCTX_INPROC_SERVER,IID_ITaskbarList3,(void**)&bar))&&bar){
        HICON i=gWaiting?Bubble(gWaiting,GetSystemMetrics(SM_CXSMICON),nullptr):nullptr;
        if(SUCCEEDED(bar->HrInit()))bar->SetOverlayIcon(gWnd,i,i?T(L"Notifications waiting",L"Notifications en attente"):nullptr);
        if(i)DestroyIcon(i);
        bar->Release();
    }
    TrayDot();
}
static bool Splash(bool take);
// `opened`: by somebody, from the desktop or the tray. The splash comes first when the window was away for long.
static void OverlayEnd();
static bool OverlayOn();
static void Show(bool opened=false){
    OverlayEnd();
    if(opened&&gTest.empty()&&!IsWindowVisible(gWnd)&&!gCall&&(!gLooked||GetTickCount64()-gLooked>6*3600*1000ull)&&Splash(false)){gQuit=true;DestroyWindow(gWnd);return;}
    ShowWindow(gWnd,IsIconic(gWnd)?SW_RESTORE:SW_SHOW);SetForegroundWindow(gWnd);Fit();Focus();
}
static void Tray(DWORD op){if(gTest.empty())Shell_NotifyIconW(op,&gTray);}
// ---- A small card at the right of the screen (the page says TOAST), when VIceLink is not the window in front. It never takes the
// keyboard, shows nothing over a full-screen game or a presentation, and a click opens the discussion.
struct Card{HWND w=nullptr;std::wstring to,title,text;ULONGLONG born=0;bool hot=false;};
static std::vector<Card*> gCards;
static const UINT kCardLife=7000;
static int CardPx(int v){HDC dc=GetDC(nullptr);int d=GetDeviceCaps(dc,LOGPIXELSY);ReleaseDC(nullptr,dc);return MulDiv(v,d,96);}
static bool GameInFront();
static void PlaceCards(){
    MONITORINFO m{sizeof m};POINT zero{};GetMonitorInfoW(GameInFront()?MonitorFromWindow(GetForegroundWindow(),MONITOR_DEFAULTTOPRIMARY):MonitorFromPoint(zero,MONITOR_DEFAULTTOPRIMARY),&m);
    const int w=CardPx(360),h=CardPx(92),gap=CardPx(12);int y=m.rcWork.bottom-gap-h;
    for(size_t i=gCards.size();i-->0;y-=h+gap){
        // It slides in from the edge during its first instants.
        ULONGLONG age=GetTickCount64()-gCards[i]->born;double k=age>=180?1:age/180.0;k=1-(1-k)*(1-k);
        SetWindowPos(gCards[i]->w,HWND_TOPMOST,m.rcWork.right-int((w+gap)*k),y,w,h,SWP_NOACTIVATE|SWP_SHOWWINDOW);
    }
}
static void CloseCard(Card* c){
    for(size_t i=0;i<gCards.size();i++)if(gCards[i]==c){gCards.erase(gCards.begin()+long(i));DestroyWindow(c->w);delete c;break;}
    PlaceCards();
}
static RECT CardClose(HWND w){RECT r;GetClientRect(w,&r);int s=CardPx(28);return RECT{r.right-s,0,r.right,s};}
static void PaintCard(HDC dc,HWND w,const Card& c){
    RECT r;GetClientRect(w,&r);
    TRIVERTEX v[2]={{0,0,0x2e00,0x1600,0x4400,0},{r.right,r.bottom,0x5a00,0x2600,0x5c00,0}};GRADIENT_RECT g{0,1};GradientFill(dc,v,2,&g,1,GRADIENT_FILL_RECT_H);
    RECT line{0,0,CardPx(4),r.bottom};HBRUSH pink=CreateSolidBrush(RGB(255,61,154));FillRect(dc,&line,pink);DeleteObject(pink);
    const int s=CardPx(44),x=CardPx(18);
    HICON icon=(HICON)LoadImageW(GetModuleHandleW(nullptr),MAKEINTRESOURCEW(1),IMAGE_ICON,s,s,0);if(icon){DrawIconEx(dc,x,(r.bottom-s)/2,icon,s,s,0,nullptr,DI_NORMAL);DestroyIcon(icon);}
    auto say=[&](const std::wstring& t,int px,int weight,COLORREF colour,RECT at,UINT how){
        HFONT f=CreateFontW(-CardPx(px),0,0,0,weight,FALSE,FALSE,FALSE,DEFAULT_CHARSET,OUT_DEFAULT_PRECIS,CLIP_DEFAULT_PRECIS,CLEARTYPE_QUALITY,DEFAULT_PITCH,L"Segoe UI");
        HGDIOBJ was=SelectObject(dc,f);SetBkMode(dc,TRANSPARENT);SetTextColor(dc,colour);DrawTextW(dc,t.c_str(),-1,&at,how|DT_NOPREFIX);SelectObject(dc,was);DeleteObject(f);
    };
    const int left=x+s+CardPx(14),right=r.right-CardPx(30);
    say(c.title,15,FW_BOLD,RGB(255,255,255),RECT{left,CardPx(12),right,CardPx(34)},DT_LEFT|DT_SINGLELINE|DT_END_ELLIPSIS);
    say(c.text,14,FW_NORMAL,RGB(232,220,246),RECT{left,CardPx(36),right+CardPx(14),CardPx(80)},DT_LEFT|DT_WORDBREAK|DT_END_ELLIPSIS|DT_EDITCONTROL);
    say(L"\u00D7",18,FW_NORMAL,c.hot?RGB(255,255,255):RGB(190,170,210),CardClose(w),DT_CENTER|DT_VCENTER|DT_SINGLELINE);
}
static void Show(bool opened);
static LRESULT CALLBACK CardProc(HWND w,UINT m,WPARAM a,LPARAM b){
    Card* c=(Card*)GetWindowLongPtrW(w,GWLP_USERDATA);
    if(!c)return DefWindowProcW(w,m,a,b);
    switch(m){
    case WM_MOUSEACTIVATE:return MA_NOACTIVATE;
    case WM_ERASEBKGND:return 1;
    case WM_PAINT:{
        PAINTSTRUCT p;HDC dc=BeginPaint(w,&p),mem=CreateCompatibleDC(dc);RECT r;GetClientRect(w,&r);HBITMAP pic=CreateCompatibleBitmap(dc,r.right,r.bottom);HGDIOBJ was=SelectObject(mem,pic);
        PaintCard(mem,w,*c);BitBlt(dc,0,0,r.right,r.bottom,mem,0,0,SRCCOPY);SelectObject(mem,was);DeleteObject(pic);DeleteDC(mem);EndPaint(w,&p);return 0;}
    case WM_TIMER:{
        POINT at;RECT r;GetCursorPos(&at);GetWindowRect(w,&r);const ULONGLONG age=GetTickCount64()-c->born;
        if(age<400){PlaceCards();return 0;}
        SetTimer(w,1,250,nullptr);
        if(PtInRect(&r,at)){if(age>kCardLife-1500)c->born=GetTickCount64()-(kCardLife-1500);}   // it waits under the mouse
        else if(age>kCardLife)CloseCard(c);
        return 0;}
    case WM_MOUSEMOVE:{POINT p{(short)LOWORD(b),(short)HIWORD(b)};RECT x=CardClose(w);bool hot=PtInRect(&x,p)!=0;if(hot!=c->hot){c->hot=hot;InvalidateRect(w,nullptr,FALSE);}SetCursor(LoadCursorW(nullptr,(LPCWSTR)IDC_HAND));return 0;}
    case WM_LBUTTONUP:{
        POINT p{(short)LOWORD(b),(short)HIWORD(b)};RECT x=CardClose(w);std::wstring to=c->to;bool only=PtInRect(&x,p)!=0;CloseCard(c);
        if(!only){Show();if(!to.empty())Tell(L"GO\t"+to);}
        return 0;}
    }
    return DefWindowProcW(w,m,a,b);
}
static bool GameInFront();
static void Toast(const std::wstring& s){
    // TOAST <page> <title> <text>
    size_t a=s.find(L'\t',6),b=a==std::wstring::npos?a:s.find(L'\t',a+1);if(b==std::wstring::npos||s.size()>600)return;
    if(gTest.empty()){
        if(GetForegroundWindow()==gWnd||(IsWindowVisible(gWnd)&&!IsIconic(gWnd)&&GetAncestor(GetForegroundWindow(),GA_ROOTOWNER)==gWnd))return;
        QUERY_USER_NOTIFICATION_STATE q{};if(SUCCEEDED(SHQueryUserNotificationState(&q))&&(q==QUNS_BUSY||q==QUNS_RUNNING_D3D_FULL_SCREEN||q==QUNS_PRESENTATION_MODE)
            // An achievement, or the overlay's own notice, shows over a game in a borderless window (30/12/2026, the user).
            &&!(q==QUNS_BUSY&&!s.compare(0,10,L"TOAST\twon\t")&&GameInFront()))return;
    }
    static const ATOM made=[]{WNDCLASSW c{};c.style=CS_DROPSHADOW;c.lpfnWndProc=CardProc;c.hInstance=GetModuleHandleW(nullptr);c.lpszClassName=L"VIceLinkCard";return RegisterClassW(&c);}();
    if(!made)return;
    while(gCards.size()>=3)CloseCard(gCards.front());
    Card* c=new Card;c->to=s.substr(6,a-6);if(c->to==L"won")c->to.clear();c->title=s.substr(a+1,b-a-1);c->text=s.substr(b+1);c->born=GetTickCount64();
    c->w=CreateWindowExW(WS_EX_TOPMOST|WS_EX_TOOLWINDOW|WS_EX_NOACTIVATE,L"VIceLinkCard",kName,WS_POPUP,0,0,CardPx(360),CardPx(92),nullptr,nullptr,GetModuleHandleW(nullptr),nullptr);
    if(!c->w){delete c;return;}
    SetWindowLongPtrW(c->w,GWLP_USERDATA,(LONG_PTR)c);DWORD square=1;DwmSetWindowAttribute(c->w,33,&square,sizeof square);   // square, as in the game
    gCards.push_back(c);PlaceCards();SetTimer(c->w,1,15,nullptr);
}
#include "control.inc"
static bool AutoStart(){return RegGetValueW(HKEY_CURRENT_USER,kRun,kName,RRF_RT_REG_SZ,nullptr,nullptr,nullptr)==ERROR_SUCCESS;}
static void ToggleAutoStart(){
    if(AutoStart()){RegDeleteKeyValueW(HKEY_CURRENT_USER,kRun,kName);return;}
    wchar_t exe[MAX_PATH];GetModuleFileNameW(nullptr,exe,MAX_PATH);
    std::wstring v=L"\""+std::wstring(exe)+L"\" --tray";
    RegSetKeyValueW(HKEY_CURRENT_USER,kRun,kName,REG_SZ,v.c_str(),DWORD((v.size()+1)*2));
}
// Closing the window keeps VIceLink near the clock, unless the person chose otherwise in the options of the page.
static bool Stay(){DWORD v=1,n=sizeof v;RegGetValueW(HKEY_CURRENT_USER,kSaved,L"Stay",RRF_RT_REG_DWORD,nullptr,&v,&n);return v!=0;}
static bool KnownGame(const wchar_t* name);static std::wstring GameOn();
#include "overlay.inc"
static void OverlayEnd(){over::Close(false);}
static bool OverlayOn(){return over::open;}
static bool GameInFront(){return over::Allowed()&&over::Runner(GetForegroundWindow());}
static void TellSettings(){Tell(std::wstring(L"SETTINGS\t")+(AutoStart()?L"1\t":L"0\t")+(Stay()?L"1\t":L"0\t")+VL_WIDE+(over::Allowed()?L"\t1":L"\t0"));}
// Keys chosen in the page (1 microphone, 2 sound, 3 leave). Windows keeps them for VIceLink only while a call runs.
// The sound for the call: "list", "stop", "start<tab>0" (all but VIceLink), "start<tab>PROCESS", "start<tab>window:HANDLE".
static void SoundOrder(const std::wstring& s){
    if(s==L"list"){Tell(vl_sound::List());return;}
    if(s==L"stop"||!Starts(s,L"start\t")){vl_sound::Stop();return;}
    std::wstring what=s.substr(6);DWORD id=0;
    if(Starts(what,L"window:")){HWND w=(HWND)(ULONG_PTR)_wcstoui64(what.c_str()+7,nullptr,10);if(IsWindow(w))GetWindowThreadProcessId(w,&id);id=id?vl_sound::Whole(id):0;}
    else id=wcstoul(what.c_str(),nullptr,10);
    vl_sound::Start(id,[](std::wstring t){auto* p=new std::wstring(std::move(t));if(!PostMessageW(gWnd,WM_SOUND,0,(LPARAM)p))delete p;});
}
// The known games that run (games.mjs of the site gives the names of the programs). Compared here; only the name of a known one is told.
// A line is a program ("cs2.exe"), the end of its path when several games share the name ("_retail_/wow.exe"), or a program with the
// start of its window's title ("javaw.exe@minecraft").
static std::map<std::wstring,std::vector<std::wstring>> gGames;static std::wstring gGame,gGameFile;
static std::wstring Small(std::wstring s){if(!s.empty())CharLowerBuffW(&s[0],DWORD(s.size()));return s;}
static std::wstring FileOf(DWORD id){
    wchar_t p[1024];DWORD n=1024;std::wstring s;
    if(HANDLE h=OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION,FALSE,id)){if(QueryFullProcessImageNameW(h,0,p,&n))s.assign(p,n);CloseHandle(h);}
    return s;
}
struct TitleSeek{DWORD id;std::wstring start;bool found;};
static BOOL CALLBACK SeekTitle(HWND w,LPARAM a){
    TitleSeek* t=(TitleSeek*)a;DWORD id=0;GetWindowThreadProcessId(w,&id);wchar_t s[200];
    if(id==t->id&&IsWindowVisible(w)&&GetWindowTextW(w,s,200)>0&&Starts(Small(s),t->start.c_str())){t->found=true;return FALSE;}
    return TRUE;
}
static bool KnownGame(const wchar_t* name){return gGames.count(Small(name))!=0;}
static std::wstring GameOn(){return gGame;}
static void SeeGames(){
    if(gGames.empty())return;
    std::wstring found,file;
    if(HANDLE s=CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS,0);s!=INVALID_HANDLE_VALUE){
        PROCESSENTRY32W e{};e.dwSize=sizeof e;
        for(BOOL ok=Process32FirstW(s,&e);ok;ok=Process32NextW(s,&e)){
            auto at=gGames.find(Small(e.szExeFile));if(at==gGames.end())continue;
            const std::wstring whole=FileOf(e.th32ProcessID);std::wstring path=Small(whole),hit;for(auto& c:path)if(c==L'\\')c=L'/';
            for(const auto& k:at->second){
                const size_t t=k.find(L'@');
                if(t!=std::wstring::npos){TitleSeek q{e.th32ProcessID,k.substr(t+1),false};EnumWindows(SeekTitle,(LPARAM)&q);if(q.found)hit=k;}
                else if(k.find(L'/')==std::wstring::npos)hit=k;
                else if(path.size()>k.size()&&path[path.size()-k.size()-1]==L'/'&&!path.compare(path.size()-k.size(),k.size(),k))hit=k;
                if(!hit.empty())break;
            }
            if(hit.empty())continue;
            // The game already told stays the one shown while it runs.
            if(found.empty()||hit==gGame){found=hit;file=whole;}
            if(hit==gGame)break;
        }
        CloseHandle(s);
    }
    gGameFile=file;
    if(found!=gGame){gGame=found;Tell(L"GAME\t"+found);}
}
static void TakeGames(const std::wstring& s){
    gGames.clear();gGame.clear();size_t n=0;
    for(size_t a=0;a<s.size()&&n<20000;){size_t b=s.find(L'|',a);if(b==std::wstring::npos)b=s.size();
        if(b>a&&b-a<140){std::wstring k=s.substr(a,b-a),name=k.substr(0,k.find(L'@'));name=name.substr(name.find_last_of(L'/')+1);gGames[name].push_back(k);++n;}a=b+1;}
    SeeGames();SetTimer(gWnd,6,20000,nullptr);
}
// The icon of the game that runs, read in its own program, as a PNG of 64 pixels.
static void GameIcon(const std::wstring& key){
    if(key!=gGame||gGameFile.empty())return;
    HICON icon=nullptr;UINT id=0;if(PrivateExtractIconsW(gGameFile.c_str(),0,64,64,&icon,&id,1,0)<1||!icon)return;
    BITMAPINFO m{};m.bmiHeader={sizeof(BITMAPINFOHEADER),64,-64,1,32,BI_RGB,0,0,0,0,0};void* bits=nullptr;
    HDC dc=CreateCompatibleDC(nullptr);HBITMAP b=CreateDIBSection(dc,&m,DIB_RGB_COLORS,&bits,nullptr,0);
    if(b){
        HGDIOBJ was=SelectObject(dc,b);memset(bits,0,64*64*4);DrawIconEx(dc,0,0,icon,64,64,0,nullptr,DI_NORMAL);GdiFlush();
        BYTE* p=(BYTE*)bits;bool clear=true;for(int i=3;i<64*64*4&&clear;i+=4)clear=!p[i];
        if(clear)for(int i=0;i<64*64*4;i+=4)if(p[i]|p[i+1]|p[i+2])p[i+3]=255;   // an old icon, without transparency of its own
        static ULONG_PTR drawing=0;if(!drawing){Gdiplus::GdiplusStartupInput in;Gdiplus::GdiplusStartup(&drawing,&in,nullptr);}
        Gdiplus::Bitmap pic(64,64,64*4,PixelFormat32bppPARGB,p);IStream* out=nullptr;
        const CLSID png={0x557cf406,0x1a04,0x11d3,{0x9a,0x73,0x00,0x00,0xf8,0x1e,0xf3,0x2e}};
        if(SUCCEEDED(CreateStreamOnHGlobal(nullptr,TRUE,&out))){
            HGLOBAL g=nullptr;
            if(pic.Save(out,&png,nullptr)==Gdiplus::Ok&&SUCCEEDED(GetHGlobalFromStream(out,&g))){STATSTG t{};out->Stat(&t,STATFLAG_NONAME);const size_t n=size_t(t.cbSize.QuadPart);
                if(void* d=GlobalLock(g)){if(n&&n<49000)Tell(L"GAMEICON\t"+key+L"\t"+vl_sound::Base64((const BYTE*)d,n));GlobalUnlock(g);}}
            out->Release();
        }
        SelectObject(dc,was);DeleteObject(b);
    }
    DeleteDC(dc);DestroyIcon(icon);
}
static void Hotkey(const std::wstring& s){
    int id=0;unsigned mods=0,key=0;
    if(swscanf(s.c_str(),L"HOTKEY\t%d\t%u\t%u",&id,&mods,&key)!=3||id<1||id>4||mods>7||key>254)return;
    if(id==4){
        if(key&&!(mods&3)&&!((key>=VK_F1&&key<=VK_F24)||key==VK_PAUSE||key==VK_SCROLL||key==VK_INSERT))return;
        over::End();over::mods=mods;over::vk=key;over::refused=false;over::Look();return;
    }
    UnregisterHotKey(gWnd,id);
    if(!key)return;
    // A letter alone would be taken away from every program: it needs Ctrl or Alt, or a key such as F9.
    if(!(mods&3)&&!((key>=VK_F1&&key<=VK_F24)||key==VK_PAUSE||key==VK_SCROLL||key==VK_INSERT))return;
    Tell(L"HOTKEY\t"+std::to_wstring(id)+(RegisterHotKey(gWnd,id,mods|MOD_NOREPEAT,key)?L"\t1":L"\t0"));
}
static void FreeKeys(){for(int i=1;i<=3;i++)UnregisterHotKey(gWnd,i);}
static void Menu(){
    HMENU m=CreatePopupMenu();POINT p;GetCursorPos(&p);
    AppendMenuW(m,MF_STRING,1,T(L"Open VIceLink",L"Ouvrir VIceLink"));
    AppendMenuW(m,MF_STRING,4,T(L"Reload",L"Recharger"));
    AppendMenuW(m,MF_STRING|(AutoStart()?MF_CHECKED:0),2,T(L"Start with Windows",L"Lancer avec Windows"));
    AppendMenuW(m,MF_SEPARATOR,0,nullptr);
    AppendMenuW(m,MF_STRING,3,T(L"Quit",L"Quitter"));
    SetMenuDefaultItem(m,1,FALSE);SetForegroundWindow(gWnd);
    int c=TrackPopupMenu(m,TPM_RETURNCMD|TPM_RIGHTBUTTON,p.x,p.y,0,gWnd,nullptr);DestroyMenu(m);
    if(c==1)Show(true);
    if(c==2){ToggleAutoStart();TellSettings();}
    if(c==4&&gPage){Show();gPage->Navigate(kHome);}
    if(c==3){gQuit=true;DestroyWindow(gWnd);}
}
// ---- Updates. The page of the site carries: <meta name="vicelink-app" content="1.3.0 SHA-256">.
// The setup comes from the same site over HTTPS, without redirection, and runs only if its SHA-256 is that one.
#ifndef VL_PORT
#define VL_PORT 443
#define VL_FLAGS WINHTTP_FLAG_SECURE
#endif
static bool Fetch(const wchar_t* path,size_t most,std::string& out,bool told=false){
    bool ok=false;out.clear();
    HINTERNET s=WinHttpOpen(L"VIceLinkApp/" VL_WIDE,WINHTTP_ACCESS_TYPE_AUTOMATIC_PROXY,nullptr,nullptr,0),c=nullptr,q=nullptr;
    if(s)WinHttpSetTimeouts(s,10000,10000,20000,30000);
    if(s)c=WinHttpConnect(s,VL_HOST,VL_PORT,0);
    if(c)q=WinHttpOpenRequest(c,L"GET",path,nullptr,nullptr,nullptr,VL_FLAGS|WINHTTP_FLAG_REFRESH);
    DWORD never=WINHTTP_DISABLE_REDIRECTS,code=0,n=sizeof code;
    if(q&&WinHttpSetOption(q,WINHTTP_OPTION_DISABLE_FEATURE,&never,sizeof never)&&WinHttpSendRequest(q,nullptr,0,nullptr,0,0,0)&&WinHttpReceiveResponse(q,nullptr)&&
       WinHttpQueryHeaders(q,WINHTTP_QUERY_STATUS_CODE|WINHTTP_QUERY_FLAG_NUMBER,nullptr,&code,&n,nullptr)&&code==200){
        std::vector<char> b(65536);DWORD got=0,all=0,m=sizeof all;WinHttpQueryHeaders(q,WINHTTP_QUERY_CONTENT_LENGTH|WINHTTP_QUERY_FLAG_NUMBER,nullptr,&all,&m,nullptr);
        while((ok=WinHttpReadData(q,b.data(),DWORD(b.size()),&got))&&got){out.append(b.data(),got);if(told&&all)gTaken=int(std::min<ULONGLONG>(100,out.size()*100ull/all));if(out.size()>most){ok=false;break;}}
    }
    if(q)WinHttpCloseHandle(q);
    if(c)WinHttpCloseHandle(c);
    if(s)WinHttpCloseHandle(s);
    return ok;
}
static std::string Sha256(const std::string& d){
    BCRYPT_ALG_HANDLE a=nullptr;BCRYPT_HASH_HANDLE h=nullptr;unsigned char v[32];std::string s;
    if(BCryptOpenAlgorithmProvider(&a,BCRYPT_SHA256_ALGORITHM,nullptr,0))return s;
    if(!BCryptCreateHash(a,&h,nullptr,0,nullptr,0,0)){
        if(!BCryptHashData(h,(PUCHAR)d.data(),ULONG(d.size()),0)&&!BCryptFinishHash(h,v,32,0))for(unsigned char x:v){s+="0123456789abcdef"[x>>4];s+="0123456789abcdef"[x&15];}
        BCryptDestroyHash(h);
    }
    BCryptCloseAlgorithmProvider(a,0);return s;
}
// This PC, for the bans only: a number made from Windows' own, that says nothing else and cannot be turned back.
static std::wstring Device(){
    wchar_t g[64]{};DWORD n=sizeof g;if(RegGetValueW(HKEY_LOCAL_MACHINE,L"SOFTWARE\\Microsoft\\Cryptography",L"MachineGuid",RRF_RT_REG_SZ|RRF_SUBKEY_WOW6464KEY,nullptr,g,&n)!=ERROR_SUCCESS||!g[0])return L"";
    std::string s="VIceLink device ";for(wchar_t* p=g;*p;p++)s+=char(*p);s=Sha256(s);return std::wstring(s.begin(),s.end());
}
static bool Newer(const std::string& v,const std::string& old){
    unsigned a[3]{},b[3]{};if(sscanf(v.c_str(),"%u.%u.%u",a,a+1,a+2)!=3||sscanf(old.c_str(),"%u.%u.%u",b,b+1,b+2)!=3)return false;
    for(int i=0;i<3;i++)if(a[i]!=b[i])return a[i]>b[i];
    return false;
}
// Is there a newer version? Its number and the SHA-256 of its setup.
static bool Latest(std::string& v,std::string& sum){
    std::string page;if(!Fetch(L"/visocial",1<<20,page))return false;
    const char mark[]="name=\"vicelink-app\" content=\"";size_t i=page.find(mark);if(i==std::string::npos)return false;
    i+=sizeof mark-1;std::string c=page.substr(i,page.find('"',i)-i);size_t gap=c.find(' ');if(gap==std::string::npos||c.size()>90)return false;
    v=c.substr(0,gap);sum=c.substr(gap+1);
    if(v.size()<=12&&v.find_first_not_of("0123456789.")==std::string::npos&&Newer(v,VL_TEXT)&&sum.size()==64)return true;
    v.clear();sum.clear();return false;   // the same version is no news (1.4.10 said it for ever)
}
static bool TakeSetup(const std::string& sum,std::wstring& to){
    std::string file;if(!Fetch(L"/Vimp/Download/VIceLink-Setup.exe",64u<<20,file,true)||Sha256(file)!=sum)return false;
    std::wstring dir=Home();CreateDirectoryW(dir.c_str(),nullptr);to=dir+L"\\VIceLink-Update.exe";
    HANDLE f=CreateFileW(to.c_str(),GENERIC_WRITE,0,nullptr,CREATE_ALWAYS,FILE_ATTRIBUTE_NORMAL,nullptr);if(f==INVALID_HANDLE_VALUE)return false;
    DWORD n=0;BOOL ok=WriteFile(f,file.data(),DWORD(file.size()),&n,nullptr);CloseHandle(f);return ok&&n==file.size();
}
#include "splash.inc"
static bool Splash(bool take=false){
    gLooked=GetTickCount64();const bool gone=splash::Run(take);
    if(!gone&&!splash::version.empty())gFound.assign(splash::version.begin(),splash::version.end());return gone;
}
// While VIceLink is open: a new version is only said (the page, the taskbar, a card), never installed without a click.
static DWORD WINAPI Watch(void*){
    for(std::string told;;){Sleep(60*1000);std::string v,sum;if(Latest(v,sum)&&v!=told){told=v;PostMessageW(gWnd,WM_UPDATE,0,(LPARAM)new std::wstring(v.begin(),v.end()));}}
}
static void SavePlace(){
    if(!gTest.empty())return;
    over::Close(false);
    WINDOWPLACEMENT w{sizeof w};if(gFull)w=gBefore;
    if(gFull||GetWindowPlacement(gWnd,&w))RegSetKeyValueW(HKEY_CURRENT_USER,kSaved,L"Window",REG_BINARY,&w,sizeof w);
}
static void NoRuntime(){
    if(ThemeBox(gWnd,T(L"VIceLink needs Microsoft Edge WebView2, which is missing on this PC. Open the Microsoft download page?",
        L"VIceLink a besoin de Microsoft Edge WebView2, absent de ce PC. Ouvrir la page de téléchargement de Microsoft ?"),kName,MB_YESNO|MB_ICONINFORMATION)==IDYES)
        Outside(L"https://developer.microsoft.com/microsoft-edge/webview2/#download-section");
    gQuit=true;DestroyWindow(gWnd);
}
static void OfflinePage(){
    gOffline=true;
    std::wstring h=L"<!doctype html><meta charset=utf-8><style>body{background:#0b0616;color:#fff;font:16px Segoe UI;display:grid;place-items:center;height:100vh;margin:0;text-align:center}"
        L"a{display:inline-block;margin-top:18px;padding:12px 26px;border-radius:10px;background:#28e2ff;color:#10061f;font-weight:600;text-decoration:none}</style><div><h2>";
    h+=T(L"VIceLink cannot be reached",L"VIceLink est injoignable");h+=L"</h2><p>";
    h+=T(L"Check your connection. VIceLink tries again every 10 seconds.",L"Vérifie ta connexion. VIceLink réessaie toutes les 10 secondes.");
    h+=L"</p><a href='" VL_SITE L"/visocial'>";h+=T(L"Try again",L"Réessayer");h+=L"</a></div>";
    gPage->NavigateToString(h.c_str());SetTimer(gWnd,1,10000,nullptr);
}


static HRESULT Ready(HRESULT hr,ICoreWebView2Controller* c){
    if(FAILED(hr)||!c){NoRuntime();return S_OK;}
    gCtrl=c;c->AddRef();c->get_CoreWebView2(&gPage);
    ICoreWebView2Controller2* c2=nullptr;
    if(SUCCEEDED(c->QueryInterface(__uuidof(ICoreWebView2Controller2),(void**)&c2))){c2->put_DefaultBackgroundColor({255,11,6,22});c2->Release();}
    ICoreWebView2Settings* s=nullptr;
    if(SUCCEEDED(gPage->get_Settings(&s))){
        s->put_AreDevToolsEnabled(FALSE);s->put_IsStatusBarEnabled(FALSE);
        ICoreWebView2Settings2* s2=nullptr;
        if(SUCCEEDED(s->QueryInterface(__uuidof(ICoreWebView2Settings2),(void**)&s2))){
            LPWSTR ua=nullptr;s2->get_UserAgent(&ua);s2->put_UserAgent((Take(ua)+L" VIceLinkApp/" VL_WIDE).c_str());s2->Release();
        }
        s->Release();
    }
    EventRegistrationToken t;
    // Not /api/: its answers, the live news among them, go straight from the site to the page.
    for(const Carried& c:kCarried)gPage->AddWebResourceRequestedFilter((std::wstring(VL_SITE L"")+c.path+L"*").c_str(),COREWEBVIEW2_WEB_RESOURCE_CONTEXT_ALL);
    gPage->AddWebResourceRequestedFilter(VL_SITE L"/visocial*",COREWEBVIEW2_WEB_RESOURCE_CONTEXT_ALL);
    gPage->AddWebResourceRequestedFilter(VL_SITE L"/app/cover*",COREWEBVIEW2_WEB_RESOURCE_CONTEXT_ALL);
    gPage->AddWebResourceRequestedFilter(VL_SITE L"/app/store*",COREWEBVIEW2_WEB_RESOURCE_CONTEXT_ALL);
    gPage->add_WebResourceRequested(Make<ICoreWebView2WebResourceRequestedEventHandler,ICoreWebView2*,ICoreWebView2WebResourceRequestedEventArgs*>(
        [](ICoreWebView2*,ICoreWebView2WebResourceRequestedEventArgs* a)->HRESULT{return Asked(a);}),&t);
    gPage->add_NavigationStarting(Make<ICoreWebView2NavigationStartingEventHandler,ICoreWebView2*,ICoreWebView2NavigationStartingEventArgs*>(
        [](ICoreWebView2*,ICoreWebView2NavigationStartingEventArgs* a)->HRESULT{
            LPWSTR p=nullptr;a->get_Uri(&p);std::wstring u=Take(p);
            if(!Inside(u)){a->put_Cancel(TRUE);Outside(u);}
            else{if(u.find(L'#')==std::wstring::npos)help::End(nullptr);gFront=0;Fit();}   // the page shows its site again when it is ready
            return S_OK;}),&t);
    gPage->add_NavigationCompleted(Make<ICoreWebView2NavigationCompletedEventHandler,ICoreWebView2*,ICoreWebView2NavigationCompletedEventArgs*>(
        [](ICoreWebView2*,ICoreWebView2NavigationCompletedEventArgs* a)->HRESULT{
            BOOL ok=TRUE;COREWEBVIEW2_WEB_ERROR_STATUS e{};a->get_IsSuccess(&ok);a->get_WebErrorStatus(&e);
            if(!ok&&e!=COREWEBVIEW2_WEB_ERROR_STATUS_OPERATION_CANCELED&&e!=COREWEBVIEW2_WEB_ERROR_STATUS_UNKNOWN)OfflinePage();
            else if(ok&&!gOffline)KillTimer(gWnd,1);
            else if(ok){LPWSTR p=nullptr;gPage->get_Source(&p);if(Ours(Take(p))){gOffline=false;KillTimer(gWnd,1);}}
            return S_OK;}),&t);
    gPage->add_NewWindowRequested(Make<ICoreWebView2NewWindowRequestedEventHandler,ICoreWebView2*,ICoreWebView2NewWindowRequestedEventArgs*>(
        [](ICoreWebView2*,ICoreWebView2NewWindowRequestedEventArgs* a)->HRESULT{
            LPWSTR p=nullptr;a->get_Uri(&p);std::wstring u=Take(p);a->put_Handled(TRUE);
            if(Inside(u)&&u!=L"about:blank"&&!Starts(u,L"data:"))gPage->Navigate(u.c_str());else Outside(u);
            return S_OK;}),&t);
    gPage->add_PermissionRequested(Make<ICoreWebView2PermissionRequestedEventHandler,ICoreWebView2*,ICoreWebView2PermissionRequestedEventArgs*>(
        [](ICoreWebView2*,ICoreWebView2PermissionRequestedEventArgs* a)->HRESULT{
            LPWSTR p=nullptr;a->get_Uri(&p);bool ours=Ours(Take(p));COREWEBVIEW2_PERMISSION_KIND k{};a->get_PermissionKind(&k);
            if(!ours)a->put_State(COREWEBVIEW2_PERMISSION_STATE_DENY);
            else if(k==COREWEBVIEW2_PERMISSION_KIND_MICROPHONE||k==COREWEBVIEW2_PERMISSION_KIND_NOTIFICATIONS||k==COREWEBVIEW2_PERMISSION_KIND_CLIPBOARD_READ)a->put_State(COREWEBVIEW2_PERMISSION_STATE_ALLOW);
            return S_OK;}),&t);
    gPage->add_WebMessageReceived(Make<ICoreWebView2WebMessageReceivedEventHandler,ICoreWebView2*,ICoreWebView2WebMessageReceivedEventArgs*>(
        [](ICoreWebView2*,ICoreWebView2WebMessageReceivedEventArgs* a)->HRESULT{
            LPWSTR p=nullptr,m=nullptr;a->get_Source(&p);if(!Ours(Take(p)))return S_OK;
            if(FAILED(a->TryGetWebMessageAsString(&m)))return S_OK;
            std::wstring s=Take(m);
            // Signed in: VI-Engine's launcher, when it is open, is told so (the account's public number), and takes it from there.
            if(Starts(s,L"ACCOUNT\t")){
                const ULONGLONG id=_wcstoui64(s.c_str()+8,nullptr,10);static const UINT told=RegisterWindowMessageW(L"VIceLinkSignedIn");
                if(HWND w=id?FindWindowW(L"VILauncher",nullptr):nullptr){DWORD pid=0;GetWindowThreadProcessId(w,&pid);AllowSetForegroundWindow(pid);PostMessageW(w,told,WPARAM(id),0);}
            }
            if(Starts(s,L"LANG\t")){const std::wstring code=s.substr(5,8);RegSetKeyValueW(HKEY_CURRENT_USER,kSaved,L"Language",REG_SZ,code.c_str(),DWORD((code.size()+1)*2));DWORD v=s==L"LANG\tfr";if(int(v)!=gFrench){gFrench=int(v);RegSetKeyValueW(HKEY_CURRENT_USER,kSaved,L"French",REG_DWORD,&v,sizeof v);}}
            if(s==L"CALL\t1")gCall=true;
            if(Starts(s,L"SOUND\t"))SoundOrder(s.substr(6));
            if(Starts(s,L"GAMES\t"))TakeGames(s.substr(6));
            if(Starts(s,L"GAMEICON\t"))GameIcon(s.substr(9));
            if(Starts(s,L"CONTROL\t"))help::Order(s.substr(8));
            if(s==L"CALL\t0"){gCall=false;help::End(nullptr);vl_sound::Stop();if(gTalk){gTalk=0;TrayDot();}}
            if(s.size()==6&&Starts(s,L"TALK\t")&&s[5]>=L'0'&&s[5]<=L'2'&&gTalk!=s[5]-L'0'){gTalk=s[5]-L'0';TrayDot();}
            if(Starts(s,L"KEEP\t")){size_t at=s.find(L'\t',5);if(at!=std::wstring::npos)Keep(s.substr(5,at-5),s.substr(at+1));}
            if(Starts(s,L"ROOMS\t"))Sweep(s.substr(6)+L",");
            if(s==L"FORGET")Sweep(L"");
            if(Starts(s,L"TOAST\t"))Toast(s);
            if(s==L"SETTINGS"){TellSettings();Tell(L"DEVICE\t"+Device());if(!gFound.empty())Tell(L"UPDATE\t"+gFound);}
            if(s==L"RESTART"&&!gCall)PostMessageW(gWnd,WM_UPDATE,1,0);
            if(s==L"OPTION\tstart\t1"||s==L"OPTION\tstart\t0"){if(AutoStart()!=(s.back()==L'1'))ToggleAutoStart();TellSettings();}
            if(s==L"OPTION\tstay\t1"||s==L"OPTION\tstay\t0"){DWORD v=s.back()==L'1';RegSetKeyValueW(HKEY_CURRENT_USER,kSaved,L"Stay",REG_DWORD,&v,sizeof v);TellSettings();}
            if(Starts(s,L"HOTKEY\t"))Hotkey(s);
            if(Starts(s,L"WEB\t"))SiteOrder(s);
            if(s==L"LIBRARY")library::Scan();
            if(Starts(s,L"LIBPLAY\t"))Tell(library::Play(s.substr(8))?L"LIBOK":L"LIBFAIL");
            if(Starts(s,L"LIBPICK\t"))library::Choose(s.substr(8));
            if(s==L"RUNNERS")Tell(runner::List());
            if(s==L"RUNNER\tfind"){static ULONGLONG when=0;if(!when||GetTickCount64()-when>20000){when=GetTickCount64();CloseHandle(CreateThread(nullptr,0,runner::Find,gWnd,0,nullptr));}else Tell(L"RUNNERSFOUND");}
            if(s==L"OPTION\toverlay\t1"||s==L"OPTION\toverlay\t0"){DWORD v=s.back()==L'1';RegSetKeyValueW(HKEY_CURRENT_USER,kSaved,L"Overlay",REG_DWORD,&v,sizeof v);over::Look();TellSettings();}
            if(s==L"RUNNER\tpick")PostMessageW(gWnd,WM_RUNNER,0,0);
            if(s==L"RUNNER\tplay")Tell(runner::Play()?L"PLAYING\t1":L"PLAYING\t0");
            if(Starts(s,L"RUNNER\tuse\t")){const auto id=s.substr(11);if(!runner::Path(id).empty())runner::Keep(L"Runner",id);Tell(runner::List());}
            if(s==L"MODS"||Starts(s,L"MOD\t"))ModOrder(s);
            int n=0;if(swscanf(s.c_str(),L"BADGE\t%d",&n)==1&&n>=-1&&n<=99&&n!=gWaiting){gWaiting=n;Waiting();}
            return S_OK;}),&t);
    gPage->add_ContainsFullScreenElementChanged(Make<ICoreWebView2ContainsFullScreenElementChangedEventHandler,ICoreWebView2*,IUnknown*>(
        [](ICoreWebView2* w,IUnknown*)->HRESULT{BOOL on=FALSE;w->get_ContainsFullScreenElement(&on);gCover=on;if(!OverlayOn())Full(on);Fit();return S_OK;}),&t);
    gPage->add_DocumentTitleChanged(Make<ICoreWebView2DocumentTitleChangedEventHandler,ICoreWebView2*,IUnknown*>(
        [](ICoreWebView2* w,IUnknown*)->HRESULT{
            LPWSTR p=nullptr;w->get_DocumentTitle(&p);std::wstring s=Take(p);
            SetWindowTextW(gWnd,Starts(s,L"(")?s.c_str():kName);return S_OK;}),&t);
    gPage->add_ProcessFailed(Make<ICoreWebView2ProcessFailedEventHandler,ICoreWebView2*,ICoreWebView2ProcessFailedEventArgs*>(
        [](ICoreWebView2*,ICoreWebView2ProcessFailedEventArgs* a)->HRESULT{
            COREWEBVIEW2_PROCESS_FAILED_KIND k{};a->get_ProcessFailedKind(&k);
            help::End(nullptr);
            if(k==COREWEBVIEW2_PROCESS_FAILED_KIND_RENDER_PROCESS_EXITED)gPage->Reload();
            else if(k==COREWEBVIEW2_PROCESS_FAILED_KIND_BROWSER_PROCESS_EXITED){gQuit=true;DestroyWindow(gWnd);}
            return S_OK;}),&t);
    Fit();gPage->Navigate((InviteLink(GetCommandLineW()).empty()?std::wstring(wcsstr(GetCommandLineW(),L"--servers")?VL_SITE L"/visocial#play":kHome):VL_SITE L"/visocial#invite="+InviteLink(GetCommandLineW())).c_str());if(!gTest.empty()){SetTimer(gWnd,5,9000,nullptr);SetTimer(gWnd,3,14000,nullptr);}return S_OK;
}
struct Shot final:ICoreWebView2CapturePreviewCompletedHandler{
    IStream* file;explicit Shot(IStream* f):file(f){}
    HRESULT STDMETHODCALLTYPE QueryInterface(REFIID,void** p) override{*p=this;return S_OK;}
    ULONG STDMETHODCALLTYPE AddRef() override{return 1;}
    ULONG STDMETHODCALLTYPE Release() override{return 1;}
    HRESULT STDMETHODCALLTYPE Invoke(HRESULT) override{file->Commit(STGC_DEFAULT);file->Release();return S_OK;}
};
// The trial: a picture of the window and what the page says of itself.
static void Trial(){
    std::wstring to=gTest+L"\\page.png";IStream* s=nullptr;
    if(SUCCEEDED(SHCreateStreamOnFileEx(to.c_str(),STGM_CREATE|STGM_WRITE,FILE_ATTRIBUTE_NORMAL,TRUE,nullptr,&s)))
        gPage->CapturePreview(COREWEBVIEW2_CAPTURE_PREVIEW_IMAGE_FORMAT_PNG,s,new Shot(s));
    gPage->ExecuteScript(LR"((()=>{const r=performance.getEntriesByType('resource').map(x=>[new URL(x.name).pathname,x.transferSize,Math.round(x.duration)]);
        const x=new XMLHttpRequest;x.open('GET','/app/store?k=room-essai',false);x.send();
        return {kept:x.status+' '+x.responseText,href:location.href,carried:'carried' in document.documentElement.dataset,agent:navigator.userAgent.split(' ').pop(),secure:isSecureContext,user:typeof state==='object'&&state?state.user?.name??null:'no state',
        rooms:document.querySelectorAll('#rooms [data-tab]').length,posts:document.querySelectorAll('#posts .post').length,status:document.querySelector('#status').textContent,cut:document.querySelector('#cut')?.textContent||'',
        fonts:[...document.fonts].filter(f=>f.status==='loaded').length,pictures:[...document.images].map(i=>[i.src.slice(15,60),i.naturalWidth]),start:Math.round(performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd),asked:r}})())",
        Make<ICoreWebView2ExecuteScriptCompletedHandler,HRESULT,LPCWSTR>([](HRESULT,LPCWSTR j)->HRESULT{
            std::wstring w=j?j:L"";int n=WideCharToMultiByte(CP_UTF8,0,w.data(),int(w.size()),nullptr,0,nullptr,nullptr);std::string b(size_t(n),0);WideCharToMultiByte(CP_UTF8,0,w.data(),int(w.size()),&b[0],n,nullptr,nullptr);
            HANDLE f=CreateFileW((gTest+L"\\result.txt").c_str(),GENERIC_WRITE,0,nullptr,CREATE_ALWAYS,FILE_ATTRIBUTE_NORMAL,nullptr);DWORD d;if(f!=INVALID_HANDLE_VALUE){WriteFile(f,b.data(),DWORD(b.size()),&d,nullptr);CloseHandle(f);}
            SetTimer(gWnd,4,2500,nullptr);return S_OK;}));
}
static HRESULT Environment(HRESULT hr,ICoreWebView2Environment* e){
    if(SUCCEEDED(hr)&&e){gEnv=e;e->AddRef();}
    if(FAILED(hr)||!e||FAILED(e->CreateCoreWebView2Controller(gWnd,Make<ICoreWebView2CreateCoreWebView2ControllerCompletedHandler,HRESULT,ICoreWebView2Controller*>(Ready))))NoRuntime();
    return S_OK;
}
static void StartPage(){
    // Voice and messages keep their rhythm when the window is hidden or covered.
    std::wstring extra=L"--disable-background-timer-throttling --disable-renderer-backgrounding --disable-backgrounding-occluded-windows --autoplay-policy=no-user-gesture-required";
#ifdef VL_TRIAL
    extra+=VL_TRIAL;   // a trial build only: the page beside a local copy of the site
#endif
    if(gNoNet)extra+=L" --host-resolver-rules=\"MAP * ~NOTFOUND\"";
    SetEnvironmentVariableW(L"WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS",extra.c_str());
    std::wstring dir=Home();CreateDirectoryW(dir.c_str(),nullptr);
    wchar_t exe[MAX_PATH];GetModuleFileNameW(nullptr,exe,MAX_PATH);std::wstring dll(exe);dll=dll.substr(0,dll.rfind(L'\\'))+L"\\WebView2Loader.dll";
    using Create=HRESULT(STDAPICALLTYPE*)(PCWSTR,PCWSTR,ICoreWebView2EnvironmentOptions*,ICoreWebView2CreateCoreWebView2EnvironmentCompletedHandler*);
    HMODULE lib=LoadLibraryExW(dll.c_str(),nullptr,LOAD_WITH_ALTERED_SEARCH_PATH);
    Create make=lib?(Create)(void*)GetProcAddress(lib,"CreateCoreWebView2EnvironmentWithOptions"):nullptr;
    if(!make||FAILED(make(nullptr,(dir+L"\\Data").c_str(),nullptr,Make<ICoreWebView2CreateCoreWebView2EnvironmentCompletedHandler,HRESULT,ICoreWebView2Environment*>(Environment))))
        PostMessageW(gWnd,WM_APP+2,0,0);
}
// vicelinkapp://invite/ABCDE12345: an invitation of the site, opened here. Ten letters and digits, nothing else gets in.
static std::wstring InviteCode(std::wstring s){
    for(auto& c:s)if(c>=L'a'&&c<=L'z')c-=32;
    return s.size()==10&&s.find_first_not_of(L"ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789")==std::wstring::npos?s:L"";
}
static std::wstring InviteLink(const wchar_t* line){
    static const wchar_t kStart[]=L"vicelinkapp://invite/";const wchar_t* at=wcsstr(line,kStart);if(!at)return L"";
    at+=wcslen(kStart);size_t n=0;while(at[n]&&at[n]!=L'"'&&at[n]!=L'/'&&at[n]!=L' ')n++;return InviteCode(std::wstring(at,n));
}
static void LinkKind(){
    wchar_t exe[MAX_PATH];GetModuleFileNameW(nullptr,exe,MAX_PATH);const std::wstring run=L"\""+std::wstring(exe)+L"\" \"%1\"",kind=L"URL:VIceLink",root=L"Software\\Classes\\vicelinkapp";
    RegSetKeyValueW(HKEY_CURRENT_USER,root.c_str(),nullptr,REG_SZ,kind.c_str(),DWORD((kind.size()+1)*2));RegSetKeyValueW(HKEY_CURRENT_USER,root.c_str(),L"URL Protocol",REG_SZ,L"",2);
    RegSetKeyValueW(HKEY_CURRENT_USER,(root+L"\\shell\\open\\command").c_str(),nullptr,REG_SZ,run.c_str(),DWORD((run.size()+1)*2));
}
static LRESULT CALLBACK Proc(HWND w,UINT m,WPARAM a,LPARAM b){
    if(m==gShow&&gShow){Show(true);return 0;}
    // VI Launcher opens the servers (--servers).
    if(m==gServers&&gServers){Show(true);if(gPage)gPage->ExecuteScript(L"location.hash='play'",nullptr);return 0;}
    if(m==gTaskbar&&gTaskbar){Tray(NIM_ADD);return 0;}
    if(m==gButton&&gButton){if(gWaiting)Waiting();return 0;}   // Windows made the button again: its bubble too
    switch(m){
    case WM_SIZE:case WM_SHOWWINDOW:if(m==WM_SHOWWINDOW)PostMessageW(w,WM_APP+3,0,0);Fit();return 0;
    case WM_APP+3:Fit();return 0;
    case WM_MOVE:if(gCtrl)gCtrl->NotifyParentWindowPositionChanged();for(auto& [id,s]:gSites)if(s.ctrl)s.ctrl->NotifyParentWindowPositionChanged();return 0;
    case WM_SETFOCUS:Focus();return 0;
    case WM_GETMINMAXINFO:((MINMAXINFO*)b)->ptMinTrackSize={420,480};return 0;
    case WM_DPICHANGED:{RECT* r=(RECT*)b;SetWindowPos(w,nullptr,r->left,r->top,r->right-r->left,r->bottom-r->top,SWP_NOZORDER|SWP_NOACTIVATE);return 0;}
    case WM_ACTIVATE:if(LOWORD(a)==WA_INACTIVE&&over::open)PostMessageW(w,WM_APP+9,0,0);break;
    case WM_APP+9:if(over::open&&GetForegroundWindow()==over::game)over::Close(false);return 0;
    case WM_TIMER:if(a==8){over::Look();return 0;}if(a==6){SeeGames();return 0;}if(a==5){KillTimer(w,5);gPage->ExecuteScript(L"chrome.webview.postMessage('KEEP\\troom-essai\\t[\"\u00e9t\u00e9\"]')",nullptr);return 0;}if(a==3){KillTimer(w,3);Trial();return 0;}if(a==4){gQuit=true;DestroyWindow(w);return 0;}if(gPage)gPage->Navigate(kHome);return 0;
    case WM_SOUND:{std::wstring* t=(std::wstring*)b;Tell(*t);delete t;return 0;}
    case WM_APP+2:NoRuntime();return 0;
    case WM_MOD:{std::wstring* t=(std::wstring*)b;Tell(*t);if(t->size()<3||t->back()>L'9'){if(Mods().empty())ports::Follow(ports::Folder());Tell(ModsSay());}delete t;return 0;}
    case library::Ready:Tell(library::Accept((library::Games*)b));return 0;
    case library::Pick:{
        std::wstring tag;
        if(b)tag.swap(library::pendingTag);
        else if(a<sizeof(library::keys)/sizeof(*library::keys))tag=library::keys[a];
        if(!tag.empty()){runner::Pick(w,tag);library::Scan();}
        return 0;
    }
    case WM_RUNNER:if(a==2){Tell(ports::Pick(w)?L"MODSET\tfolder":L"MODSET\tnofolder");Tell(ModsSay());return 0;}if(!a)runner::Pick(w);Tell(runner::List());if(a)Tell(L"RUNNERSFOUND");return 0;
    // An invitation opened while VIceLink runs: the other copy hands its code over.
    case WM_COPYDATA:{
        const auto* d=(const COPYDATASTRUCT*)b;if(!d||d->dwData!=0x564C4956||d->cbData!=20||!d->lpData)return FALSE;
        const auto code=InviteCode(std::wstring((const wchar_t*)d->lpData,10));if(code.empty())return FALSE;
        Show(true);if(gPage)gPage->ExecuteScript((L"location.hash='invite="+code+L"'").c_str(),nullptr);return TRUE;
    }
    case WM_UPDATE:
        if(a){ShowWindow(w,SW_HIDE);if(Splash(true)){SavePlace();gQuit=true;DestroyWindow(w);}else Show(false);return 0;}
        {std::wstring* v=(std::wstring*)b;if(gFound!=*v){gFound=*v;Tell(L"UPDATE\t"+gFound);
        Toast(L"TOAST\tupdate\t"+std::wstring(T(L"VIceLink update",L"Mise à jour VIceLink"))+L"\t"+T(L"Version ",L"La version ")+gFound+T(L" is here. Click to update.",L" est là. Clique pour mettre à jour."));}delete v;}return 0;
    case WM_TRAY:if(LOWORD(b)==WM_LBUTTONUP)Show(true);if(LOWORD(b)==WM_RBUTTONUP)Menu();return 0;
    case WM_HOTKEY:if(a==over::kKey){if(over::open)over::Close(true);else over::Open();return 0;}Tell(L"KEY\t"+std::to_wstring(int(a)));return 0;
    case WM_CLOSE:
        if(over::open){over::Close(true);return 0;}
        if(!Stay()){SavePlace();ShowWindow(w,SW_HIDE);gQuit=true;DestroyWindow(w);return 0;}
        SavePlace();ShowWindow(w,SW_HIDE);Fit();
        {DWORD told=0,n=sizeof told;RegGetValueW(HKEY_CURRENT_USER,kSaved,L"Told",RRF_RT_REG_DWORD,nullptr,&told,&n);
        if(!told){told=1;RegSetKeyValueW(HKEY_CURRENT_USER,kSaved,L"Told",REG_DWORD,&told,sizeof told);
            NOTIFYICONDATAW i=gTray;i.uFlags=NIF_INFO;lstrcpynW(i.szInfoTitle,kName,64);
            lstrcpynW(i.szInfo,T(L"VIceLink stays open near the clock. Right-click its icon to quit.",L"VIceLink reste ouvert près de l’horloge. Clic droit sur l’icône pour quitter."),256);
            Shell_NotifyIconW(NIM_MODIFY,&i);}}
        return 0;
    case WM_QUERYENDSESSION:return TRUE;
    case WM_ENDSESSION:if(a){SavePlace();gQuit=true;DestroyWindow(w);}return 0;
    case WM_DESTROY:
        if(IsWindowVisible(w))SavePlace();
        help::End(nullptr);over::End();FreeKeys();Tray(NIM_DELETE);DropSites();if(gCtrl)gCtrl->Close();PostQuitMessage(0);return 0;
    }
    return DefWindowProcW(w,m,a,b);
}
int WINAPI wWinMain(HINSTANCE h,HINSTANCE,LPWSTR line,int){
    gShow=RegisterWindowMessageW(L"VIceLinkShow");gServers=RegisterWindowMessageW(L"VIceLinkServers");gTaskbar=RegisterWindowMessageW(L"TaskbarCreated");gButton=RegisterWindowMessageW(L"TaskbarButtonCreated");
    int words=0;LPWSTR* word=CommandLineToArgvW(GetCommandLineW(),&words);
    for(int i=1;word&&i<words;i++)if(!wcsncmp(word[i],L"--test=",7))gTest=word[i]+7;
    LocalFree(word);
    if(!gTest.empty()){
        gNoNet=wcsstr(line,L"--offline");kClass=L"VIceLinkTest";kSaved=L"Software\\VIceLink-Test";
        if(GetFileAttributesW(gTest.c_str())==INVALID_FILE_ATTRIBUTES)return 1;
    }
    CreateMutexW(nullptr,FALSE,gTest.empty()?L"VIceLinkApp":L"VIceLinkAppTest");
    bool second=GetLastError()==ERROR_ALREADY_EXISTS,quit=wcsstr(line,L"--quit"),tray=wcsstr(line,L"--tray");
    if(second||quit){
        HWND w=FindWindowW(kClass,nullptr);
        if(w&&quit)SendMessageTimeoutW(w,WM_ENDSESSION,TRUE,0,SMTO_ABORTIFHUNG,5000,nullptr);
        else if(w&&!tray){DWORD pid;GetWindowThreadProcessId(w,&pid);AllowSetForegroundWindow(pid);const auto code=InviteLink(line);if(code.empty())PostMessageW(w,wcsstr(line,L"--servers")?gServers:gShow,0,0);else{COPYDATASTRUCT d{0x564C4956,20,(void*)code.data()};SendMessageTimeoutW(w,WM_COPYDATA,0,(LPARAM)&d,SMTO_ABORTIFHUNG,5000,nullptr);}}
        return 0;
    }
    SetProcessDpiAwarenessContext(DPI_AWARENESS_CONTEXT_PER_MONITOR_AWARE_V2);
    SetCurrentProcessExplicitAppUserModelID(L"VIMP.VIceLink");
    if(FAILED(CoInitializeEx(nullptr,COINIT_APARTMENTTHREADED)))return 1;
    // The splash, before anything else: only when somebody opens VIceLink, not when it starts with Windows.
    if(wcsstr(line,L"--splash")||(gTest.empty()&&!tray))if(Splash()){CoUninitialize();return 0;}
    WNDCLASSEXW c{sizeof c};c.lpfnWndProc=Proc;c.hInstance=h;c.lpszClassName=kClass;c.hCursor=LoadCursorW(nullptr,IDC_ARROW);
    c.hIcon=LoadIconW(h,MAKEINTRESOURCEW(1));c.hIconSm=(HICON)LoadImageW(h,MAKEINTRESOURCEW(1),IMAGE_ICON,GetSystemMetrics(SM_CXSMICON),GetSystemMetrics(SM_CYSMICON),0);
    c.hbrBackground=CreateSolidBrush(RGB(62,39,88));RegisterClassExW(&c);
    UINT dpi=GetDpiForSystem();
    gWnd=CreateWindowExW(0,kClass,kName,WS_OVERLAPPEDWINDOW|WS_CLIPCHILDREN,CW_USEDEFAULT,CW_USEDEFAULT,MulDiv(1360,dpi,96),MulDiv(860,dpi,96),nullptr,nullptr,h,nullptr);
    if(!gWnd)return 1;
    BOOL dark=TRUE;DwmSetWindowAttribute(gWnd,20,&dark,sizeof dark);
    COLORREF bar=RGB(62,39,88);DwmSetWindowAttribute(gWnd,35,&bar,sizeof bar);
    gTray.hWnd=gWnd;gTray.uID=1;gTray.uFlags=NIF_MESSAGE|NIF_ICON|NIF_TIP;gTray.uCallbackMessage=WM_TRAY;gTray.hIcon=gPlain=c.hIconSm;lstrcpynW(gTray.szTip,kName,128);Tray(NIM_ADD);
    WINDOWPLACEMENT p{};DWORD n=sizeof p;int cmd=SW_SHOWNORMAL;
    if(RegGetValueW(HKEY_CURRENT_USER,kSaved,L"Window",RRF_RT_REG_BINARY,nullptr,&p,&n)==ERROR_SUCCESS&&n==sizeof p){
        cmd=p.showCmd==SW_SHOWMAXIMIZED||(p.flags&WPF_RESTORETOMAXIMIZED&&p.showCmd==SW_SHOWMINIMIZED)?SW_SHOWMAXIMIZED:SW_SHOWNORMAL;
        p.length=sizeof p;p.showCmd=SW_HIDE;SetWindowPlacement(gWnd,&p);
    }
    if(!gTest.empty()){SetWindowLongPtrW(gWnd,GWL_EXSTYLE,WS_EX_TOOLWINDOW|WS_EX_NOACTIVATE);SetWindowPos(gWnd,HWND_BOTTOM,-9000,-9000,1360,860,SWP_NOACTIVATE);ShowWindow(gWnd,SW_SHOWNOACTIVATE);}
    else if(!tray){ShowWindow(gWnd,cmd);UpdateWindow(gWnd);}
    if(gTest.empty()){LinkKind();SetTimer(gWnd,8,1500,nullptr);}
    if(gTest.empty())CloseHandle(CreateThread(nullptr,0,Watch,nullptr,0,nullptr));
    StartPage();
    MSG m;while(GetMessageW(&m,nullptr,0,0)>0){TranslateMessage(&m);DispatchMessageW(&m);}
    CoUninitialize();return 0;
}
