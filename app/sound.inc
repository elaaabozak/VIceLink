// The sound of a shared screen, or of one program alone (music listened to together): taken by the application itself, so that no box
// has to be ticked in the window of the browser. Windows 10 2004 or later (process loopback). Everything but VIceLink: the voices of
// the call never go back to the people who speak. Sent to the page 50 times a second, 48 kHz, two channels, 16 bits, in base64.
#include <mmdeviceapi.h>
#include <audioclient.h>
#include <audiopolicy.h>
#include <tlhelp32.h>
#include <set>
#include <atomic>
namespace vl_sound{
static const GUID kClient={0x1CB9AD4C,0xDBFA,0x4C32,{0xB1,0x78,0xC2,0xF5,0x68,0xA7,0x03,0xB2}},kCapture={0xC8ADBD64,0xE71E,0x48A0,{0xA4,0xDE,0x18,0x5C,0x39,0x5C,0xD3,0x17}},
    kDevices={0xBCDE0395,0xE52F,0x467C,{0x8E,0x3D,0xC4,0x57,0x92,0x91,0x69,0x2E}},kEnum={0xA95664D2,0x9614,0x4F35,{0xA7,0x46,0xDE,0x8D,0xB6,0x36,0x17,0xE6}},
    kSessions={0x77AA99A0,0x1BD6,0x484F,{0x8B,0xC7,0x2C,0x65,0x4C,0x9A,0x9B,0x6F}},kControl2={0xbfb7ff88,0x7239,0x4fc9,{0x8f,0xa2,0x07,0xc9,0x50,0xbe,0x9c,0x6d}},
    kDone={0x41D949AB,0x9862,0x444A,{0x80,0xF6,0xC2,0x61,0x33,0x4D,0xA5,0xEB}},kAgile={0x94ea2b94,0xe9cc,0x49e0,{0xc0,0xff,0xee,0x64,0xca,0x8f,0x5b,0x90}};
struct Loop{DWORD type,pid,mode;};   // AUDIOCLIENT_ACTIVATION_PARAMS: 1 process loopback; mode 0 this program and its children, 1 all but them
struct Operation:IUnknown{virtual HRESULT STDMETHODCALLTYPE GetActivateResult(HRESULT*,IUnknown**)=0;};
struct Handler:IUnknown{virtual HRESULT STDMETHODCALLTYPE ActivateCompleted(Operation*)=0;};
struct Done final:Handler{
    std::atomic<long> n{1};HANDLE ready=CreateEventW(nullptr,TRUE,FALSE,nullptr);
    ~Done(){CloseHandle(ready);}
    HRESULT STDMETHODCALLTYPE QueryInterface(REFIID id,void** p)override{if(IsEqualGUID(id,IID_IUnknown)||IsEqualGUID(id,kDone)||IsEqualGUID(id,kAgile)){*p=this;AddRef();return S_OK;}*p=nullptr;return E_NOINTERFACE;}
    ULONG STDMETHODCALLTYPE AddRef()override{return ++n;}
    ULONG STDMETHODCALLTYPE Release()override{long v=--n;if(!v)delete this;return v;}
    HRESULT STDMETHODCALLTYPE ActivateCompleted(Operation*)override{SetEvent(ready);return S_OK;}
};
static IAudioClient* Open(DWORD pid,DWORD mode){
    typedef HRESULT(STDAPICALLTYPE*Fn)(LPCWSTR,REFIID,PROPVARIANT*,Handler*,Operation**);
    HMODULE dll=LoadLibraryExW(L"mmdevapi.dll",nullptr,LOAD_LIBRARY_SEARCH_SYSTEM32);auto fn=dll?(Fn)(void*)GetProcAddress(dll,"ActivateAudioInterfaceAsync"):nullptr;if(!fn)return nullptr;
    Loop loop{1,pid,mode};PROPVARIANT v{};v.vt=VT_BLOB;v.blob.cbSize=sizeof loop;v.blob.pBlobData=(BYTE*)&loop;
    Done* done=new Done;Operation* op=nullptr;IAudioClient* client=nullptr;
    if(SUCCEEDED(fn(L"VAD\\Process_Loopback",kClient,&v,done,&op))&&WaitForSingleObject(done->ready,4000)==WAIT_OBJECT_0){
        HRESULT r=E_FAIL;IUnknown* got=nullptr;
        if(SUCCEEDED(op->GetActivateResult(&r,&got))&&SUCCEEDED(r)&&got)got->QueryInterface(kClient,(void**)&client);
        if(got)got->Release();
    }
    if(op)op->Release();done->Release();return client;
}
static std::wstring Base64(const BYTE* p,size_t n){
    static const wchar_t k[]=L"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";std::wstring s;s.reserve(n*4/3+4);
    for(size_t i=0;i<n;i+=3){unsigned v=p[i]<<16|(i+1<n?p[i+1]<<8:0)|(i+2<n?p[i+2]:0);s+=k[v>>18];s+=k[v>>12&63];s+=i+1<n?k[v>>6&63]:L'=';s+=i+2<n?k[v&63]:L'=';}
    return s;
}
static std::atomic<unsigned> turn{0};          // the capture under way; another number ends it
struct Work{DWORD pid;unsigned turn;std::function<void(std::wstring)> say;};
// Runs until `turn` changes. Says "SOUND\t1" once it runs, "PCM\t..." , and "SOUND\t0" if Windows refuses.
static DWORD WINAPI Capture(void* arg){
    Work w=*(Work*)arg;delete (Work*)arg;
    HRESULT com=CoInitializeEx(nullptr,COINIT_MULTITHREADED);
    IAudioClient* c=w.pid?Open(w.pid,0):Open(GetCurrentProcessId(),1);IAudioCaptureClient* in=nullptr;HANDLE more=CreateEventW(nullptr,FALSE,FALSE,nullptr);
    WAVEFORMATEX f{};f.wFormatTag=WAVE_FORMAT_PCM;f.nChannels=2;f.nSamplesPerSec=48000;f.wBitsPerSample=16;f.nBlockAlign=4;f.nAvgBytesPerSec=192000;
    bool on=c&&SUCCEEDED(c->Initialize(AUDCLNT_SHAREMODE_SHARED,0x00020000|0x00040000|0x80000000,200000,0,&f,nullptr))   // loopback, event, converted
        &&SUCCEEDED(c->SetEventHandle(more))&&SUCCEEDED(c->GetService(kCapture,(void**)&in))&&SUCCEEDED(c->Start());
    w.say(on?L"SOUND\t1":L"SOUND\t0");
    std::vector<BYTE> hold;hold.reserve(19200);
    while(on&&turn==w.turn){
        WaitForSingleObject(more,100);
        for(UINT32 n=0;SUCCEEDED(in->GetNextPacketSize(&n))&&n;){
            BYTE* p=nullptr;DWORD flags=0;if(FAILED(in->GetBuffer(&p,&n,&flags,nullptr,nullptr)))break;
            if(flags&AUDCLNT_BUFFERFLAGS_SILENT)hold.insert(hold.end(),n*4,0);else hold.insert(hold.end(),p,p+n*4);
            in->ReleaseBuffer(n);
        }
        if(hold.size()>=3840){w.say(L"PCM\t"+Base64(hold.data(),hold.size()));hold.clear();}
    }
    if(on)c->Stop();if(in)in->Release();if(c)c->Release();CloseHandle(more);if(SUCCEEDED(com))CoUninitialize();return 0;
}
static void Stop(){++turn;}
static void Start(DWORD pid,std::function<void(std::wstring)> say){
    HANDLE t=CreateThread(nullptr,0,Capture,new Work{pid,++turn,say},0,nullptr);if(t)CloseHandle(t);
}
// The programs that have a sound now: "pid|name|title" by tabs. Not VIceLink, not the sounds of Windows.
struct Titles{std::map<DWORD,std::wstring> of;};
static BOOL CALLBACK Title(HWND w,LPARAM p){
    if(!IsWindowVisible(w)||GetWindow(w,GW_OWNER))return TRUE;
    wchar_t t[120];if(!GetWindowTextW(w,t,120))return TRUE;DWORD id=0;GetWindowThreadProcessId(w,&id);((Titles*)p)->of.emplace(id,t);return TRUE;
}
typedef std::map<DWORD,std::pair<DWORD,std::wstring>> Tree;   // process -> its parent and its file
static Tree Running(){Tree all;
    if(HANDLE s=CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS,0);s!=INVALID_HANDLE_VALUE){PROCESSENTRY32W e{};e.dwSize=sizeof e;for(BOOL ok=Process32FirstW(s,&e);ok;ok=Process32NextW(s,&e))all[e.th32ProcessID]={e.th32ParentProcessID,e.szExeFile};CloseHandle(s);}
    return all;}
// The program itself: the highest parent with the same file (a browser plays from a child of its own).
static DWORD Root(const Tree& all,DWORD id){for(int i=0;i<12;i++){auto a=all.find(id);if(a==all.end())break;auto b=all.find(a->second.first);if(b==all.end()||_wcsicmp(b->second.second.c_str(),a->second.second.c_str()))break;id=b->first;}return id;}
static DWORD Whole(DWORD id){return Root(Running(),id);}
static std::wstring List(){
    Tree all=Running();Titles titles;EnumWindows(Title,(LPARAM)&titles);
    auto root=[&](DWORD id){return Root(all,id);};
    auto mine=[&](DWORD id){for(int i=0;i<12&&id;i++){if(id==GetCurrentProcessId())return true;auto a=all.find(id);if(a==all.end()||a->second.first==id)break;id=a->second.first;}return false;};
    std::wstring out;std::set<DWORD> seen;IMMDeviceEnumerator* e=nullptr;IMMDevice* d=nullptr;IAudioSessionManager2* m=nullptr;IAudioSessionEnumerator* list=nullptr;int n=0;
    if(SUCCEEDED(CoCreateInstance(kDevices,nullptr,CLSCTX_ALL,kEnum,(void**)&e))&&SUCCEEDED(e->GetDefaultAudioEndpoint(eRender,eMultimedia,&d))&&SUCCEEDED(d->Activate(kSessions,CLSCTX_ALL,nullptr,(void**)&m))&&SUCCEEDED(m->GetSessionEnumerator(&list)))list->GetCount(&n);
    for(int pass=0;pass<2;pass++)for(int i=0;i<n&&seen.size()<20;i++){   // those that play now first
        IAudioSessionControl* c=nullptr;IAudioSessionControl2* c2=nullptr;if(FAILED(list->GetSession(i,&c)))continue;
        AudioSessionState st=AudioSessionStateInactive;c->GetState(&st);DWORD id=0;
        if(SUCCEEDED(c->QueryInterface(kControl2,(void**)&c2))){if(c2->IsSystemSoundsSession()!=S_OK)c2->GetProcessId(&id);c2->Release();}
        c->Release();if(!id||(st==AudioSessionStateActive)!=(pass==0)||st==AudioSessionStateExpired||mine(id))continue;
        id=root(id);if(!seen.insert(id).second)continue;
        std::wstring name=all.count(id)?all[id].second:L"",title=titles.of.count(id)?titles.of[id]:L"";if(name.size()>4&&!_wcsicmp(name.c_str()+name.size()-4,L".exe"))name.resize(name.size()-4);
        for(auto* s:{&name,&title})for(auto& x:*s)if(x==L'\t'||x==L'|'||x<32)x=L' ';
        if(!name.empty())out+=L"\t"+std::to_wstring(id)+L"|"+name+L"|"+title+L"|"+(pass?L"0":L"1");
    }
    if(list)list->Release();if(m)m->Release();if(d)d->Release();if(e)e->Release();return L"SOUNDS"+out;
}
}
