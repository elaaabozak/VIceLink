 // Local catalogue. The web page only receives display names and opaque IDs.
namespace library {
using W=std::wstring;
struct Game { W name,store,target,tag; };
using Games=std::map<W,Game>;
static const UINT Ready=WM_APP+20,Pick=WM_APP+21;
static const wchar_t* keys[]={L"minecraft",L"rust",L"valheim",L"terraria",L"cs2",L"gmod",L"palworld",L"ark",L"zomboid"};
static Games entries;
static bool busy=false;
static bool CatalogTag(const W& tag){
    return tag.size()==13&&tag[0]==L'g'&&tag.find_first_not_of(L"0123456789abcdef",1)==W::npos;
}
static W pendingTag;
static void Choose(const W& tag){
    if(CatalogTag(tag)){
        pendingTag=tag;PostMessageW(gWnd,Pick,0,1);
        return;
    }
    for(size_t i=0;i<sizeof(keys)/sizeof(*keys);++i)if(tag==keys[i])PostMessageW(gWnd,Pick,i,0);
}
static bool Local(const W& path){
    return path.size()>6&&path[1]==L':'&&path[2]==L'\\'&&!lstrcmpiW(path.c_str()+path.size()-4,L".exe")&&runner::File(path);
}
static void Collect(Games& out){
    const std::map<W,W> steam={{L"252490",L"rust"},{L"892970",L"valheim"},{L"105600",L"terraria"},{L"730",L"cs2"},{L"4000",L"gmod"},{L"1623730",L"palworld"},{L"346110",L"ark"},{L"108600",L"zomboid"}};
    std::vector<W> saved(keys,keys+sizeof(keys)/sizeof(*keys));
    HKEY prefs=nullptr;
    if(RegOpenKeyExW(HKEY_CURRENT_USER,kSaved,0,KEY_QUERY_VALUE,&prefs)==ERROR_SUCCESS){
        for(DWORD i=0;;i++){
            wchar_t key[256];DWORD length=256;
            auto status=RegEnumValueW(prefs,i,key,&length,nullptr,nullptr,nullptr,nullptr);
            if(status==ERROR_MORE_DATA)continue;
            if(status!=ERROR_SUCCESS)break;
            W name(key,length);
            if(name.find(L"Library-")==0&&CatalogTag(name.substr(8)))saved.push_back(name.substr(8));
        }
        RegCloseKey(prefs);
    }
    for(const auto& g:saved){
        W tag=g,file=runner::Reg(HKEY_CURRENT_USER,kSaved,(L"Library-"+tag).c_str());
        if(Local(file))out[L"custom-"+tag]={file.substr(file.rfind(L'\\')+1),L"PC",file,tag};
    }
    for(HKEY root:{HKEY_LOCAL_MACHINE,HKEY_CURRENT_USER})for(W prefix:{L"Software\\",L"Software\\WOW6432Node\\"})for(bool gog:{true,false}){
        W base=prefix+(gog?L"GOG.com\\Games":L"Microsoft\\Windows\\CurrentVersion\\Uninstall");
        HKEY h=nullptr;if(RegOpenKeyExW(root,base.c_str(),0,KEY_READ,&h)!=ERROR_SUCCESS)continue;
        wchar_t sub[512];
        for(DWORD i=0;RegEnumKeyW(h,i,sub,512)==ERROR_SUCCESS;++i){
            W id=sub,k=base+L"\\"+id;
            if(!gog){if(id.find(L"Steam App ")!=0)continue;id.erase(0,10);}
            if(id.empty()||id.find_first_not_of(L"0123456789")!=W::npos)continue;
            W name=runner::Reg(root,k,gog?L"gameName":L"DisplayName");if(name.empty())continue;
            if(!gog)out[L"steam-"+id]={name,L"Steam",L"steam://rungameid/"+id,steam.count(id)?steam.at(id):L""};
            else {
                W file=runner::Reg(root,k,L"exe");
                if(!Local(file))file=runner::In(runner::Reg(root,k,L"path"),file.c_str());
                if(Local(file))out[L"gog-"+id]={name,L"GOG",file,L""};
            }
        }
        RegCloseKey(h);
    }
    W minecraft=runner::Installed(L"Minecraft Launcher",L"MinecraftLauncher.exe");
    if(!Local(minecraft))minecraft=runner::In(L"C:\\Program Files (x86)\\Minecraft Launcher",L"MinecraftLauncher.exe");
    if(Local(minecraft))out[L"mc"]={L"Minecraft Launcher",L"Xbox",minecraft,L"minecraft"};
    else if(!runner::Linked(L"minecraft").empty())out[L"mc"]={L"Minecraft",L"Xbox",L"minecraft://",L"minecraft"};
    // Epic's installed manifests. Only a simple AppName may enter the launcher URI.
    wchar_t common[MAX_PATH]={};if(FAILED(SHGetFolderPathW(nullptr,CSIDL_COMMON_APPDATA,nullptr,0,common)))return;
    W dir=W(common)+L"\\Epic\\EpicGamesLauncher\\Data\\Manifests\\";
    WIN32_FIND_DATAW data{};HANDLE search=FindFirstFileW((dir+L"*.item").c_str(),&data);if(search==INVALID_HANDLE_VALUE)return;
    do{
        if(data.nFileSizeHigh||!data.nFileSizeLow||data.nFileSizeLow>2097152)continue;
        HANDLE file=CreateFileW((dir+data.cFileName).c_str(),GENERIC_READ,FILE_SHARE_READ,nullptr,OPEN_EXISTING,0,nullptr);
        if(file==INVALID_HANDLE_VALUE)continue;
        std::string buf(data.nFileSizeLow,0);DWORD n=0;BOOL ok=ReadFile(file,&buf[0],data.nFileSizeLow,&n,nullptr);CloseHandle(file);
        if(!ok||n!=buf.size())continue;
        auto field=[&](std::string key)->W{
            auto i=buf.find("\""+key+"\"");if(i==buf.npos)return {};
            i=buf.find(':',i+key.size()+2);if(i==buf.npos)return {};
            i=buf.find_first_not_of(" \t\r\n",i+1);if(i==buf.npos||buf[i]!='"')return {};
            auto j=buf.find('"',++i);if(j==buf.npos||j-i>250||i==j)return {};
            W v(j-i,0);v.resize(MultiByteToWideChar(CP_UTF8,0,buf.data()+i,int(j-i),&v[0],int(j-i)));return v;
        };
        W id=field("AppName"),name=field("DisplayName");
        if(name.empty()||id.empty()||field("LaunchExecutable").empty()||id.find_first_not_of(L"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_-.")!=W::npos)continue;
        out[L"epic-"+id]={name,L"Epic Games",L"com.epicgames.launcher://apps/"+id+L"?action=launch&silent=true",L""};
    }while(FindNextFileW(search,&data));FindClose(search);
}
static DWORD WINAPI Worker(void*){
    Games* result=new Games;Collect(*result);if(!PostMessageW(gWnd,Ready,0,(LPARAM)result))delete result;return 0;
}
static void Scan(){
    if(busy)return;HANDLE h=CreateThread(nullptr,0,Worker,nullptr,0,nullptr);if(h){busy=true;CloseHandle(h);}
}
static W Accept(Games* found){
    busy=false;entries.swap(*found);delete found;W msg=L"LIBRARY";
    for(auto& pair:entries){
        auto& g=pair.second;for(auto& c:g.name)if(c<32||c=='|')c=' ';
        msg+=L"\t"+pair.first+L"|"+g.store+L"|"+g.name+L"|"+g.tag;
    }
    return msg;
}
// Only serve portrait art from the Steam library cache for a detected game.
static std::vector<BYTE> Cover(const W& id){
    if(id.empty()||id.size()>12||id.find_first_not_of(L"0123456789")!=W::npos||!entries.count(L"steam-"+id))return {};
    W root=runner::Reg(HKEY_CURRENT_USER,L"Software\\Valve\\Steam",L"SteamPath");
    if(root.size()<3||root[1]!=L':')return {};
    root+=L"\\appcache\\librarycache\\";
    W dir=root+id+L"\\";
    std::vector<W> paths={root+id+L"_library_600x900.jpg",dir+L"library_600x900.jpg"};
    WIN32_FIND_DATAW f{};HANDLE search=FindFirstFileW((dir+L"*.jpg").c_str(),&f);
    if(search!=INVALID_HANDLE_VALUE){
        do{if(!(f.dwFileAttributes&(FILE_ATTRIBUTE_REPARSE_POINT|FILE_ATTRIBUTE_DIRECTORY)))paths.push_back(dir+f.cFileName);}
        while(paths.size()<35&&FindNextFileW(search,&f));FindClose(search);
    }
    static ULONG_PTR token=0;if(!token){Gdiplus::GdiplusStartupInput input;Gdiplus::GdiplusStartup(&token,&input,nullptr);}
    for(const auto& path:paths){
        if(!runner::File(path))continue;
        Gdiplus::Image img(path.c_str());auto w=img.GetWidth(),h=img.GetHeight();
        if(w<160||h*2!=w*3)continue;
        HANDLE file=CreateFileW(path.c_str(),GENERIC_READ,FILE_SHARE_READ,nullptr,OPEN_EXISTING,0,nullptr);
        if(file==INVALID_HANDLE_VALUE)continue;
        DWORD n=GetFileSize(file,nullptr),got=0;std::vector<BYTE> bytes(n<=4194304?n:0);
        bool ok=bytes.size()>2&&ReadFile(file,bytes.data(),n,&got,nullptr)&&got==n&&bytes[0]==255&&bytes[1]==216;
        CloseHandle(file);if(ok)return bytes;
    }
    return {};
}
static bool Play(const W& id){
    auto it=entries.find(id);if(it==entries.end())return false;
    const W& p=it->second.target;W dir;
    if(p.find(L"://")==W::npos){if(!Local(p))return false;dir=p.substr(0,p.rfind(L'\\'));}
    return (INT_PTR)ShellExecuteW(gWnd,L"open",p.c_str(),nullptr,dir.empty()?nullptr:dir.c_str(),SW_SHOWNORMAL)>32;
}
}
