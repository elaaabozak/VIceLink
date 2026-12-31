// The program that runs the game on this PC ("Mon portage" in the options, 29/12/2026): the ones Windows knows, or any .exe chosen in Windows'
// own window. The page only names one of them by its word: it never gives a path, and never sees one but the file's name.
namespace runner{
static std::wstring Reg(HKEY root,const std::wstring& key,const wchar_t* name){
    wchar_t v[1024]{};DWORD n=sizeof v-sizeof(wchar_t);
    return RegGetValueW(root,key.c_str(),name,RRF_RT_REG_SZ,nullptr,v,&n)==ERROR_SUCCESS?v:L"";
}
static bool File(const std::wstring& p){DWORD a=GetFileAttributesW(p.c_str());return a!=INVALID_FILE_ATTRIBUTES&&!(a&FILE_ATTRIBUTE_DIRECTORY);}
static std::wstring In(std::wstring folder,const wchar_t* exe){
    if(!folder.empty()&&folder.front()==L'"')folder=folder.substr(1,folder.find(L'"',1)-1);
    while(!folder.empty()&&(folder.back()==L'\\'||folder.back()==L'/'))folder.pop_back();
    if(folder.empty())return L"";folder+=L"\\";folder+=exe;return File(folder)?folder:L"";
}
// Where a program put itself: under its uninstall entry, for this person or for everybody.
static std::wstring Installed(const wchar_t* entry,const wchar_t* exe){
    const std::wstring key=std::wstring(L"Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\")+entry;
    for(HKEY root:{HKEY_CURRENT_USER,HKEY_LOCAL_MACHINE}){auto p=In(Reg(root,key,L"InstallLocation"),exe);if(!p.empty())return p;}
    return L"";
}
// The program behind a kind of link ("sixmp://").
static std::wstring Linked(const wchar_t* scheme){
    const std::wstring key=std::wstring(L"Software\\Classes\\")+scheme+L"\\shell\\open\\command";
    for(HKEY root:{HKEY_CURRENT_USER,HKEY_LOCAL_MACHINE}){
        auto c=Reg(root,key,nullptr);if(c.empty())continue;
        std::wstring p=c.front()==L'"'?c.substr(1,c.find(L'"',1)-1):c.substr(0,c.find(L' '));if(File(p))return p;
    }
    return L"";
}
// The other programs that run the game, by the name of their file: found once on the disks (Find), then remembered.
struct Known{const wchar_t *id,*exe;};
static const Known kKnown[]={{L"darner",L"darner.exe"},{L"larp",L"larp.exe"},{L"vodka",L"vodka.exe"},{L"clancy",L"clancy.exe"},{L"tequila",L"tequila.exe"},{L"leila",L"leila.exe"},{L"oceandrive",L"OceanDrive.exe"},{L"nerr",L"nerr.exe"},{L"vesper",L"vesper.exe"}};
static std::wstring Path(const std::wstring& id){
    for(const auto& k:kKnown)if(id==k.id){auto p=Reg(HKEY_CURRENT_USER,kSaved,(L"Runner-"+id).c_str());return File(p)?p:L"";}
    if(id==L"viengine")return Installed(L"VILauncher",L"VI Launcher.exe");
    if(id==L"vimp"){auto p=Installed(L"{0767E210-0E9A-4B74-94F6-4F7BA823E0AA}_is1",L"vimp.exe");if(!p.empty())return p;p=Linked(L"vimp");return p.size()>9&&!lstrcmpiW(p.c_str()+p.size()-9,L"\\vimp.exe")?p:L"";}
    if(id==L"sixmp")return Linked(L"sixmp");
    if(id==L"sixm")return Linked(L"sixm");
    if(id==L"own"){auto p=Reg(HKEY_CURRENT_USER,kSaved,L"RunnerFile");return File(p)?p:L"";}
    return L"";
}
static const wchar_t* const kIds[]={L"viengine",L"darner",L"larp",L"vodka",L"clancy",L"tequila",L"leila",L"oceandrive",L"nerr",L"vesper",L"vimp",L"sixmp",L"sixm",L"own"};
static std::wstring Chosen(){
    auto id=Reg(HKEY_CURRENT_USER,kSaved,L"Runner");if(!id.empty()&&!Path(id).empty())return id;
    for(auto k:kIds)if(!Path(k).empty())return k;
    return L"";
}
static void Keep(const wchar_t* name,const std::wstring& v){RegSetKeyValueW(HKEY_CURRENT_USER,kSaved,name,REG_SZ,v.c_str(),DWORD((v.size()+1)*sizeof(wchar_t)));}
// RUNNERS, the chosen one, then "id|file" for each one found.
static std::wstring List(){
    std::wstring s=L"RUNNERS\t"+Chosen();
    for(auto k:kIds){auto p=Path(k);if(p.empty())continue;auto n=p.substr(p.rfind(L'\\')+1);for(auto& c:n)if(c==L'|'||c<32)c=L' ';s+=L"\t"+std::wstring(k)+L"|"+n;}
    return s;
}
static void Pick(HWND owner,const std::wstring& game=L""){
    IFileOpenDialog* d=nullptr;if(FAILED(CoCreateInstance(CLSID_FileOpenDialog,nullptr,CLSCTX_INPROC_SERVER,IID_IFileOpenDialog,(void**)&d)))return;
    COMDLG_FILTERSPEC f{L"Programme (*.exe)",L"*.exe"};d->SetFileTypes(1,&f);DWORD o=0;d->GetOptions(&o);d->SetOptions(o|FOS_FILEMUSTEXIST|FOS_FORCEFILESYSTEM);
    IShellItem* i=nullptr;PWSTR p=nullptr;
    if(SUCCEEDED(d->Show(owner))&&SUCCEEDED(d->GetResult(&i))&&SUCCEEDED(i->GetDisplayName(SIGDN_FILESYSPATH,&p))){
        const std::wstring s=p;if(s.size()>4&&!lstrcmpiW(s.c_str()+s.size()-4,L".exe")){if(game.empty()){Keep(L"RunnerFile",s);Keep(L"Runner",L"own");}else Keep((L"Library-"+game).c_str(),s);}
        CoTaskMemFree(p);
    }
    if(i)i->Release();d->Release();
}
// Looks for them where people put them: downloads, desktop, documents, programs, and the first folders of each disk. Three seconds at most,
// on a thread of its own. The newest file of a name wins.
static void Look(const std::wstring& dir,int deep,ULONGLONG end,std::map<std::wstring,std::pair<ULONGLONG,std::wstring>>& found){
    if(GetTickCount64()>end)return;
    WIN32_FIND_DATAW d;HANDLE h=FindFirstFileExW((dir+L"\\*").c_str(),FindExInfoBasic,&d,FindExSearchNameMatch,nullptr,FIND_FIRST_EX_LARGE_FETCH);if(h==INVALID_HANDLE_VALUE)return;
    std::vector<std::wstring> next;
    do{
        const std::wstring n=d.cFileName;if(n[0]==L'.'||n[0]==L'$'||(d.dwFileAttributes&FILE_ATTRIBUTE_REPARSE_POINT))continue;
        if(d.dwFileAttributes&FILE_ATTRIBUTE_DIRECTORY){if(deep>0&&lstrcmpiW(n.c_str(),L"Windows")&&lstrcmpiW(n.c_str(),L"node_modules")&&lstrcmpiW(n.c_str(),L"steamapps"))next.push_back(dir+L"\\"+n);continue;}
        for(const auto& k:kKnown)if(!lstrcmpiW(n.c_str(),k.exe)){const ULONGLONG t=ULONGLONG(d.ftLastWriteTime.dwHighDateTime)<<32|d.ftLastWriteTime.dwLowDateTime;auto& f=found[k.id];if(t>f.first)f={t,dir+L"\\"+n};}
    }while(FindNextFileW(h,&d));
    FindClose(h);for(const auto& n:next)Look(n,deep-1,end,found);
}
static DWORD WINAPI Find(void* window){
    std::map<std::wstring,std::pair<ULONGLONG,std::wstring>> found;const ULONGLONG end=GetTickCount64()+6000;
    for(const auto& [id,deep]:{std::pair<KNOWNFOLDERID,int>{FOLDERID_Downloads,4},{FOLDERID_Desktop,4},{FOLDERID_UserProgramFiles,3},{FOLDERID_Documents,3},{FOLDERID_ProgramFiles,3}}){PWSTR p=nullptr;if(SUCCEEDED(SHGetKnownFolderPath(id,0,nullptr,&p)))Look(p,deep,end,found);CoTaskMemFree(p);}
    const DWORD disks=GetLogicalDrives();
    for(int i=0;i<26;i++)if(disks>>i&1){const std::wstring root={wchar_t(L'A'+i),L':'};if(GetDriveTypeW((root+L"\\").c_str())==DRIVE_FIXED)Look(root,3,end,found);}
    for(const auto& [id,f]:found)Keep((L"Runner-"+id).c_str(),f.second);
    PostMessageW((HWND)window,WM_APP+8,1,0);return 0;
}
static bool Play(){
    const auto p=Path(Chosen());if(p.empty())return false;
    return (INT_PTR)ShellExecuteW(nullptr,L"open",p.c_str(),nullptr,p.substr(0,p.rfind(L'\\')).c_str(),SW_SHOWNORMAL)>32;
}
}
