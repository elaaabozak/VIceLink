// One message window for the launcher, the setup and VIceLink, in VI-Engine's look (28/12/2026, the user: no grey Windows box).
// Called as MessageBoxW and answers the same. Win32 only and nothing of its includer's: it works before the launcher has its
// fonts, and in the setup. Mouse, keyboard and controller. Needs Windows.h; gdi32, user32, msimg32.
#pragma comment(lib, "msimg32.lib")
namespace theme_box
{
    // (Not min and max: Windows.h may have made macros of them.)
    constexpr int Larger(int a, int b) { return a > b ? a : b; }
    constexpr int Smaller(int a, int b) { return a < b ? a : b; }
    struct Box
    {
        const wchar_t* text;
        const wchar_t* title;
        const wchar_t* labels[4]{};
        int ids[4]{};
        int count = 0, first = 0, answer = 0, escape = 0;
        double scale = 1;
        SIZE size{};
        int textTop = 0, scroll = 0, most = 0;
        RECT textAt{};
        COLORREF mark = 0;
        const wchar_t* sign = L"";
        HFONT head = nullptr, body = nullptr, button = nullptr, big = nullptr;
        bool done = false;
        WORD pad = 0xFFFF;   // held since before: not a press
        int S(int v) const { return static_cast<int>(v * scale + 0.5); }
    };
    inline COLORREF Mix(COLORREF a, COLORREF b, double t)
    {
        const auto one = [&](int x, int y) { return static_cast<int>(x + (y - x) * t + 0.5); };
        return RGB(one(GetRValue(a), GetRValue(b)), one(GetGValue(a), GetGValue(b)), one(GetBValue(a), GetBValue(b)));
    }
    // The launcher's two looks (src/launcher/look.inc): 0 Dusk, 1 Ocean. Its includer says which.
    inline int g_look = 0;
    inline COLORREF Of(COLORREF dusk, COLORREF ocean) { return g_look == 1 ? ocean : dusk; }
    inline COLORREF Light() { return Of(RGB(140, 76, 132), RGB(32, 98, 128)); }
    inline COLORREF Dark() { return Of(RGB(66, 41, 92), RGB(32, 52, 90)); }
    inline COLORREF Ink() { return Of(RGB(44, 27, 64), RGB(12, 26, 56)); }
    constexpr COLORREF kPinkSide = RGB(255, 156, 203);
    inline void Fade(HDC dc, const RECT& r, COLORREF from, COLORREF to, bool down)
    {
        const auto at = [](LONG x, LONG y, COLORREF c) {
            TRIVERTEX v{ x, y, static_cast<COLOR16>(GetRValue(c) << 8), static_cast<COLOR16>(GetGValue(c) << 8), static_cast<COLOR16>(GetBValue(c) << 8), 0 };
            return v;
        };
        TRIVERTEX v[2]{ at(r.left, r.top, from), at(r.right, r.bottom, to) };
        GRADIENT_RECT g{ 0, 1 };
        GradientFill(dc, v, 2, &g, 1, down ? GRADIENT_FILL_RECT_V : GRADIENT_FILL_RECT_H);
    }
    // A round shape filled from one colour to another.
    inline void Round(HDC dc, const RECT& r, int radius, COLORREF from, COLORREF to, bool down)
    {
        HRGN shape = CreateRoundRectRgn(r.left, r.top, r.right + 1, r.bottom + 1, radius * 2, radius * 2);
        const int saved = SaveDC(dc);
        ExtSelectClipRgn(dc, shape, RGN_AND);
        Fade(dc, r, from, to, down);
        RestoreDC(dc, saved);
        DeleteObject(shape);
    }
    // Drawn three times as large, then brought down: smooth edges without another library.
    template <class Paint> void Smooth(HDC dc, int w, int h, Paint paint)
    {
        constexpr int k = 3;
        HDC large = CreateCompatibleDC(dc);
        HBITMAP bits = CreateCompatibleBitmap(dc, w * k, h * k);
        HGDIOBJ old = SelectObject(large, bits);
        paint(large, k);
        SetStretchBltMode(dc, HALFTONE);
        SetBrushOrgEx(dc, 0, 0, nullptr);
        StretchBlt(dc, 0, 0, w, h, large, 0, 0, w * k, h * k, SRCCOPY);
        SelectObject(large, old);
        DeleteObject(bits);
        DeleteDC(large);
    }
    inline RECT Times(RECT r, int k) { return RECT{ r.left * k, r.top * k, r.right * k, r.bottom * k }; }
    inline void Text(HDC dc, HFONT font, const wchar_t* text, RECT r, UINT how, COLORREF colour)
    {
        HGDIOBJ old = SelectObject(dc, font);
        SetBkMode(dc, TRANSPARENT);
        SetTextColor(dc, colour);
        DrawTextW(dc, text, -1, &r, how | DT_NOPREFIX);
        SelectObject(dc, old);
    }
    inline void Scroll(HWND hwnd, Box& b, int by)
    {
        const int to = Larger(0, Smaller(b.most, b.scroll + by));
        if (to != b.scroll)
        {
            b.scroll = to;
            InvalidateRect(hwnd, &b.textAt, FALSE);
        }
    }
    inline void Finish(HWND hwnd, Box& b, int answer)
    {
        b.answer = answer;
        b.done = true;
        PostMessageW(hwnd, WM_NULL, 0, 0);
    }
    // XInput is asked for when it is there: a player on the couch answers with the controller.
    inline void Pad(HWND hwnd, Box& b)
    {
        struct State { DWORD packet; WORD buttons; BYTE left, right; SHORT axes[4]; };
        using Get = DWORD(WINAPI*)(DWORD, State*);
        static const HMODULE library = LoadLibraryExW(L"xinput1_4.dll", nullptr, LOAD_LIBRARY_SEARCH_SYSTEM32);
        static const Get get = library ? reinterpret_cast<Get>(reinterpret_cast<void*>(GetProcAddress(library, "XInputGetState"))) : nullptr;
        if (!get || GetForegroundWindow() != hwnd)
            return;
        WORD held = 0;
        for (DWORD i = 0; i < 4; ++i)
        {
            State s{};
            if (get(i, &s) == ERROR_SUCCESS)
                held |= s.buttons;
        }
        const WORD fresh = held & static_cast<WORD>(~b.pad);
        b.pad = held;
        if (fresh & 0x1000)   // A
            SendMessageW(hwnd, WM_COMMAND, GetDlgCtrlID(GetFocus()), 0);
        else if (fresh & 0x2000)   // B
            SendMessageW(hwnd, WM_COMMAND, IDCANCEL, 0);
        else if (fresh & 0x000C)   // left, right
            SetFocus(GetNextDlgTabItem(hwnd, GetFocus(), (fresh & 0x0004) != 0));
        else if (held & 0x0003)   // up, down
            Scroll(hwnd, b, held & 0x0001 ? -b.S(30) : b.S(30));
    }
    inline LRESULT CALLBACK Proc(HWND hwnd, UINT msg, WPARAM wp, LPARAM lp)
    {
        auto* b = reinterpret_cast<Box*>(GetWindowLongPtrW(hwnd, GWLP_USERDATA));
        switch (msg)
        {
        case WM_NCCREATE:
            SetWindowLongPtrW(hwnd, GWLP_USERDATA, reinterpret_cast<LONG_PTR>(reinterpret_cast<CREATESTRUCTW*>(lp)->lpCreateParams));
            break;
        case WM_ERASEBKGND: return 1;
        case WM_TIMER:
            if (b && !b->done)
                Pad(hwnd, *b);
            return 0;
        case WM_PAINT:
        {
            PAINTSTRUCT ps{};
            HDC screen = BeginPaint(hwnd, &ps);
            const int w = b->size.cx, h = b->size.cy;
            HDC dc = CreateCompatibleDC(screen);
            HBITMAP bits = CreateCompatibleBitmap(screen, w, h);
            HGDIOBJ old = SelectObject(dc, bits);
            const int mark = b->S(40), left = b->S(26), top = b->S(22);
            Smooth(dc, w, h, [&](HDC l, int k) {
                const RECT all{ 0, 0, w * k, h * k };
                Fade(l, all, Dark(), Light(), false);
                const RECT ring{ left * k, top * k, (left + mark) * k, (top + mark) * k };
                Round(l, ring, mark * k / 2, b->mark, b->mark, true);
                const RECT rule{ left * k, (top + mark + b->S(14)) * k, (w - left) * k, (top + mark + b->S(14)) * k + Larger(1, b->S(1) * k) };
                Fade(l, rule, kPinkSide, Mix(Dark(), Light(), 0.95), false);
            });
            Text(dc, b->big, b->sign, RECT{ left, top, left + mark, top + mark }, DT_CENTER | DT_VCENTER | DT_SINGLELINE, Ink());
            Text(dc, b->head, b->title, RECT{ left + mark + b->S(14), top, w - left, top + mark }, DT_LEFT | DT_VCENTER | DT_SINGLELINE | DT_END_ELLIPSIS, RGB(255, 255, 255));
            const int saved = SaveDC(dc);
            IntersectClipRect(dc, b->textAt.left, b->textAt.top, b->textAt.right, b->textAt.bottom);
            RECT at = b->textAt;
            at.top -= b->scroll;
            at.bottom = at.top + 20000;
            Text(dc, b->body, b->text, at, DT_LEFT | DT_TOP | DT_WORDBREAK | DT_EXPANDTABS, RGB(247, 240, 250));
            RestoreDC(dc, saved);
            if (b->most > 0)
            {
                const int high = b->textAt.bottom - b->textAt.top, bar = Larger(b->S(24), high * high / (high + b->most));
                const int y = b->textAt.top + (high - bar) * b->scroll / b->most;
                Round(dc, RECT{ b->textAt.right + b->S(8), y, b->textAt.right + b->S(13), y + bar }, 0, kPinkSide, kPinkSide, true);
            }
            BitBlt(screen, 0, 0, w, h, dc, 0, 0, SRCCOPY);
            SelectObject(dc, old);
            DeleteObject(bits);
            DeleteDC(dc);
            EndPaint(hwnd, &ps);
            return 0;
        }
        case WM_DRAWITEM:
        {
            const auto* item = reinterpret_cast<DRAWITEMSTRUCT*>(lp);
            const RECT r = item->rcItem;
            const int w = r.right, h = r.bottom;
            RECT place{};
            GetWindowRect(item->hwndItem, &place);
            MapWindowPoints(nullptr, hwnd, reinterpret_cast<POINT*>(&place), 2);
            const COLORREF behind = Mix(Dark(), Light(), static_cast<double>(place.left) / Larger(1, b->size.cx));
            const COLORREF under = Mix(Dark(), Light(), static_cast<double>(place.right) / Larger(1, b->size.cx));
            const bool focus = (item->itemState & ODS_FOCUS) != 0, down = (item->itemState & ODS_SELECTED) != 0;
            HDC dc = CreateCompatibleDC(item->hDC);
            HBITMAP bits = CreateCompatibleBitmap(item->hDC, w, h);
            HGDIOBJ old = SelectObject(dc, bits);
            Smooth(dc, w, h, [&](HDC l, int k) {
                const RECT all{ 0, 0, w * k, h * k };
                // The one that has the focus is pink with dark letters, the others a pale veil: as in the launcher.
                const double dark = down ? 0.25 : 0;
                if (focus)
                    Fade(l, all, Mix(kPinkSide, Ink(), dark), Mix(kPinkSide, Ink(), dark), false);
                else
                    Fade(l, all, Mix(Mix(behind, RGB(255, 255, 255), 0.16), Ink(), dark), Mix(Mix(under, RGB(255, 255, 255), 0.16), Ink(), dark), false);
            });
            wchar_t label[64]{};
            GetWindowTextW(item->hwndItem, label, 64);
            Text(dc, b->button, label, r, DT_CENTER | DT_VCENTER | DT_SINGLELINE | DT_END_ELLIPSIS, focus ? Ink() : RGB(255, 255, 255));
            BitBlt(item->hDC, 0, 0, w, h, dc, 0, 0, SRCCOPY);
            SelectObject(dc, old);
            DeleteObject(bits);
            DeleteDC(dc);
            return TRUE;
        }
        case WM_COMMAND:
        {
            const int id = LOWORD(wp);
            if (id == IDCANCEL && !GetDlgItem(hwnd, IDCANCEL))
            {
                if (b->escape)
                    Finish(hwnd, *b, b->escape);
            }
            else if (GetDlgItem(hwnd, id))
                Finish(hwnd, *b, id);
            return 0;
        }
        case WM_MOUSEWHEEL:
            Scroll(hwnd, *b, -GET_WHEEL_DELTA_WPARAM(wp) * b->S(60) / WHEEL_DELTA);
            return 0;
        case WM_LBUTTONDOWN:   // moved by its background
            ReleaseCapture();
            SendMessageW(hwnd, WM_NCLBUTTONDOWN, HTCAPTION, 0);
            return 0;
        case WM_CLOSE:
            SendMessageW(hwnd, WM_COMMAND, IDCANCEL, 0);
            return 0;
        }
        return DefWindowProcW(hwnd, msg, wp, lp);
    }
    // `names`: other words for the buttons, in their order.
    inline int Ask(HWND owner, const wchar_t* text, const wchar_t* title, UINT type, const wchar_t* const (&words)[4], const wchar_t* const* names = nullptr)
    {
        Box b;
        b.text = text ? text : L"";
        b.title = title && lstrcmpW(title, L"VIEngine") ? title : L"VI-Engine";
        const auto add = [&](int id, const wchar_t* label) {
            b.ids[b.count] = id;
            b.labels[b.count] = names ? names[b.count] : label;
            ++b.count;
        };
        switch (type & MB_TYPEMASK)
        {
        case MB_OKCANCEL: add(IDOK, words[0]); add(IDCANCEL, words[3]); break;
        case MB_YESNO: add(IDYES, words[1]); add(IDNO, words[2]); break;
        case MB_YESNOCANCEL: add(IDYES, words[1]); add(IDNO, words[2]); add(IDCANCEL, words[3]); break;
        case MB_CANCELTRYCONTINUE:   // three choices of the caller's and Cancel: `names` holds the four words
            add(IDYES, words[1]); add(IDNO, words[2]); add(IDCONTINUE, words[0]); add(IDCANCEL, words[3]); break;
        default: add(IDOK, words[0]); break;
        }
        b.escape = (type & MB_TYPEMASK) == MB_YESNO ? IDNO : (type & MB_TYPEMASK) == MB_OK ? IDOK : IDCANCEL;
        b.first = (type & MB_DEFMASK) == MB_DEFBUTTON3 ? 2 : (type & MB_DEFMASK) == MB_DEFBUTTON2 ? 1 : 0;
        if (b.first >= b.count)
            b.first = 0;
        const UINT icon = type & MB_ICONMASK;
        b.mark = icon == MB_ICONERROR ? RGB(255, 112, 130) : icon == MB_ICONWARNING ? RGB(255, 190, 90) : RGB(255, 255, 255);
        b.sign = icon == MB_ICONQUESTION ? L"?" : icon == MB_ICONINFORMATION || !icon ? L"i" : L"!";
        const HINSTANCE inst = GetModuleHandleW(nullptr);
        static const ATOM made = [&] {
            WNDCLASSW wc{};
            wc.style = CS_DROPSHADOW;
            wc.lpfnWndProc = Proc;
            wc.hInstance = inst;
            wc.hCursor = LoadCursorW(nullptr, MAKEINTRESOURCEW(32512));
            wc.hIcon = LoadIconW(inst, MAKEINTRESOURCEW(1));
            wc.lpszClassName = L"VI-Engine message";
            return RegisterClassW(&wc);
        }();
        MONITORINFO on{};
        on.cbSize = sizeof(on);
        const bool seen = owner && IsWindowVisible(owner) && !IsIconic(owner);
        const POINT origin{};
        GetMonitorInfoW(seen ? MonitorFromWindow(owner, MONITOR_DEFAULTTONEAREST) : MonitorFromPoint(origin, MONITOR_DEFAULTTOPRIMARY), &on);
        HDC dc = GetDC(nullptr);
        b.scale = Larger(96, GetDeviceCaps(dc, LOGPIXELSY)) / 96.0;
        const auto font = [&](int px, int weight, const wchar_t* face) {
            return CreateFontW(-b.S(px), 0, 0, 0, weight, 0, 0, 0, DEFAULT_CHARSET, 0, 0, CLEARTYPE_QUALITY, 0, face);
        };
        b.head = font(23, FW_SEMIBOLD, L"Bahnschrift SemiBold Condensed");
        b.big = font(26, FW_BOLD, L"Bahnschrift SemiBold Condensed");
        b.body = font(16, FW_NORMAL, L"Segoe UI");
        b.button = font(17, FW_SEMIBOLD, L"Bahnschrift SemiBold Condensed");
        // As wide as the text asks, within reason; the text scrolls when the screen is too low for it.
        RECT line{ 0, 0, b.S(620), 0 };
        HGDIOBJ old = SelectObject(dc, b.body);
        DrawTextW(dc, b.text, -1, &line, DT_CALCRECT | DT_LEFT | DT_WORDBREAK | DT_EXPANDTABS | DT_NOPREFIX);
        SelectObject(dc, b.button);
        int buttonW = b.S(116);
        for (int i = 0; i < b.count; ++i)
        {
            SIZE s{};
            GetTextExtentPoint32W(dc, b.labels[i], lstrlenW(b.labels[i]), &s);
            buttonW = Larger(buttonW, static_cast<int>(s.cx) + b.S(36));
        }
        SelectObject(dc, old);
        ReleaseDC(nullptr, dc);
        const int gap = b.S(12), side = b.S(26), buttonH = b.S(42), head = b.S(22 + 40 + 14 + 18), foot = b.S(22) + buttonH + b.S(22);
        const int inner = Larger(Larger(b.S(340), static_cast<int>(line.right)), b.count * buttonW + (b.count - 1) * gap);
        const int room = static_cast<int>(on.rcWork.bottom - on.rcWork.top) - b.S(40) - head - foot;
        const int textH = Smaller(static_cast<int>(line.bottom), Larger(b.S(60), room));
        b.most = Larger(0, static_cast<int>(line.bottom) - textH);
        b.textAt = RECT{ side, head, side + inner, head + textH };
        b.size = SIZE{ inner + side * 2, head + textH + foot };
        RECT over = on.rcWork;
        if (seen)
            GetWindowRect(owner, &over);
        const int x = Larger(static_cast<int>(on.rcWork.left), Smaller(static_cast<int>(on.rcWork.right - b.size.cx), static_cast<int>(over.left + over.right - b.size.cx) / 2));
        const int y = Larger(static_cast<int>(on.rcWork.top), Smaller(static_cast<int>(on.rcWork.bottom - b.size.cy), static_cast<int>(over.top + over.bottom - b.size.cy) / 2));
        const auto free = [&] {
            const HFONT all[]{ b.head, b.big, b.body, b.button };
            for (HFONT f : all)
                DeleteObject(f);
        };
        HWND hwnd = made ? CreateWindowExW(WS_EX_CONTROLPARENT | (seen ? 0 : WS_EX_APPWINDOW), L"VI-Engine message", b.title, WS_POPUP | WS_CLIPCHILDREN, x, y, b.size.cx, b.size.cy,
                                           seen ? owner : nullptr, nullptr, inst, &b)
                         : nullptr;
        for (int i = 0; hwnd && i < b.count; ++i)
            CreateWindowExW(0, L"BUTTON", b.labels[i], WS_CHILD | WS_VISIBLE | WS_TABSTOP | BS_OWNERDRAW, b.size.cx - side - (b.count - i) * buttonW - (b.count - 1 - i) * gap,
                            b.size.cy - b.S(22) - buttonH, buttonW, buttonH, hwnd, reinterpret_cast<HMENU>(static_cast<INT_PTR>(b.ids[i])), inst, nullptr);
        if (!hwnd || !GetDlgItem(hwnd, b.ids[b.count - 1]))
        {
            // Nothing can be drawn: Windows' own, rather than no word at all.
            if (hwnd)
                DestroyWindow(hwnd);
            free();
            return (MessageBoxW)(owner, text, title, type);
        }
        const bool held = seen && IsWindowEnabled(owner);
        if (held)
            EnableWindow(owner, FALSE);
        ShowWindow(hwnd, SW_SHOW);
        SetForegroundWindow(hwnd);
        SetFocus(GetDlgItem(hwnd, b.ids[b.first]));
        SetTimer(hwnd, 1, 50, nullptr);
        MessageBeep(icon);
        for (MSG m; !b.done;)
        {
            const BOOL got = GetMessageW(&m, nullptr, 0, 0);
            if (got <= 0)
            {
                b.answer = b.escape;
                if (!got)
                    PostQuitMessage(static_cast<int>(m.wParam));
                break;
            }
            // Enter answers with the button that has the focus.
            const HWND focus = GetFocus();
            if (m.message == WM_KEYDOWN && m.wParam == VK_RETURN && focus && GetParent(focus) == hwnd)
                Finish(hwnd, b, GetDlgCtrlID(focus));
            else if (!IsDialogMessageW(hwnd, &m))
            {
                TranslateMessage(&m);
                DispatchMessageW(&m);
            }
        }
        // The owner first: Windows gives the front to another program otherwise.
        if (held)
            EnableWindow(owner, TRUE);
        DestroyWindow(hwnd);
        if (seen)
            SetForegroundWindow(owner);
        free();
        return b.answer;
    }
}
