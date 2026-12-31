// The mods of another program than VI-Engine (30/12/2026, the user). The player gives its mods folder once. VIceLink keeps its own copy of
// each mod beside its other files (src/common/mods.inc, the same checks) and puts the files of those that are on straight into that folder,
// where the other programs look for them. A file that was already there is never replaced, and only VIceLink's own files are taken away.
namespace ports{
static std::wstring Library(){return Home()+L"\\PortMods";}
static std::wstring Folder(){const auto p=runner::Reg(HKEY_CURRENT_USER,kSaved,L"ModsFolder");const DWORD a=p.empty()?INVALID_FILE_ATTRIBUTES:GetFileAttributesW(p.c_str());return a!=INVALID_FILE_ATTRIBUTES&&(a&FILE_ATTRIBUTE_DIRECTORY)?p:L"";}
static long long Size(const std::wstring& p){WIN32_FILE_ATTRIBUTE_DATA a{};return GetFileAttributesExW(p.c_str(),GetFileExInfoStandard,&a)&&!(a.dwFileAttributes&FILE_ATTRIBUTE_DIRECTORY)?((long long)a.nFileSizeHigh<<32|a.nFileSizeLow):-1;}
static void Walk(const std::wstring& dir,const std::wstring& at,std::map<std::wstring,std::wstring>& out,int deep=0){
    WIN32_FIND_DATAW d;HANDLE h=FindFirstFileW((dir+L"\\*").c_str(),&d);if(h==INVALID_HANDLE_VALUE)return;
    do{
        const std::wstring n=d.cFileName;if(n==L"."||n==L".."||(d.dwFileAttributes&FILE_ATTRIBUTE_REPARSE_POINT))continue;
        if(d.dwFileAttributes&FILE_ATTRIBUTE_DIRECTORY){if(deep<6)Walk(dir+L"\\"+n,at+n+L"\\",out,deep+1);}
        else if(at.empty()&&(n==vi_mods::kNote||n==vi_mods::kOff))continue;
        else if(out.size()<4000)out.emplace(at+n,dir+L"\\"+n);
    }while(FindNextFileW(h,&d));
    FindClose(h);
}
// The folder of the other program follows VIceLink's copy. all=false: everything of ours leaves it.
static void Follow(const std::wstring& folder,bool all=true){
    if(folder.empty())return;
    const std::wstring list=Library()+L"\\.placed";std::string text;vi_mods::Read(list,text,1<<20);
    std::map<std::wstring,long long> placed;const std::wstring w=vi_mods::Wide(text);
    for(size_t a=0;a<w.size();){size_t b=w.find(L'\n',a);if(b==std::wstring::npos)b=w.size();const std::wstring line=w.substr(a,b-a);const size_t t=line.find(L'\t');if(t!=std::wstring::npos&&line.find(L"..")==std::wstring::npos)placed[line.substr(t+1)]=wcstoll(line.c_str(),nullptr,10);a=b+1;}
    std::map<std::wstring,std::wstring> want;
    if(all)for(const auto& m:vi_mods::All(Library()))if(m.on&&!m.id.empty())Walk(Library()+L"\\"+m.folder,L"",want);
    for(auto i=placed.begin();i!=placed.end();){
        if(want.count(i->first)){++i;continue;}
        const std::wstring p=folder+L"\\"+i->first;const long long size=Size(p);
        if(size==i->second&&!DeleteFileW(p.c_str())){++i;continue;}   // the game has it open: the next time
        for(size_t s=i->first.rfind(L'\\');s!=std::wstring::npos&&s;s=i->first.rfind(L'\\',s-1))if(!RemoveDirectoryW((folder+L"\\"+i->first.substr(0,s)).c_str()))break;
        i=placed.erase(i);
    }
    for(const auto& [rel,from]:want){
        const std::wstring to=folder+L"\\"+rel;const long long there=Size(to),size=Size(from);const bool ours=placed.count(rel)>0;
        if(there>=0&&!ours)continue;
        if(there>=0&&vi_mods::Ext(rel)==L"ini")continue;   // the player's settings
        for(size_t s=rel.find(L'\\');s!=std::wstring::npos;s=rel.find(L'\\',s+1))CreateDirectoryW((folder+L"\\"+rel.substr(0,s)).c_str(),nullptr);
        if(CopyFileW(from.c_str(),to.c_str(),FALSE))placed[rel]=size;
    }
    std::wstring s;for(const auto& [rel,size]:placed)s+=std::to_wstring(size)+L"\t"+rel+L"\n";
    CreateDirectoryW(Library().c_str(),nullptr);vi_mods::Write(list,vi_mods::Bytes(s));
}
static bool Pick(HWND owner){
    IFileOpenDialog* d=nullptr;if(FAILED(CoCreateInstance(CLSID_FileOpenDialog,nullptr,CLSCTX_INPROC_SERVER,IID_IFileOpenDialog,(void**)&d)))return false;
    DWORD o=0;d->GetOptions(&o);d->SetOptions(o|FOS_PICKFOLDERS|FOS_FORCEFILESYSTEM|FOS_PATHMUSTEXIST);
    d->SetTitle(T(L"The mods folder of the program that runs your game",L"Le dossier mods du logiciel qui lance ton jeu"));
    IShellItem* i=nullptr;PWSTR p=nullptr;std::wstring dir;
    if(SUCCEEDED(d->Show(owner))&&SUCCEEDED(d->GetResult(&i))&&SUCCEEDED(i->GetDisplayName(SIGDN_FILESYSPATH,&p))){dir=p;CoTaskMemFree(p);}
    if(i)i->Release();
    d->Release();
    while(!dir.empty()&&dir.back()==L'\\')dir.pop_back();
    if(dir.size()<4)return false;   // a whole drive
    // The program's own folder was chosen: its "mods" folder, made when it is missing.
    const std::wstring last=vi_mods::Lower(dir.substr(dir.rfind(L'\\')+1));
    if(last!=L"mods"){WIN32_FIND_DATAW f;HANDLE h=FindFirstFileW((dir+L"\\*.exe").c_str(),&f);if(h!=INVALID_HANDLE_VALUE){FindClose(h);dir+=L"\\mods";CreateDirectoryW(dir.c_str(),nullptr);}}
    const auto before=Folder();if(!before.empty()&&before!=dir)Follow(before,false);
    runner::Keep(L"ModsFolder",dir);Follow(dir);return true;
}
}
