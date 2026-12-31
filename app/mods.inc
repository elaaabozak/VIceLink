// The mods of VIceLink, put in the game: <install>\Content\mods\<name of the mod>\. Used by VIceLink-App (vicelink.cpp) and by
// the launcher (vimp_vicelink.inc), which both show the page. The page only gives the number, the name and the SHA-256 of a
// mod the team has accepted; the file comes from the site, without the account: the site then only gives published ones.
//
// Checked before anything is written: the SHA-256, the ZIP, every path in it, and that each .asi and .dll is a 64-bit
// library. Programs and scripts (.exe, .bat...) are left out. It is unpacked beside, then takes its place in one step.
//
// On and off: a folder "_Name" is off (the engine skips it). While the game has the mod open its folder may refuse the new
// name: the file "vicelink-off" in it says the same, and ScriptHookVI looks at both while the game runs.
#include <windows.h>
#include <winhttp.h>
#include <tlhelp32.h>
#include <shobjidl.h>
#include <bcrypt.h>
#include <algorithm>
#include <cstdint>
#include <cwchar>
#include <string>
#include <vector>
namespace vi_mods
{
    static const wchar_t kNote[] = L"vicelink.txt", kOff[] = L"vicelink-off";
    static const size_t kMost = 250u << 20;             // a ZIP, as on the site
    static const uint64_t kUnpacked = 1024ull << 20;    // and what comes out of it

    struct Job { HWND window; UINT message; std::wstring mods, id, sum, version, name; bool server = false; };   // server: `mods` is the server's folder

    static bool There(const std::wstring& p) { return GetFileAttributesW(p.c_str()) != INVALID_FILE_ATTRIBUTES; }
    static bool Folder(const std::wstring& p) { const DWORD a = GetFileAttributesW(p.c_str()); return a != INVALID_FILE_ATTRIBUTES && (a & FILE_ATTRIBUTE_DIRECTORY) && !(a & FILE_ATTRIBUTE_REPARSE_POINT); }
    static std::wstring Wide(const std::string& s)
    {
        if (s.empty()) return {};
        const int n = MultiByteToWideChar(CP_UTF8, 0, s.data(), int(s.size()), nullptr, 0);
        std::wstring w(size_t(n), 0);
        MultiByteToWideChar(CP_UTF8, 0, s.data(), int(s.size()), &w[0], n);
        return w;
    }
    static std::string Bytes(const std::wstring& w)
    {
        if (w.empty()) return {};
        const int n = WideCharToMultiByte(CP_UTF8, 0, w.data(), int(w.size()), nullptr, 0, nullptr, nullptr);
        std::string s(size_t(n), 0);
        WideCharToMultiByte(CP_UTF8, 0, w.data(), int(w.size()), &s[0], n, nullptr, nullptr);
        return s;
    }
    static bool Read(const std::wstring& path, std::string& out, DWORD most)
    {
        out.clear();
        const HANDLE f = CreateFileW(path.c_str(), GENERIC_READ, FILE_SHARE_READ | FILE_SHARE_WRITE | FILE_SHARE_DELETE, nullptr, OPEN_EXISTING, 0, nullptr);
        if (f == INVALID_HANDLE_VALUE) return false;
        const DWORD size = GetFileSize(f, nullptr);
        DWORD got = 0;
        bool ok = size <= most;
        if (ok && size) { out.resize(size); ok = ReadFile(f, &out[0], size, &got, nullptr) && got == size; }
        CloseHandle(f);
        return ok;
    }
    static bool Write(const std::wstring& path, const std::string& b)
    {
        const HANDLE f = CreateFileW(path.c_str(), GENERIC_WRITE, 0, nullptr, CREATE_ALWAYS, FILE_ATTRIBUTE_NORMAL, nullptr);
        if (f == INVALID_HANDLE_VALUE) return false;
        DWORD done = 0;
        const bool ok = b.empty() || (WriteFile(f, b.data(), DWORD(b.size()), &done, nullptr) && done == b.size());
        CloseHandle(f);
        return ok;
    }
    // Deletes a folder of ours. A link in it is taken away, never followed.
    static bool Remove(const std::wstring& dir)
    {
        WIN32_FIND_DATAW d;
        const HANDLE h = FindFirstFileW((dir + L"\\*").c_str(), &d);
        if (h != INVALID_HANDLE_VALUE)
        {
            do
            {
                const std::wstring n = d.cFileName, p = dir + L"\\" + n;
                if (n == L"." || n == L"..") continue;
                if (!(d.dwFileAttributes & FILE_ATTRIBUTE_DIRECTORY)) { SetFileAttributesW(p.c_str(), FILE_ATTRIBUTE_NORMAL); DeleteFileW(p.c_str()); }
                else if (d.dwFileAttributes & FILE_ATTRIBUTE_REPARSE_POINT) RemoveDirectoryW(p.c_str());
                else Remove(p);
            } while (FindNextFileW(h, &d));
            FindClose(h);
        }
        return RemoveDirectoryW(dir.c_str()) || !There(dir);
    }

    // ---- Names
    static std::wstring Lower(std::wstring s) { if (!s.empty()) CharLowerBuffW(&s[0], DWORD(s.size())); return s; }
    static bool Reserved(const std::wstring& part)
    {
        const std::wstring s = Lower(part.substr(0, part.find(L'.')));
        if (s == L"con" || s == L"prn" || s == L"aux" || s == L"nul") return true;
        return s.size() == 4 && (s.compare(0, 3, L"com") == 0 || s.compare(0, 3, L"lpt") == 0) && s[3] >= L'0' && s[3] <= L'9';
    }
    // One part of a path, exactly as Windows keeps it.
    static bool PartOk(const std::wstring& p)
    {
        if (p.empty() || p.size() > 120 || p == L"." || p == L".." || p.back() == L'.' || p.back() == L' ' || Reserved(p)) return false;
        for (const wchar_t c : p) if (c < 32 || wcschr(L"<>:\"/\\|?*", c)) return false;
        return true;
    }
    static std::wstring FolderName(const std::wstring& name)
    {
        std::wstring s;
        for (const wchar_t c : name.substr(0, 60)) s += c < 32 || wcschr(L"<>:\"/\\|?*", c) ? L' ' : c;
        s.erase(std::unique(s.begin(), s.end(), [](wchar_t x, wchar_t y) { return x == L' ' && y == L' '; }), s.end());
        size_t a = s.find_first_not_of(L" ._");
        s = a == std::wstring::npos ? L"" : s.substr(a);
        while (!s.empty() && (s.back() == L' ' || s.back() == L'.')) s.pop_back();
        if (!PartOk(s) || Lower(s) == L"scripthookvi") s = L"Mod";
        return s;
    }
    static std::wstring Ext(const std::wstring& path)
    {
        const size_t dot = path.rfind(L'.'), bar = path.find_last_of(L"\\/");
        return dot == std::wstring::npos || (bar != std::wstring::npos && dot < bar) ? L"" : Lower(path.substr(dot + 1));
    }
    static bool Refused(const std::wstring& path)
    {
        static const wchar_t* const no[] = { L"exe", L"bat", L"cmd", L"ps1", L"psm1", L"vbs", L"vbe", L"js", L"jse", L"wsf", L"wsh", L"scr", L"com", L"msi", L"msix", L"jar",
                                             L"lnk", L"url", L"reg", L"hta", L"cpl", L"sys", L"pif", L"sh", L"scf", L"appref-ms" };
        const std::wstring e = Ext(path), n = Lower(path.substr(path.find_last_of(L'\\') + 1));
        for (const wchar_t* x : no) if (e == x) return true;
        return n == L"desktop.ini" || n == L"scripthookvi.dll" || n == kNote || n == kOff;   // the game has its own ScriptHookVI
    }
    // A 64-bit library, as the game needs: "MZ", "PE", x64, and the mark of a DLL.
    static bool Library(const std::string& b)
    {
        const auto u16 = [&](size_t i) { return unsigned(uint8_t(b[i])) | unsigned(uint8_t(b[i + 1])) << 8; };
        if (b.size() < 512 || b[0] != 'M' || b[1] != 'Z') return false;
        const size_t at = u16(0x3c) | size_t(u16(0x3e)) << 16;
        return at < b.size() - 64 && !b.compare(at, 4, std::string("PE\0\0", 4)) && u16(at + 4) == 0x8664 && (u16(at + 22) & 0x2000);
    }

    // ---- ZIP
    static uint32_t Crc(const std::string& b)
    {
        static uint32_t t[256];
        if (!t[1]) for (uint32_t i = 256; i-- > 0;) { uint32_t c = i; for (int k = 0; k < 8; ++k) c = c & 1 ? 0xedb88320u ^ (c >> 1) : c >> 1; t[i] = c; }
        uint32_t c = ~0u;
        for (const char x : b) c = t[(c ^ uint8_t(x)) & 255] ^ (c >> 8);
        return ~c;
    }
    // Deflate (RFC 1951). Never writes more than `size`, the size the ZIP announced.
    struct Inflate
    {
        const uint8_t* in; size_t n, at = 0; uint32_t hold = 0; int bits = 0; bool bad = false;
        std::string out; size_t size;
        struct Codes { uint16_t count[16], symbol[288]; };
        Inflate(const char* p, size_t len, size_t most) : in(reinterpret_cast<const uint8_t*>(p)), n(len), size(most) { out.reserve(most); }
        uint32_t Take(int k)
        {
            while (bits < k) { if (at >= n) { bad = true; return 0; } hold |= uint32_t(in[at++]) << bits; bits += 8; }
            const uint32_t v = hold & ((1u << k) - 1);
            hold >>= k; bits -= k;
            return v;
        }
        static bool Build(Codes& c, const uint8_t* len, int m)
        {
            std::fill(c.count, c.count + 16, uint16_t(0));
            for (int i = 0; i < m; ++i) ++c.count[len[i]];
            int left = 1;
            for (int l = 1; l < 16; ++l) { left = left * 2 - c.count[l]; if (left < 0) return false; }
            uint16_t from[16]{};
            for (int l = 1; l < 15; ++l) from[l + 1] = uint16_t(from[l] + c.count[l]);
            for (int i = 0; i < m; ++i) if (len[i]) c.symbol[from[len[i]]++] = uint16_t(i);
            return true;
        }
        int Symbol(const Codes& c)
        {
            int code = 0, first = 0, index = 0;
            for (int l = 1; l < 16; ++l)
            {
                code |= int(Take(1));
                if (bad) return -1;
                if (code - c.count[l] < first) return c.symbol[index + code - first];
                index += c.count[l]; first = (first + c.count[l]) << 1; code <<= 1;
            }
            return -1;
        }
        bool Body(const Codes& lit, const Codes& dist)
        {
            static const uint16_t lb[] = { 3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258 }, le[] = { 0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0 },
                db[] = { 1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577 }, de[] = { 0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13 };
            for (;;)
            {
                int s = Symbol(lit);
                if (s < 0) return false;
                if (s == 256) return true;
                if (s < 256) { if (out.size() >= size) return false; out += char(s); continue; }
                if ((s -= 257) > 28) return false;
                const size_t len = lb[s] + Take(le[s]);
                const int d = Symbol(dist);
                if (d < 0 || d > 29) return false;
                const size_t back = db[d] + Take(de[d]);
                if (bad || back > out.size() || out.size() + len > size) return false;
                for (size_t i = 0; i < len; ++i) out += out[out.size() - back];
            }
        }
        bool Run()
        {
            for (bool last = false; !last;)
            {
                last = Take(1) != 0;
                const uint32_t type = Take(2);
                if (bad || type == 3) return false;
                if (!type)
                {
                    hold = 0; bits = 0;
                    if (n - at < 4) return false;
                    const size_t len = in[at] | size_t(in[at + 1]) << 8, not_ = in[at + 2] | size_t(in[at + 3]) << 8;
                    at += 4;
                    if ((len ^ not_) != 0xffff || n - at < len || out.size() + len > size) return false;
                    out.append(reinterpret_cast<const char*>(in + at), len); at += len;
                    continue;
                }
                uint8_t len[320]{};
                Codes lit, dist;
                if (type == 1)
                {
                    for (int i = 0; i < 288; ++i) len[i] = i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8;
                    Build(lit, len, 288);
                    std::fill(len, len + 30, uint8_t(5));
                    Build(dist, len, 30);
                }
                else
                {
                    static const uint8_t order[] = { 16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15 };
                    const int nl = int(Take(5)) + 257, nd = int(Take(5)) + 1, nc = int(Take(4)) + 4;
                    if (bad || nl > 286 || nd > 30) return false;
                    for (int i = 0; i < nc; ++i) len[order[i]] = uint8_t(Take(3));
                    if (!Build(lit, len, 19)) return false;
                    uint8_t all[320]{};
                    for (int i = 0; i < nl + nd;)
                    {
                        const int s = Symbol(lit);
                        if (s < 0) return false;
                        if (s < 16) { all[i++] = uint8_t(s); continue; }
                        if (s == 16 && !i) return false;
                        const uint8_t v = s == 16 ? all[i - 1] : 0;
                        int times = s == 16 ? 3 + int(Take(2)) : s == 17 ? 3 + int(Take(3)) : 11 + int(Take(7));
                        if (bad || i + times > nl + nd) return false;
                        while (times--) all[i++] = v;
                    }
                    if (!all[256] || !Build(lit, all, nl) || !Build(dist, all + nl, nd)) return false;
                }
                if (!Body(lit, dist)) return false;
            }
            return !bad && out.size() == size;
        }
    };
    struct Entry { std::wstring path; uint32_t crc, packed, size, local; uint16_t how; };
    static bool List(const std::string& z, std::vector<Entry>& out)
    {
        const auto u16 = [&](size_t i) { return uint32_t(uint8_t(z[i])) | uint32_t(uint8_t(z[i + 1])) << 8; };
        const auto u32 = [&](size_t i) { return u16(i) | u16(i + 2) << 16; };
        const size_t end = z.size() < 22 ? std::string::npos : z.rfind(std::string("PK\5\6", 4), z.size() - 22);
        if (end == std::string::npos || z.size() - end > 65557) return false;
        const uint32_t count = u16(end + 10);
        const size_t length = u32(end + 12), from = u32(end + 16);
        if (count > 5000 || from > end || length > end - from) return false;
        uint64_t all = 0;
        size_t p = from;
        std::vector<std::wstring> seen;
        for (uint32_t i = 0; i < count; ++i)
        {
            if (p + 46 > end || z.compare(p, 4, "PK\1\2", 4)) return false;
            const size_t n = u16(p + 28), more = u16(p + 30) + size_t(u16(p + 32));
            if (p + 46 + n + more > end || (u16(p + 8) & 1)) return false;   // bit 0: locked by a password
            Entry e{ Wide(z.substr(p + 46, n)), u32(p + 16), u32(p + 20), u32(p + 24), u32(p + 42), uint16_t(u16(p + 10)) };
            p += 46 + n + more;
            std::replace(e.path.begin(), e.path.end(), L'/', L'\\');
            const bool dir = !e.path.empty() && e.path.back() == L'\\';
            if (dir) e.path.pop_back();
            if (e.path.size() > 180) return false;
            for (size_t a = 0; a <= e.path.size();)
            {
                size_t b = e.path.find(L'\\', a);
                if (b == std::wstring::npos) b = e.path.size();
                if (!PartOk(e.path.substr(a, b - a))) return false;
                a = b + 1;
            }
            if (dir) continue;
            if ((e.how != 0 && e.how != 8) || (all += e.size) > kUnpacked) return false;
            seen.push_back(Lower(e.path));
            out.push_back(std::move(e));
        }
        std::sort(seen.begin(), seen.end());
        return !out.empty() && std::adjacent_find(seen.begin(), seen.end()) == seen.end();
    }
    static bool Unpack(const std::string& z, const Entry& e, std::string& out)
    {
        const size_t p = e.local;
        if (p + 30 > z.size() || z.compare(p, 4, "PK\3\4", 4)) return false;
        const auto u16 = [&](size_t i) { return size_t(uint8_t(z[i])) | size_t(uint8_t(z[i + 1])) << 8; };
        const size_t at = p + 30 + u16(p + 26) + u16(p + 28);
        if (at > z.size() || e.packed > z.size() - at) return false;
        if (!e.how) { if (e.packed != e.size) return false; out = z.substr(at, e.size); }
        else { Inflate x(z.data() + at, e.packed, e.size); if (!x.Run()) return false; out = std::move(x.out); }
        return Crc(out) == e.crc;
    }
    static std::wstring Dir(const std::wstring& p) { const size_t i = p.rfind(L'\\'); return i == std::wstring::npos ? L"" : p.substr(0, i); }

    // ScriptHookVI of 1.4.6 looks at the folder while the game runs, and the engine loads the .dll in a mod's folder.
    static bool Live(const std::wstring& mods)
    {
        static std::wstring last; static FILETIME when{}; static bool live = false;
        const std::wstring dll = mods + L"\\ScriptHookVI.dll";
        WIN32_FILE_ATTRIBUTE_DATA a{};
        if (!GetFileAttributesExW(dll.c_str(), GetFileExInfoStandard, &a)) return false;
        if (last == dll && !CompareFileTime(&when, &a.ftLastWriteTime)) return live;
        std::string b;
        if (!Read(dll, b, 16u << 20)) return false;
        last = dll; when = a.ftLastWriteTime;
        live = b.find(std::string(reinterpret_cast<const char*>(kOff), sizeof kOff)) != std::string::npos;
        return live;
    }

    // ---- A save shared by a member (28/12/2026, the owner). The game keeps the story in <Content>\\data\\7952987A\\saves, a folder for
    // each container, with the same names on every PC. The player's own is moved to "my-story" beside it, never deleted, and comes back
    // with one click. While "my-story" is there the launcher does not send the story's achievements: they are not the player's.
    static const wchar_t kSaveRow[] = L"@save", kUser[] = L"0009000000000001", kService[] = L"00000000-0000-0000-0000-00007952987a", kSettings[] = L"SettingsProfileSettings~0b4e25fca06268d0";
    static const wchar_t* const kBeside[] = { L"achievements.txt", L"achievements-told.txt", L"last-save.png" };
    static std::wstring Story(const std::wstring& mods) { return mods.substr(0, mods.find_last_of(L'\\')) + L"\\data\\7952987A"; }
    static bool Playing()
    {
        const HANDLE s = CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0);
        if (s == INVALID_HANDLE_VALUE) return true;
        PROCESSENTRY32W e{};
        e.dwSize = sizeof e;
        bool found = false;
        for (BOOL ok = Process32FirstW(s, &e); ok && !found; ok = Process32NextW(s, &e)) found = !_wcsicmp(e.szExeFile, L"VIEngine.exe") || !_wcsicmp(e.szExeFile, L"IVGame.exe");
        CloseHandle(s);
        return found;
    }
    // "<container>\\v<number>\\<file>" at the end of a path of the ZIP; empty when it is something else.
    static std::wstring SavePath(const std::wstring& path)
    {
        size_t c = path.rfind(L'\\');
        if (c == std::wstring::npos || !c) return {};
        size_t b = path.rfind(L'\\', c - 1);
        if (b == std::wstring::npos || !b) return {};
        const size_t a = path.rfind(L'\\', b - 1);
        const std::wstring rest = a == std::wstring::npos ? path : path.substr(a + 1);
        b = rest.find(L'\\'); c = rest.find(L'\\', b + 1);
        const std::wstring box = rest.substr(0, b), version = rest.substr(b + 1, c - b - 1), file = rest.substr(c + 1);
        const auto all = [](const std::wstring& x, const wchar_t* of) { return !x.empty() && x.find_first_not_of(of) == std::wstring::npos; };
        const size_t dash = box.find(L'~');
        if (dash == std::wstring::npos || box.size() != dash + 17 || !all(box.substr(dash + 1), L"0123456789abcdef")) return {};
        const std::wstring name = box.substr(0, dash);
        if (name != L"Player" && !(name.size() == 8 && name.compare(0, 4, L"SARC") == 0 && all(name.substr(4), L"0123456789"))) return {};
        if (version.size() < 2 || version.size() > 18 || version[0] != L'v' || !all(version.substr(1), L"0123456789")) return {};
        return file == L"manifest" || file == L"blobs" || (file.size() < 6 && all(file, L"0123456789")) ? rest : std::wstring();
    }
    static bool CopyFolder(const std::wstring& from, const std::wstring& to)
    {
        if (!CreateDirectoryW(to.c_str(), nullptr)) return false;
        WIN32_FIND_DATAW d;
        const HANDLE h = FindFirstFileW((from + L"\\*").c_str(), &d);
        if (h == INVALID_HANDLE_VALUE) return false;
        bool ok = true;
        do
        {
            const std::wstring n = d.cFileName;
            if (n == L"." || n == L".." || (d.dwFileAttributes & FILE_ATTRIBUTE_REPARSE_POINT)) continue;
            ok = d.dwFileAttributes & FILE_ATTRIBUTE_DIRECTORY ? CopyFolder(from + L"\\" + n, to + L"\\" + n) : CopyFileW((from + L"\\" + n).c_str(), (to + L"\\" + n).c_str(), TRUE) != FALSE;
        } while (ok && FindNextFileW(h, &d));
        FindClose(h);
        return ok;
    }
    static const wchar_t* InstallSave(const Job& j, const std::string& zip, const std::vector<Entry>& list)
    {
        const std::wstring story = Story(j.mods), saves = story + L"\\saves", mine = story + L"\\my-story", part = story + L"\\.save-new", tick = std::to_wstring(GetTickCount64());
        std::vector<std::wstring> seen;
        uint64_t size = 0;
        bool slot = false;
        for (const Entry& e : list)
        {
            const std::wstring p = SavePath(e.path);
            if (p.empty()) continue;
            seen.push_back(p); size += e.size;
            slot |= p.compare(0, 4, L"SARC") == 0 && p.size() > 9 && p.compare(p.size() - 9, 9, L"\\manifest") == 0;
        }
        std::sort(seen.begin(), seen.end());
        // Two saves in one ZIP: which one is not ours to choose.
        if (!slot || size > (256u << 20) || std::adjacent_find(seen.begin(), seen.end()) != seen.end()) return L"save";
        if (Playing()) return L"game";
        CreateDirectoryW(Dir(story).c_str(), nullptr);
        CreateDirectoryW(story.c_str(), nullptr);
        if (There(part) && !Remove(part)) return L"disk";
        const std::wstring boxes = part + L"\\" + kUser + L"\\" + kService;
        if (!CreateDirectoryW(part.c_str(), nullptr) || !CreateDirectoryW(Dir(boxes).c_str(), nullptr) || !CreateDirectoryW(boxes.c_str(), nullptr)) { Remove(part); return L"disk"; }
        const wchar_t* why = nullptr;
        for (const Entry& e : list)
        {
            const std::wstring p = SavePath(e.path);
            if (p.empty()) continue;
            std::string b;
            if (!Unpack(zip, e, b)) { why = L"zip"; break; }
            CreateDirectoryW((boxes + L"\\" + p.substr(0, p.find(L'\\'))).c_str(), nullptr);
            CreateDirectoryW((boxes + L"\\" + Dir(p)).c_str(), nullptr);
            if (!Write(boxes + L"\\" + p, b)) { why = L"disk"; break; }
        }
        // The player's own settings (keys, sound) stay.
        const std::wstring kept = saves + L"\\" + kUser + L"\\" + kService + L"\\" + kSettings;
        if (!why && Folder(kept) && !CopyFolder(kept, boxes + L"\\" + kSettings)) why = L"disk";
        if (why) { Remove(part); return why; }
        const bool first = !Folder(mine), had = Folder(saves);
        const std::wstring away = first ? mine + L"\\saves" : mine + L"\\played-" + tick;
        if (first)
        {
            if (!CreateDirectoryW(mine.c_str(), nullptr)) { Remove(part); return L"disk"; }
            for (const wchar_t* n : kBeside) if (There(story + L"\\" + n) && !CopyFileW((story + L"\\" + n).c_str(), (mine + L"\\" + n).c_str(), TRUE)) why = L"disk";
        }
        if (!why && had && !MoveFileExW(saves.c_str(), away.c_str(), 0)) why = L"disk";
        if (!why && !MoveFileExW(part.c_str(), saves.c_str(), 0)) { if (had) MoveFileExW(away.c_str(), saves.c_str(), 0); why = L"disk"; }
        if (why)
        {
            // Everything as it was. The folder leaves only without a save in it.
            if (first && !There(mine + L"\\saves")) Remove(mine);
            Remove(part);
            return why;
        }
        DeleteFileW((story + L"\\last-save.png").c_str());
        Write(mine + L"\\" + kNote, Bytes(j.id + L"\t" + j.version + L"\t" + FolderName(j.name) + L"\t"));
        return L"ok";
    }
    // The player's own story again. What was played on the shared one is kept in "saves-shared".
    static const wchar_t* MyStory(const std::wstring& mods)
    {
        const std::wstring story = Story(mods), saves = story + L"\\saves", mine = story + L"\\my-story", kept = story + L"\\saves-shared", tick = std::to_wstring(GetTickCount64());
        if (!Folder(mine)) return L"gone";
        if (Playing()) return L"game";
        CreateDirectoryW(kept.c_str(), nullptr);
        const std::wstring away = kept + L"\\" + tick;
        const bool there = Folder(saves), own = Folder(mine + L"\\saves");
        if (there && !MoveFileExW(saves.c_str(), away.c_str(), 0)) return L"disk";
        if (own && !MoveFileExW((mine + L"\\saves").c_str(), saves.c_str(), 0)) { if (there) MoveFileExW(away.c_str(), saves.c_str(), 0); return L"disk"; }
        for (const wchar_t* n : kBeside)
        {
            if (There(mine + L"\\" + n)) MoveFileExW((mine + L"\\" + n).c_str(), (story + L"\\" + n).c_str(), MOVEFILE_REPLACE_EXISTING);
            else DeleteFileW((story + L"\\" + n).c_str());
        }
        WIN32_FIND_DATAW d;
        const HANDLE h = FindFirstFileW((mine + L"\\played-*").c_str(), &d);
        if (h != INVALID_HANDLE_VALUE)
        {
            do MoveFileExW((mine + L"\\" + d.cFileName).c_str(), (kept + L"\\" + d.cFileName).c_str(), 0); while (FindNextFileW(h, &d));
            FindClose(h);
        }
        DeleteFileW((mine + L"\\" + kNote).c_str());
        return RemoveDirectoryW(mine.c_str()) ? L"ok" : L"disk";
    }
    // "1|save|number|version|name|@save", or nothing with the player's own story.
    static std::wstring SaveRow(const std::wstring& mods)
    {
        const std::wstring mine = Story(mods) + L"\\my-story";
        std::string note;
        if (!Folder(mine)) return {};
        std::wstring id, version, name = L"?";
        if (Read(mine + L"\\" + kNote, note, 4096))
        {
            const std::wstring w = Wide(note);
            const size_t a = w.find(L'\t'), b = a == std::wstring::npos ? a : w.find(L'\t', a + 1), c = b == std::wstring::npos ? b : w.find(L'\t', b + 1);
            if (c != std::wstring::npos) { id = w.substr(0, a); version = w.substr(a + 1, b - a - 1); name = w.substr(b + 1, c - b - 1); }
        }
        return L"\t1|save|" + id + L"|" + version + L"|" + name + L"|" + kSaveRow;
    }

    // ---- What is there
    struct Mod { std::wstring folder, name, id, version; bool on, asi, dll; };
    static Mod Look(const std::wstring& mods, const std::wstring& folder)
    {
        const std::wstring dir = mods + L"\\" + folder;
        Mod m{ folder, folder[0] == L'_' ? folder.substr(1) : folder, L"", L"", folder[0] != L'_' && !There(dir + L"\\" + kOff), false, false };
        std::string note;
        if (Read(dir + L"\\" + kNote, note, 4096))
        {
            const std::wstring w = Wide(note);
            const size_t a = w.find(L'\t'), b = a == std::wstring::npos ? a : w.find(L'\t', a + 1);
            if (b != std::wstring::npos && a && w.find_first_not_of(L"0123456789") == a) { m.id = w.substr(0, a); m.version = w.substr(a + 1, b - a - 1); }
        }
        WIN32_FIND_DATAW d;
        const HANDLE h = FindFirstFileW((dir + L"\\*").c_str(), &d);
        if (h != INVALID_HANDLE_VALUE)
        {
            do if (!(d.dwFileAttributes & FILE_ATTRIBUTE_DIRECTORY)) { const std::wstring e = Ext(d.cFileName); m.asi |= e == L"asi"; m.dll |= e == L"dll"; } while (FindNextFileW(h, &d));
            FindClose(h);
        }
        return m;
    }
    static std::vector<Mod> All(const std::wstring& mods)
    {
        std::vector<Mod> out;
        WIN32_FIND_DATAW d;
        const HANDLE h = FindFirstFileW((mods + L"\\*").c_str(), &d);
        if (h == INVALID_HANDLE_VALUE) return out;
        do
        {
            const std::wstring n = d.cFileName;
            if (!(d.dwFileAttributes & FILE_ATTRIBUTE_DIRECTORY) || n[0] == L'.' || Lower(n) == L"scripthookvi" || n == L"_") continue;
            Mod m = Look(mods, n);
            if (!m.asi && !m.dll) continue;
            // Switched off while the game had it open: the folder takes its usual name as soon as it can.
            if (n[0] != L'_' && !m.on && !There(mods + L"\\_" + n) && MoveFileExW((mods + L"\\" + n).c_str(), (mods + L"\\_" + n).c_str(), 0))
            {
                DeleteFileW((mods + L"\\_" + n + L"\\" + kOff).c_str());
                m.folder = L"_" + n;
            }
            out.push_back(m);
        } while (FindNextFileW(h, &d));
        FindClose(h);
        return out;
    }
    // For the page: MODS, 1 if the game is there, 1 if it follows the changes while it runs, then a part for each mod,
    // "on|type|number on the site|version|name|folder".
    static std::wstring Say(const std::wstring& mods)
    {
        if (mods.empty()) return L"MODS\t0\t0r";   // r: puts resources in a server too
        std::wstring s = std::wstring(L"MODS\t1\t") + (Live(mods) ? L"1sr" : L"0sr") + SaveRow(mods);   // s: takes saves too
        for (const Mod& m : All(mods)) s += std::wstring(L"\t") + (m.on ? L"1|" : L"0|") + (m.asi ? L"asi|" : L"dll|") + m.id + L"|" + m.version + L"|" + m.name + L"|" + m.folder;
        return s;
    }

    // ---- Changes. Each says "ok", or why not: the page has the words.
    static const wchar_t* Switch(const std::wstring& mods, const std::wstring& folder, bool on)
    {
        if (mods.empty() || !PartOk(folder) || folder[0] == L'.' || Lower(folder) == L"scripthookvi" || !Folder(mods + L"\\" + folder)) return L"gone";
        const std::wstring dir = mods + L"\\" + folder, off = dir + L"\\" + kOff;
        if (on)
        {
            if (There(off) && !DeleteFileW(off.c_str())) return L"disk";
            if (folder[0] != L'_') return L"ok";
            const std::wstring to = mods + L"\\" + folder.substr(1);
            if (folder.size() < 2 || There(to)) return L"twice";
            return MoveFileExW(dir.c_str(), to.c_str(), 0) ? L"ok" : L"disk";
        }
        if (folder[0] == L'_') return L"ok";
        if (!There(mods + L"\\_" + folder) && MoveFileExW(dir.c_str(), (mods + L"\\_" + folder).c_str(), 0)) return L"ok";
        return !Live(mods) ? L"game" : Write(off, "") ? L"ok" : L"disk";
    }
    // Only a folder this file has made: what the player put there by hand is his.
    static const wchar_t* Drop(const std::wstring& mods, const std::wstring& folder)
    {
        if (mods.empty() || !PartOk(folder) || folder[0] == L'.' || !Folder(mods + L"\\" + folder) || Look(mods, folder).id.empty()) return L"gone";
        const std::wstring away = mods + L"\\.vicelink-old-" + std::to_wstring(GetTickCount64());
        if (!MoveFileExW((mods + L"\\" + folder).c_str(), away.c_str(), 0)) return L"game";
        Remove(away);   // what the game still has open goes the next time (Sweep)
        return L"ok";
    }
    static void Sweep(const std::wstring& mods)
    {
        WIN32_FIND_DATAW d;
        const HANDLE h = FindFirstFileW((mods + L"\\.vicelink-*").c_str(), &d);
        if (h == INVALID_HANDLE_VALUE) return;
        do if (d.dwFileAttributes & FILE_ATTRIBUTE_DIRECTORY) Remove(mods + L"\\" + d.cFileName); while (FindNextFileW(h, &d));
        FindClose(h);
    }
    // The checked ZIP becomes the mod's folder.
    static const wchar_t* Install(const Job& j, const std::string& zip)
    {
        std::vector<Entry> list;
        if (!List(zip, list)) return L"zip";
        // The mod is where its .asi is, the nearest to the top; without one, where its .dll is.
        const Entry* main = nullptr;
        for (const wchar_t* type : { L"asi", L"dll" })
        {
            for (const Entry& e : list)
                if (!Refused(e.path) && Ext(e.path) == type && (!main || std::count(e.path.begin(), e.path.end(), L'\\') < std::count(main->path.begin(), main->path.end(), L'\\'))) main = &e;
            if (main) break;
        }
        if (!main) return std::any_of(list.begin(), list.end(), [](const Entry& e) { return !SavePath(e.path).empty(); }) ? InstallSave(j, zip, list) : L"none";
        if (Ext(main->path) == L"dll" && !Live(j.mods)) return L"engine";
        const std::wstring top = Dir(main->path);
        CreateDirectoryW(j.mods.c_str(), nullptr);
        Sweep(j.mods);
        const std::wstring part = j.mods + L"\\.vicelink-new-" + j.id;
        if (!CreateDirectoryW(part.c_str(), nullptr)) return L"disk";
        const wchar_t* why = nullptr;
        for (const Entry& e : list)
        {
            if (!top.empty() && (e.path.size() <= top.size() || e.path.compare(0, top.size() + 1, top + L"\\"))) continue;
            const std::wstring path = top.empty() ? e.path : e.path.substr(top.size() + 1), type = Ext(path);
            if (Refused(path)) continue;
            std::string b;
            if (!Unpack(zip, e, b)) { why = L"zip"; break; }
            if ((type == L"asi" || type == L"dll") && !Library(b)) { why = L"library"; break; }
            for (size_t i = path.find(L'\\'); i != std::wstring::npos; i = path.find(L'\\', i + 1)) CreateDirectoryW((part + L"\\" + path.substr(0, i)).c_str(), nullptr);
            // Written, then read again: an antivirus that takes the file away is seen here.
            std::string again;
            if (!Write(part + L"\\" + path, b)) { why = L"disk"; break; }
            if (type == L"asi" || type == L"dll") if (!Read(part + L"\\" + path, again, DWORD(-1)) || again != b) { why = L"virus"; break; }
        }
        if (!why && !Write(part + L"\\" + kNote, Bytes(j.id + L"\t" + j.version + L"\t" + j.sum + L"\r\nInstalled by VIceLink / Install\u00e9 par VIceLink\r\n"))) why = L"disk";
        if (why) { Remove(part); return why; }
        // A new version takes the place of the old one, on or off as it was, with the player's settings (.ini).
        std::wstring to = FolderName(j.name), old;
        bool on = true;
        for (const Mod& m : All(j.mods)) if (m.id == j.id) { old = m.folder; to = m.name; on = m.on; }
        if (old.empty() && (There(j.mods + L"\\" + to) || There(j.mods + L"\\_" + to))) to += L" " + j.id;
        std::wstring away;
        if (!old.empty())
        {
            WIN32_FIND_DATAW d;
            const HANDLE h = FindFirstFileW((j.mods + L"\\" + old + L"\\*.ini").c_str(), &d);
            if (h != INVALID_HANDLE_VALUE)
            {
                do if (!(d.dwFileAttributes & FILE_ATTRIBUTE_DIRECTORY)) CopyFileW((j.mods + L"\\" + old + L"\\" + d.cFileName).c_str(), (part + L"\\" + d.cFileName).c_str(), FALSE); while (FindNextFileW(h, &d));
                FindClose(h);
            }
            away = j.mods + L"\\.vicelink-old-" + j.id;
            // The old library stays in the game until it closes: the two versions must not run together.
            HANDLE open = INVALID_HANDLE_VALUE;
            bool busy = false;
            const HANDLE g = FindFirstFileW((j.mods + L"\\" + old + L"\\*").c_str(), &d);
            if (g != INVALID_HANDLE_VALUE)
            {
                do
                {
                    const std::wstring e = Ext(d.cFileName);
                    if (e != L"asi" && e != L"dll") continue;
                    open = CreateFileW((j.mods + L"\\" + old + L"\\" + d.cFileName).c_str(), GENERIC_WRITE, FILE_SHARE_READ, nullptr, OPEN_EXISTING, 0, nullptr);
                    if (open == INVALID_HANDLE_VALUE) busy = true; else CloseHandle(open);
                } while (FindNextFileW(g, &d));
                FindClose(g);
            }
            if (busy || !MoveFileExW((j.mods + L"\\" + old).c_str(), away.c_str(), 0)) { Remove(part); return L"game"; }
        }
        if (!MoveFileExW(part.c_str(), (j.mods + L"\\" + (on ? L"" : L"_") + to).c_str(), 0))
        {
            if (!away.empty()) MoveFileExW(away.c_str(), (j.mods + L"\\" + old).c_str(), 0);
            Remove(part);
            return L"disk";
        }
        if (!away.empty()) Remove(away);
        return L"ok";
    }

    // ---- A resource for a VIMP server (29/12/2026, the owner): <server>\\resources\\<name of the script>, and its "ensure" line in
    // server.cfg, whose copy is kept beside. The server's folder is the one of the server that runs, or the one chosen last.
    static const wchar_t kServer[] = L"Launch Server.exe", kServerKey[] = L"Software\\VIceLink", kServerValue[] = L"Server";
    static std::wstring ServerRuns()
    {
        std::wstring dir;
        const HANDLE s = CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0);
        if (s == INVALID_HANDLE_VALUE) return dir;
        PROCESSENTRY32W e{};
        e.dwSize = sizeof e;
        for (BOOL ok = Process32FirstW(s, &e); ok && dir.empty(); ok = Process32NextW(s, &e))
        {
            if (_wcsicmp(e.szExeFile, kServer)) continue;
            const HANDLE p = OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION, FALSE, e.th32ProcessID);
            wchar_t at[1024]{};
            DWORD n = 1023;
            if (p && QueryFullProcessImageNameW(p, 0, at, &n)) dir = Dir(at);
            if (p) CloseHandle(p);
        }
        CloseHandle(s);
        return dir;
    }
    static bool ServerAt(const std::wstring& dir) { return !dir.empty() && There(dir + L"\\" + kServer); }
    static std::wstring PickServer(HWND window)
    {
        std::wstring dir;
        IFileOpenDialog* d = nullptr;
        if (FAILED(CoCreateInstance(CLSID_FileOpenDialog, nullptr, CLSCTX_INPROC_SERVER, IID_IFileOpenDialog, reinterpret_cast<void**>(&d))) || !d) return dir;
        DWORD how = 0;
        d->GetOptions(&how);
        d->SetOptions(how | FOS_PICKFOLDERS | FOS_FORCEFILESYSTEM | FOS_PATHMUSTEXIST);
        d->SetTitle(PRIMARYLANGID(GetUserDefaultUILanguage()) == LANG_FRENCH ? L"Le dossier de ton serveur VIMP (celui de \u00ab Launch Server.exe \u00bb)" : L"Your VIMP server's folder (the one with \"Launch Server.exe\")");
        IShellItem* item = nullptr;
        if (SUCCEEDED(d->Show(window)) && SUCCEEDED(d->GetResult(&item)) && item)
        {
            wchar_t* path = nullptr;
            if (SUCCEEDED(item->GetDisplayName(SIGDN_FILESYSPATH, &path)) && path) { dir = path; CoTaskMemFree(path); }
            item->Release();
        }
        d->Release();
        while (!dir.empty() && dir.back() == L'\\') dir.pop_back();
        if (ServerAt(dir)) RegSetKeyValueW(HKEY_CURRENT_USER, kServerKey, kServerValue, REG_SZ, dir.c_str(), DWORD((dir.size() + 1) * 2));
        return dir;
    }
    static std::wstring ServerFolder(HWND window)
    {
        const std::wstring runs = ServerRuns();
        if (ServerAt(runs)) return runs;
        wchar_t kept[1024]{};
        DWORD n = sizeof(kept) - sizeof(wchar_t);
        if (RegGetValueW(HKEY_CURRENT_USER, kServerKey, kServerValue, RRF_RT_REG_SZ, nullptr, kept, &n) == ERROR_SUCCESS && ServerAt(kept)) return kept;
        return PickServer(window);
    }
    // As "ensure" reads it: letters, digits, - and _.
    static std::wstring ScriptName(const std::wstring& s)
    {
        std::wstring out;
        for (const wchar_t c : s.substr(0, 60)) out += (c >= L'a' && c <= L'z') || (c >= L'A' && c <= L'Z') || (c >= L'0' && c <= L'9') || c == L'-' || c == L'_' ? c : L'_';
        while (!out.empty() && out.back() == L'_') out.pop_back();
        while (!out.empty() && out[0] == L'_') out.erase(0, 1);
        return out.empty() || !PartOk(out) ? L"Resource" : out;
    }
    static bool Ensured(const std::string& cfg, const std::string& name)
    {
        for (size_t a = 0; a < cfg.size();)
        {
            size_t b = cfg.find('\n', a);
            if (b == std::string::npos) b = cfg.size();
            std::string line = cfg.substr(a, b - a);
            a = b + 1;
            const size_t from = line.find_first_not_of(" \t");
            if (from == std::string::npos || line.compare(from, 7, "ensure ")) continue;
            const size_t at = line.find_first_not_of(" \t\"", from + 7), end = line.find_first_of(" \t\r\"#", at);
            if (at != std::string::npos && Lower(Wide(line.substr(at, end == std::string::npos ? end : end - at))) == Lower(Wide(name))) return true;
        }
        return false;
    }
    // Says "served" and the names, or why not.
    static std::wstring InstallServer(const Job& j, const std::string& zip)
    {
        std::vector<Entry> list;
        if (!List(zip, list)) return L"zip";
        // One resource for each fxmanifest.lua; one inside another belongs to it.
        std::vector<std::wstring> tops;
        for (const Entry& e : list) if (Lower(e.path.substr(e.path.find_last_of(L'\\') + 1)) == L"fxmanifest.lua") tops.push_back(Dir(e.path));
        std::sort(tops.begin(), tops.end(), [](const std::wstring& a, const std::wstring& b) { return a.size() < b.size(); });
        std::vector<std::pair<std::wstring, std::wstring>> scripts;
        for (const std::wstring& top : tops)
        {
            if (std::any_of(scripts.begin(), scripts.end(), [&](const auto& s) { return s.first.empty() || top.compare(0, s.first.size() + 1, s.first + L"\\") == 0; })) continue;
            const std::wstring name = ScriptName(top.empty() ? j.name : top.substr(top.find_last_of(L'\\') + 1));
            if (std::any_of(scripts.begin(), scripts.end(), [&](const auto& s) { return Lower(s.second) == Lower(name); })) return L"noscript";
            scripts.push_back({ top, name });
        }
        if (scripts.empty() || scripts.size() > 20) return L"noscript";
        const std::wstring root = j.mods + L"\\resources";
        CreateDirectoryW(root.c_str(), nullptr);
        Sweep(root);
        const auto ours = [&](const std::wstring& name) { std::string n; return Read(root + L"\\" + name + L"\\" + kNote, n, 4096) && Wide(n).compare(0, j.id.size() + 1, j.id + L"\t") == 0; };
        for (const auto& s : scripts) if (There(root + L"\\" + s.second) && !ours(s.second)) return L"taken";   // put there by hand: never replaced
        std::wstring names;
        for (const auto& [top, name] : scripts)
        {
            const std::wstring part = root + L"\\.vicelink-new-" + j.id, to = root + L"\\" + name;
            if (There(part)) Remove(part);
            if (!CreateDirectoryW(part.c_str(), nullptr)) return L"disk";
            const wchar_t* why = nullptr;
            for (const Entry& e : list)
            {
                if (!top.empty() && (e.path.size() <= top.size() || e.path.compare(0, top.size() + 1, top + L"\\"))) continue;
                const std::wstring path = top.empty() ? e.path : e.path.substr(top.size() + 1), type = Ext(path);
                if (Refused(path) || type == L"asi" || type == L"dll") continue;
                std::string b;
                if (!Unpack(zip, e, b)) { why = L"zip"; break; }
                for (size_t i = path.find(L'\\'); i != std::wstring::npos; i = path.find(L'\\', i + 1)) CreateDirectoryW((part + L"\\" + path.substr(0, i)).c_str(), nullptr);
                if (!Write(part + L"\\" + path, b)) { why = L"disk"; break; }
            }
            if (!why && !Write(part + L"\\" + kNote, Bytes(j.id + L"\t" + j.version + L"\t" + j.sum + L"\r\nInstalled by VIceLink / Install\u00e9 par VIceLink\r\n"))) why = L"disk";
            if (why) { Remove(part); return why; }
            std::wstring away;
            if (There(to))
            {
                // The owner's settings stay; the new version's are put beside them.
                const std::wstring mine = to + L"\\config.lua", fresh = part + L"\\config.lua";
                std::string a, b;
                if (There(mine) && There(fresh) && Read(mine, a, 4u << 20) && Read(fresh, b, 4u << 20) && a != b)
                {
                    MoveFileExW(fresh.c_str(), (part + L"\\config.new.lua").c_str(), MOVEFILE_REPLACE_EXISTING);
                    CopyFileW(mine.c_str(), fresh.c_str(), FALSE);
                }
                away = root + L"\\.vicelink-old-" + j.id;
                if (There(away)) Remove(away);
                if (!MoveFileExW(to.c_str(), away.c_str(), 0)) { Remove(part); return L"disk"; }
            }
            if (!MoveFileExW(part.c_str(), to.c_str(), 0)) { if (!away.empty()) MoveFileExW(away.c_str(), to.c_str(), 0); Remove(part); return L"disk"; }
            if (!away.empty()) Remove(away);
            names += (names.empty() ? L"" : L", ") + name;
        }
        // server.cfg: the lines that are not there yet, at its end. Without the file the server still asks its first questions.
        const std::wstring cfg = j.mods + L"\\server.cfg";
        std::string text, add;
        if (Read(cfg, text, 4u << 20))
        {
            for (const auto& s : scripts) if (!Ensured(text, Bytes(s.second))) add += "ensure " + Bytes(s.second) + "\r\n";
            if (!add.empty() && CopyFileW(cfg.c_str(), (cfg + L".vicelink-copy").c_str(), FALSE))
                Write(cfg, text + (text.empty() || text.back() == '\n' ? "" : "\r\n") + "\r\n# VIceLink\r\n" + add);
        }
        return L"served\t" + names;
    }

    // ---- The file, from the site
    static void Post(const Job& j, const std::wstring& what)
    {
        auto* s = new std::wstring(L"MODGET\t" + j.id + L"\t" + what);
        if (!PostMessageW(j.window, j.message, 0, reinterpret_cast<LPARAM>(s))) delete s;
    }
#ifndef VI_MODS_HOST
#define VI_MODS_HOST VL_HOST
#define VI_MODS_PORT INTERNET_DEFAULT_HTTPS_PORT
#define VI_MODS_FLAGS WINHTTP_FLAG_SECURE
#endif
    static bool Download(const Job& j, std::string& out)
    {
        bool ok = false;
        HINTERNET s = WinHttpOpen(L"VIceLink mods", WINHTTP_ACCESS_TYPE_AUTOMATIC_PROXY, nullptr, nullptr, 0), c = nullptr, q = nullptr;
        if (s) WinHttpSetTimeouts(s, 10000, 10000, 20000, 30000);
        if (s) c = WinHttpConnect(s, VI_MODS_HOST, VI_MODS_PORT, 0);
        if (c) q = WinHttpOpenRequest(c, L"GET", (L"/api/visocial/mod-file?id=" + j.id).c_str(), nullptr, nullptr, nullptr, VI_MODS_FLAGS);
        DWORD never = WINHTTP_DISABLE_REDIRECTS | WINHTTP_DISABLE_COOKIES, code = 0, n = sizeof code, length = 0, m = sizeof length;
        if (q && WinHttpSetOption(q, WINHTTP_OPTION_DISABLE_FEATURE, &never, sizeof never) && WinHttpSendRequest(q, nullptr, 0, nullptr, 0, 0, 0) && WinHttpReceiveResponse(q, nullptr) &&
            WinHttpQueryHeaders(q, WINHTTP_QUERY_STATUS_CODE | WINHTTP_QUERY_FLAG_NUMBER, nullptr, &code, &n, nullptr) && code == 200)
        {
            WinHttpQueryHeaders(q, WINHTTP_QUERY_CONTENT_LENGTH | WINHTTP_QUERY_FLAG_NUMBER, nullptr, &length, &m, nullptr);
            std::vector<char> b(262144);
            DWORD got = 0;
            int told = -1;
            while ((ok = WinHttpReadData(q, b.data(), DWORD(b.size()), &got) != FALSE) && got)
            {
                out.append(b.data(), got);
                if (out.size() > kMost) { ok = false; break; }
                const int now = length ? int(out.size() * 100.0 / length) : 0;
                if (now != told) { told = now; Post(j, std::to_wstring((std::min)(now, 99))); }
            }
        }
        if (q) WinHttpCloseHandle(q);
        if (c) WinHttpCloseHandle(c);
        if (s) WinHttpCloseHandle(s);
        return ok;
    }
    static std::wstring Sha256(const std::string& d)
    {
        BCRYPT_ALG_HANDLE a = nullptr; BCRYPT_HASH_HANDLE h = nullptr;
        unsigned char v[32]; std::wstring s;
        if (BCryptOpenAlgorithmProvider(&a, BCRYPT_SHA256_ALGORITHM, nullptr, 0)) return s;
        if (!BCryptCreateHash(a, &h, nullptr, 0, nullptr, 0, 0))
        {
            if (!BCryptHashData(h, reinterpret_cast<PUCHAR>(const_cast<char*>(d.data())), ULONG(d.size()), 0) && !BCryptFinishHash(h, v, 32, 0))
                for (const unsigned char x : v) { s += L"0123456789abcdef"[x >> 4]; s += L"0123456789abcdef"[x & 15]; }
            BCryptDestroyHash(h);
        }
        BCryptCloseAlgorithmProvider(a, 0);
        return s;
    }
    static volatile LONG g_busy;
    static DWORD WINAPI Work(void* arg)
    {
        Job* j = static_cast<Job*>(arg);
        std::wstring end = L"disk";
        try
        {
            std::string zip;
            end = !Download(*j, zip) ? L"net" : Sha256(zip) != j->sum ? L"sum" : j->server ? InstallServer(*j, zip) : std::wstring(Install(*j, zip));
        }
        catch (...) {}
        InterlockedExchange(&g_busy, 0);
        Post(*j, end);
        delete j;
        return 0;
    }
    // An order of the page: MOD, what, then its parts. Returns what to answer at once (empty: later, or nothing).
    static std::wstring Order(const std::vector<std::wstring>& p, const std::wstring& mods, HWND window, UINT message)
    {
        if (p.size() == 1 && p[0] == L"MODS") return Say(mods);
        if (p.size() < 2 || p[0] != L"MOD") return {};
        if (p[1] == L"where" && p.size() == 2) return ServerAt(PickServer(window)) ? L"MODSET\tok" : L"MODSET\tnoserver";
        if ((p[1] == L"get" || p[1] == L"serve") && p.size() == 6)
        {
            const bool server = p[1] == L"serve";
            const auto digits = [](const std::wstring& s, const wchar_t* of) { return s.find_first_not_of(of) == std::wstring::npos; };
            if ((mods.empty() && !server) || p[2].empty() || p[2].size() > 9 || !digits(p[2], L"0123456789") || p[3].size() != 64 || !digits(p[3], L"0123456789abcdef") || p[4].size() > 20 || p[5].size() > 60) return {};
            if (InterlockedCompareExchange(&g_busy, 1, 0)) return L"MODGET\t" + p[2] + L"\tbusy";
            const std::wstring at = server ? ServerFolder(window) : mods;
            if (server && !ServerAt(at)) { InterlockedExchange(&g_busy, 0); return L"MODGET\t" + p[2] + L"\tnoserver"; }
            auto* j = new Job{ window, message, at, p[2], p[3], p[4], p[5], server };
            const HANDLE t = CreateThread(nullptr, 0, Work, j, 0, nullptr);
            if (t) { CloseHandle(t); return {}; }
            delete j;
            InterlockedExchange(&g_busy, 0);
            return L"MODGET\t" + p[2] + L"\tdisk";
        }
        if (p[1] == L"open" && !mods.empty()) { CreateDirectoryW(mods.c_str(), nullptr); ShellExecuteW(window, L"explore", mods.c_str(), nullptr, nullptr, SW_SHOWNORMAL); return {}; }
        if (p.size() != 3) return {};
        const wchar_t* end = p[1] == L"on" ? Switch(mods, p[2], true) : p[1] == L"off" ? Switch(mods, p[2], false) : p[1] == L"drop" ? p[2] == kSaveRow && !mods.empty() ? MyStory(mods) : Drop(mods, p[2]) : nullptr;
        return end ? std::wstring(L"MODSET\t") + end : std::wstring();
    }
}
