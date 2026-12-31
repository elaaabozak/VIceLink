// The small window of the start (29/12/2026, the user: like Discord's, with the logo in shining neon). VIceLink looks for a new
// version here and nowhere else: only when somebody opens it, and it never installs one without a click.
// A layered window drawn by hand: the logo from the carried page, its light worked out once, then only mixed at each picture.
namespace splash
{
    enum Step{Looking,Found,Taking,Failed,Leaving};
    static HWND w;static int step;static float scale=1;static ULONGLONG born,stepped;static int hot=-1;static bool go,asked;   // asked: the button of the page, no question any more
    static HDC mem;static HBITMAP sheet;static DWORD* dots;static int W,H;
    static std::vector<DWORD> logo,light;static int lw,lh;      // the logo and its light, premultiplied, the same size
    static std::string version,sum;static HANDLE worker;static volatile LONG answer;   // 0 not yet, 1 nothing new, 2 a new version, 3 ready, 4 failed
    static std::wstring file;
    static int S(float v){return int(v*scale+.5f);}

    static DWORD WINAPI Look(void*){InterlockedExchange(&answer,Latest(version,sum)?2:1);return 0;}
    static DWORD WINAPI Take(void*){InterlockedExchange(&answer,TakeSetup(sum,file)?3:4);return 0;}
    static void Work(LPTHREAD_START_ROUTINE what){if(worker)CloseHandle(worker);answer=0;worker=CreateThread(nullptr,0,what,nullptr,0,nullptr);}
    static void To(int s){step=s;stepped=GetTickCount64();}

    static bool Pictures(){
        HRSRC found=nullptr;for(const Carried& c:kCarried)if(!wcscmp(c.path,L"/vl-wordmark.png"))found=FindResourceW(nullptr,MAKEINTRESOURCEW(c.id),(LPCWSTR)RT_RCDATA);if(!found)return false;
        IStream* s=SHCreateMemStream((const BYTE*)LockResource(LoadResource(nullptr,found)),SizeofResource(nullptr,found));if(!s)return false;
        bool ok=false;{Gdiplus::Bitmap pic(s);
        if(pic.GetLastStatus()==Gdiplus::Ok){
            const int pad=S(46),iw=S(236),ih=int(iw*float(pic.GetHeight())/pic.GetWidth());lw=iw+2*pad;lh=ih+2*pad;
            Gdiplus::Bitmap to(lw,lh,PixelFormat32bppPARGB);{Gdiplus::Graphics g(&to);g.SetInterpolationMode(Gdiplus::InterpolationModeHighQualityBicubic);g.Clear(Gdiplus::Color(0,0,0,0));g.DrawImage(&pic,pad,pad,iw,ih);}
            Gdiplus::BitmapData d;Gdiplus::Rect all(0,0,lw,lh);
            if(to.LockBits(&all,Gdiplus::ImageLockModeRead,PixelFormat32bppPARGB,&d)==Gdiplus::Ok){
                logo.resize(size_t(lw)*lh);for(int y=0;y<lh;y++)memcpy(&logo[size_t(y)*lw],(BYTE*)d.Scan0+y*d.Stride,size_t(lw)*4);to.UnlockBits(&d);
                // Three soft passes in each direction: close to a round light.
                std::vector<float> a(size_t(lw)*lh*4),b(a.size());for(size_t i=0;i<logo.size();i++)for(int c=0;c<4;c++)a[i*4+c]=float(logo[i]>>(8*c)&255);
                for(int pass=0;pass<3;pass++){
                    const int r=S(9);
                    for(int turn=0;turn<2;turn++){
                        const int n=turn?lh:lw,m=turn?lw:lh,one=turn?lw:1,next=turn?1:lw;
                        for(int j=0;j<m;j++)for(int c=0;c<4;c++){float t=0;for(int i=-r;i<n;i++){if(i+r<n)t+=a[(size_t(j)*next+size_t(i+r)*one)*4+c];
                            if(i-r-1>=0)t-=a[(size_t(j)*next+size_t(i-r-1)*one)*4+c];
                            if(i>=0)b[(size_t(j)*next+size_t(i)*one)*4+c]=t/(2*r+1);}}
                        a.swap(b);
                    }
                }
                light.resize(logo.size());for(size_t i=0;i<light.size();i++){DWORD v=0;for(int c=0;c<4;c++)v|=DWORD(std::min(255.f,a[i*4+c]*2.1f))<<(8*c);light[i]=v;}
                ok=true;
            }
        }}
        s->Release();return ok;
    }
    // `with` is added like light, or laid over.
    static void Mix(const std::vector<DWORD>& with,int x0,int y0,float part,bool add){
        const int k=int(part*256);if(k<=0)return;
        for(int y=0;y<lh;y++){const int ty=y+y0;if(ty<0||ty>=H)continue;for(int x=0;x<lw;x++){
            const int tx=x+x0;if(tx<0||tx>=W)continue;const DWORD s=with[size_t(y)*lw+x];if(!(s>>24))continue;DWORD& d=dots[size_t(ty)*W+tx];
            DWORD v=d&0xff000000;const int left=add?256:256-int((s>>24)*k/255);
            for(int c=0;c<24;c+=8)v|=DWORD(std::min(255,int((s>>c&255)*k>>8)+int((d>>c&255)*left>>8)))<<c;d=v;}}
    }
    static RECT Button(int i){const int bw=S(118),gap=S(10),x=(W-2*bw-gap)/2+i*(bw+gap),y=H-S(62);return {x,y,x+bw,y+S(36)};}
    static void Draw(){
        const float t=(GetTickCount64()-born)/1000.f;
        {
            Gdiplus::Graphics g(mem);g.SetSmoothingMode(Gdiplus::SmoothingModeAntiAlias);g.SetTextRenderingHint(Gdiplus::TextRenderingHintAntiAliasGridFit);
            Gdiplus::LinearGradientBrush back(Gdiplus::Point(0,H),Gdiplus::Point(W,0),Gdiplus::Color(255,38,20,60),Gdiplus::Color(255,96,48,98));g.FillRectangle(&back,0,0,W,H);
        }
        // The tube lights up: two false starts, then steady with a slow breath.
        const float on=t<.12f?0:t<.2f?.7f:t<.34f?.12f:t<.42f?.9f:t<.55f?.3f:std::min(1.f,.6f+(t-.55f)*1.6f),breath=.78f+.22f*sinf(t*2.6f);
        const int x=(W-lw)/2,y=S(34);
        Mix(light,x,y,on*breath,true);Mix(logo,x,y,.28f+.72f*on,false);Mix(light,x,y,on*breath*.22f,true);
        // A gleam that crosses the letters every three seconds.
        const float cross=fmodf(t,3.f)/.9f;
        if(cross<1&&on>.9f)for(int j=0;j<lh;j++)for(int i=0;i<lw;i++){const DWORD s=logo[size_t(j)*lw+i];if((s>>24)<90)continue;
            const float dist=fabsf(i-(cross*1.5f-.25f)*lw+(j-lh/2)*.5f)/S(16);if(dist>=1)continue;const int px=x+i,py=y+j;if(px<0||py<0||px>=W||py>=H)continue;
            DWORD& d=dots[size_t(py)*W+px];const int plus=int((1-dist)*150*(s>>24)/255);DWORD v=d&0xff000000;for(int c=0;c<24;c+=8)v|=DWORD(std::min(255,int(d>>c&255)+plus))<<c;d=v;}
        Gdiplus::Graphics g(mem);g.SetSmoothingMode(Gdiplus::SmoothingModeAntiAlias);g.SetTextRenderingHint(Gdiplus::TextRenderingHintAntiAliasGridFit);
        Gdiplus::FontFamily face(L"Segoe UI");Gdiplus::Font big(&face,15*scale,Gdiplus::FontStyleBold,Gdiplus::UnitPixel),small_(&face,12.5f*scale,Gdiplus::FontStyleRegular,Gdiplus::UnitPixel);
        Gdiplus::StringFormat mid;mid.SetAlignment(Gdiplus::StringAlignmentCenter);mid.SetLineAlignment(Gdiplus::StringAlignmentCenter);
        Gdiplus::SolidBrush white(Gdiplus::Color(255,255,255,255)),soft(Gdiplus::Color(255,226,208,232)),ink(Gdiplus::Color(255,42,11,34)),pink(Gdiplus::Color(255,255,156,203)),pinkHot(Gdiplus::Color(255,255,255,255)),pale(Gdiplus::Color(46,255,255,255)),paleHot(Gdiplus::Color(86,255,255,255));
        const std::wstring v(version.begin(),version.end());
        std::wstring head=step==Found?T(L"VIceLink ",L"VIceLink ")+v+T(L" is here",L" est là"):step==Taking?T(L"Update ",L"Mise à jour ")+v:step==Failed?std::wstring(T(L"Download failed",L"Téléchargement impossible")):step==Leaving?std::wstring(T(L"Welcome to Vice",L"Bienvenue à Vice")):std::wstring(T(L"Looking for an update",L"Recherche d’une mise à jour"));
        std::wstring line=step==Found?T(L"It takes a few seconds.",L"Ça prend quelques secondes."):step==Failed?T(L"VIceLink opens as it is.",L"VIceLink s’ouvre tel quel."):L"";
        const Gdiplus::RectF at(S(16),S(194),W-S(32),S(24)),under(S(16),S(220),W-S(32),S(20));
        g.DrawString(head.c_str(),-1,&big,at,&mid,&white);if(!line.empty())g.DrawString(line.c_str(),-1,&small_,under,&mid,&soft);
        if(step==Found)for(int i=0;i<2;i++){
            const RECT r=Button(i);const Gdiplus::RectF b(r.left,r.top,r.right-r.left,r.bottom-r.top);
            g.FillRectangle(i?(hot==1?&paleHot:&pale):(hot==0?&pinkHot:&pink),b);
            Gdiplus::Font f(&face,13.5f*scale,Gdiplus::FontStyleBold,Gdiplus::UnitPixel);g.DrawString(i?T(L"Later",L"Plus tard"):T(L"Update",L"Mettre à jour"),-1,&f,b,&mid,i?&white:&ink);
        }else{
            const float bw=S(170),bx=(W-bw)/2,by=S(262),bh=std::max(3,S(4));g.FillRectangle(&pale,bx,by,bw,bh);
            const float part=step==Taking?std::min(1.f,gTaken/100.f):step>=Failed?1:.34f,from=step==Looking?(sinf(t*2.4f)*.5f+.5f)*(1-part):0;
            Gdiplus::LinearGradientBrush neon(Gdiplus::PointF(bx-1,0),Gdiplus::PointF(bx+bw+1,0),Gdiplus::Color(255,255,95,174),Gdiplus::Color(255,123,233,255));g.FillRectangle(&neon,bx+from*bw,by,part*bw,bh);
        }
        // A thin line of light around, and the whole comes and goes softly.
        Gdiplus::Pen rim(Gdiplus::Color(120,255,156,203),1.f);g.DrawRectangle(&rim,0,0,W-1,H-1);g.Flush(Gdiplus::FlushIntentionSync);
        for(int i=0;i<W*H;i++)dots[i]|=0xff000000;
        const float gone=step==Leaving?(GetTickCount64()-stepped-250.f)/220.f:0,seen=std::max(0.f,std::min(1.f,t/.18f)*(1-std::max(0.f,std::min(1.f,gone))));
        SIZE size{W,H};POINT zero{};BLENDFUNCTION f{AC_SRC_OVER,0,BYTE(seen*255),AC_SRC_ALPHA};UpdateLayeredWindow(w,nullptr,nullptr,&size,mem,&zero,0,&f,ULW_ALPHA);
    }
    static void Press(int i){if(step!=Found)return;if(i==0){gTaken=0;To(Taking);Work(Take);}else To(Leaving);}
    static LRESULT CALLBACK Proc(HWND h,UINT m,WPARAM a,LPARAM b){
        const auto over=[&]{const POINT p{short(LOWORD(b)),short(HIWORD(b))};if(step==Found)for(int i=0;i<2;i++){const RECT r=Button(i);if(PtInRect(&r,p))return i;}return -1;};
        switch(m){
        case WM_MOUSEMOVE:hot=over();return 0;
        case WM_SETCURSOR:SetCursor(LoadCursorW(nullptr,hot>=0?IDC_HAND:IDC_ARROW));return TRUE;
        case WM_LBUTTONDOWN:if(over()<0){ReleaseCapture();SendMessageW(h,WM_NCLBUTTONDOWN,HTCAPTION,0);}return 0;
        case WM_LBUTTONUP:if(over()>=0)Press(over());return 0;
        case WM_KEYDOWN:if(a==VK_RETURN)Press(0);if(a==VK_ESCAPE)Press(1);return 0;
        case WM_CLOSE:if(step!=Taking)To(Leaving);return 0;
        case WM_TIMER:{
            const ULONGLONG now=GetTickCount64();const LONG said=answer;
            if(step==Looking&&now-born>(asked?600:1700)&&(said||now-born>7000)){To(said==2?Found:asked&&said!=1?Failed:Leaving);if(asked&&step==Found)Press(0);}   // a slow line never keeps VIceLink closed
            else if(step==Taking&&said==3){
#ifdef VL_SHOTS
                To(Leaving);HANDLE f=CreateFileW((gTest+L"\\taken.txt").c_str(),GENERIC_WRITE,0,nullptr,CREATE_ALWAYS,0,nullptr);DWORD k;WriteFile(f,file.c_str(),DWORD(file.size()*2),&k,nullptr);CloseHandle(f);return 0;
#endif
                go=true;PostMessageW(h,WM_APP,0,0);}
            else if(step==Taking&&said==4)To(Failed);
            else if(step==Failed&&now-stepped>2200)To(Leaving);
            else if(step==Leaving&&now-stepped>480)PostMessageW(h,WM_APP,0,0);
            Draw();
#ifdef VL_SHOTS   // a trial only: pictures of each step, then "later"
            static int shot=0;static const int at[]={130,380,1500,99999};
            const auto keep=[&]{wchar_t n[40];wsprintfW(n,L"\\splash-%d.bmp",shot++);HANDLE f=CreateFileW((gTest+n).c_str(),GENERIC_WRITE,0,nullptr,CREATE_ALWAYS,0,nullptr);BITMAPFILEHEADER h1{0x4d42,DWORD(54+W*H*4),0,0,54};BITMAPINFOHEADER h2{40,W,-H,1,32,BI_RGB,0,0,0,0,0};DWORD k;WriteFile(f,&h1,14,&k,nullptr);WriteFile(f,&h2,40,&k,nullptr);WriteFile(f,dots,W*H*4,&k,nullptr);CloseHandle(f);};
            if(shot<3&&now-born>ULONGLONG(at[shot]))keep();
            if(step==Found&&now-stepped>600){keep();Press(0);}
#endif
            return 0;}
        }
        return DefWindowProcW(h,m,a,b);
    }
    // True: the new version is being put in place, this one leaves.
    static bool Run(bool take=false){
        Gdiplus::GdiplusStartupInput in;ULONG_PTR key=0;if(Gdiplus::GdiplusStartup(&key,&in,nullptr)!=Gdiplus::Ok)return false;
        step=Looking;go=false;asked=take;hot=-1;version.clear();file.clear();scale=GetDpiForSystem()/96.f;W=S(320);H=S(320);
        BITMAPINFO i{};i.bmiHeader={sizeof i.bmiHeader,W,-H,1,32,BI_RGB,0,0,0,0,0};mem=CreateCompatibleDC(nullptr);sheet=CreateDIBSection(mem,&i,DIB_RGB_COLORS,(void**)&dots,nullptr,0);HGDIOBJ was=SelectObject(mem,sheet);
        bool ok=sheet&&Pictures();
        if(ok){
            WNDCLASSW c{};c.lpfnWndProc=Proc;c.hInstance=GetModuleHandleW(nullptr);c.lpszClassName=L"VIceLinkSplash";c.hIcon=LoadIconW(c.hInstance,MAKEINTRESOURCEW(1));RegisterClassW(&c);
            const POINT at{};MONITORINFO m{sizeof m};GetMonitorInfoW(MonitorFromPoint(at,MONITOR_DEFAULTTOPRIMARY),&m);
            w=CreateWindowExW(WS_EX_LAYERED,L"VIceLinkSplash",kName,WS_POPUP,(m.rcWork.left+m.rcWork.right-W)/2,(m.rcWork.top+m.rcWork.bottom-H)/2,W,H,nullptr,nullptr,c.hInstance,nullptr);
            if(w){
                born=stepped=GetTickCount64();Work(Look);Draw();ShowWindow(w,SW_SHOW);SetForegroundWindow(w);SetTimer(w,1,15,nullptr);
                MSG q;while(GetMessageW(&q,nullptr,0,0)>0){if(q.hwnd==w&&q.message==WM_APP)break;TranslateMessage(&q);DispatchMessageW(&q);}
                KillTimer(w,1);DestroyWindow(w);w=nullptr;
            }
        }
        SelectObject(mem,was);if(sheet)DeleteObject(sheet);DeleteDC(mem);sheet=nullptr;mem=nullptr;logo.clear();light.clear();Gdiplus::GdiplusShutdown(key);
        if(!go)return false;
        std::wstring line=L"\""+file+L"\" /S --restart";STARTUPINFOW s{sizeof s};PROCESS_INFORMATION p{};
        if(!CreateProcessW(file.c_str(),&line[0],nullptr,nullptr,FALSE,0,nullptr,nullptr,&s,&p))return false;
        CloseHandle(p.hThread);CloseHandle(p.hProcess);return true;
    }
}
