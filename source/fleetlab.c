// Fleet Balance Lab, Windows screensaver host.
// Unpacks the embedded page, opens it full screen in Microsoft Edge (or Chrome) and closes it on Escape.
// The mouse steers the camera and other keys switch views, so only Escape ends the screensaver.
// Build: zig cc -std=c23 -O2 -s -municode -D_WIN32_WINNT=0x0A00 -target x86_64-windows-gnu -Wl,--subsystem,windows fleetlab.c -o FleetBalanceLab.scr -luser32 -lgdi32 -lshell32 -ladvapi32
#include <windows.h>
#include <shellapi.h>
#include <stdio.h>
#include <stdlib.h>
#include <wchar.h>
static const unsigned char PAGE[] = {
#embed "fleet.html"
};
static wchar_t dir[MAX_PATH], file[MAX_PATH], prof[MAX_PATH], url[2048], browser[MAX_PATH];
static HANDLE job; static HWND shown; static const wchar_t *msg = L"";

static bool unpack(void) {
  wchar_t base[MAX_PATH]; DWORD n = GetEnvironmentVariableW(L"LOCALAPPDATA", base, MAX_PATH);
  if (!n || n > MAX_PATH - 60) return false;
  swprintf(dir, MAX_PATH, L"%ls\\FleetBalanceLab", base); CreateDirectoryW(dir, NULL);
  swprintf(file, MAX_PATH, L"%ls\\fleet.html", dir); swprintf(prof, MAX_PATH, L"%ls\\profile", dir);
  HANDLE h = CreateFileW(file, GENERIC_WRITE, FILE_SHARE_READ, NULL, CREATE_ALWAYS, FILE_ATTRIBUTE_NORMAL, NULL);
  if (h == INVALID_HANDLE_VALUE) return GetFileAttributesW(file) != INVALID_FILE_ATTRIBUTES;
  DWORD w = 0; BOOL ok = WriteFile(h, PAGE, sizeof PAGE, &w, NULL); CloseHandle(h);
  return ok && w == sizeof PAGE;
}
static void make_url(void) { // percent-encode the UTF-8 path
  char u[MAX_PATH * 4]; WideCharToMultiByte(CP_UTF8, 0, file, -1, u, sizeof u, NULL, NULL);
  int k = swprintf(url, 2048, L"file:///");
  for (unsigned char *p = (unsigned char *)u; *p && k < 2000; p++) {
    if (*p == '\\') url[k++] = L'/';
    else if ((*p >= '0' && *p <= '9') || ((*p | 32) >= 'a' && (*p | 32) <= 'z') || strchr(":/.-_", *p)) url[k++] = *p;
    else k += swprintf(url + k, 2048 - k, L"%%%02X", *p);
  }
  url[k] = 0;
}
static bool find_browser(void) {
  const wchar_t *k[] = { L"SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\App Paths\\msedge.exe", L"SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\App Paths\\chrome.exe" };
  HKEY r[] = { HKEY_LOCAL_MACHINE, HKEY_CURRENT_USER };
  for (int i = 0; i < 2; i++) for (int j = 0; j < 2; j++) {
    DWORD n = sizeof browser;
    if (RegGetValueW(r[j], k[i], NULL, RRF_RT_REG_SZ, NULL, browser, &n) == ERROR_SUCCESS && GetFileAttributesW(browser) != INVALID_FILE_ATTRIBUTES) return true;
  }
  return false;
}
static bool launch(bool saver) {
  static wchar_t cmd[6000];
  swprintf(cmd, 6000, L"\"%ls\" --user-data-dir=\"%ls\" --no-first-run --no-default-browser-check --hide-crash-restore-bubble --disable-sync --disable-extensions --disable-background-mode %ls --app=\"%ls%ls\"",
    browser, prof, saver ? L"--start-fullscreen" : L"--window-size=1500,900", url, saver ? L"#saver" : L"");
  STARTUPINFOW si = { .cb = sizeof si }; PROCESS_INFORMATION pi;
  if (!CreateProcessW(browser, cmd, NULL, NULL, FALSE, saver ? CREATE_SUSPENDED : 0, NULL, dir, &si, &pi)) return false;
  if (saver) {
    job = CreateJobObjectW(NULL, NULL); JOBOBJECT_EXTENDED_LIMIT_INFORMATION li = {0};
    li.BasicLimitInformation.LimitFlags = JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE;
    SetInformationJobObject(job, JobObjectExtendedLimitInformation, &li, sizeof li);
    AssignProcessToJobObject(job, pi.hProcess); ResumeThread(pi.hThread);
  }
  CloseHandle(pi.hThread); CloseHandle(pi.hProcess); return true;
}
static BOOL CALLBACK find_window(HWND h, LPARAM l) {
  (void)l; wchar_t c[64]; if (!IsWindowVisible(h) || !GetClassNameW(h, c, 64) || wcscmp(c, L"Chrome_WidgetWin_1")) return TRUE;
  DWORD pid; GetWindowThreadProcessId(h, &pid); HANDLE p = OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION, FALSE, pid); BOOL in = FALSE;
  if (p) { IsProcessInJob(p, job, &in); CloseHandle(p); }
  // If the lab window is already open, the browser opens our page from that older process: match it by title.
  wchar_t t[128] = L""; GetWindowTextW(h, t, 128);
  if (in || wcsstr(t, L"Fleet balance lab screensaver")) { shown = h; return FALSE; } return TRUE;
}
static void paint(HWND h, bool art) {
  PAINTSTRUCT ps; HDC d = BeginPaint(h, &ps); RECT r; GetClientRect(h, &r); int w = r.right, t = r.bottom;
  HBRUSH b = CreateSolidBrush(RGB(16, 12, 23)); FillRect(d, &r, b); DeleteObject(b);
  if (art) {
    SelectObject(d, GetStockObject(NULL_PEN)); HBRUSH pl = CreateSolidBrush(RGB(150, 92, 98)); SelectObject(d, pl); Ellipse(d, w * 55 / 100, t * 45 / 100, w * 135 / 100, t * 190 / 100);
    COLORREF c[2] = { RGB(255, 141, 98), RGB(98, 226, 198) };
    for (int k = 0; k < 2; k++) { HPEN p = CreatePen(PS_SOLID, 1, c[k]); SelectObject(d, p); POINT q[4] = { {k ? w : 0, t * (k ? 20 : 80) / 100}, {w * (k ? 70 : 25) / 100, t * (k ? 10 : 95) / 100}, {w * (k ? 45 : 45) / 100, t * (k ? 35 : 80) / 100}, {w * (k ? 62 : 38) / 100, t * (k ? 58 : 42) / 100} };
      PolyBezier(d, q, 4); HBRUSH s = CreateSolidBrush(c[k]); SelectObject(d, s); int x = q[3].x, y = q[3].y; POINT v[3] = { {x, y - 5}, {x - 4, y + 4}, {x + 4, y + 4} }; Polygon(d, v, 3);
      SelectObject(d, GetStockObject(NULL_BRUSH)); SelectObject(d, GetStockObject(NULL_PEN)); DeleteObject(s); DeleteObject(p); }
    DeleteObject(pl);
  } else if (*msg) { SetBkMode(d, TRANSPARENT); SetTextColor(d, RGB(179, 167, 186)); RECT q = { 0, 0, GetSystemMetrics(SM_CXSCREEN), GetSystemMetrics(SM_CYSCREEN) }; DrawTextW(d, msg, -1, &q, DT_CENTER | DT_VCENTER | DT_SINGLELINE); }
  EndPaint(h, &ps);
}
static LRESULT CALLBACK proc(HWND h, UINT m, WPARAM w, LPARAM l) {
  bool art = GetWindowLongPtrW(h, GWLP_USERDATA) != 0;
  switch (m) {
    case WM_PAINT: paint(h, art); return 0;
    case WM_ERASEBKGND: return 1;
    case WM_SETCURSOR: if (!art) { SetCursor(NULL); return TRUE; } break;
    case WM_DESTROY: PostQuitMessage(0); return 0;
  }
  return DefWindowProcW(h, m, w, l);
}
static bool escape(void) { return (GetAsyncKeyState(VK_ESCAPE) & 0x8001) != 0; }

int WINAPI wWinMain(HINSTANCE hi, HINSTANCE x, PWSTR a, int s) {
  (void)x; (void)s; SetProcessDpiAwarenessContext(DPI_AWARENESS_CONTEXT_PER_MONITOR_AWARE_V2);
  while (*a == L' ' || *a == L'/' || *a == L'-') a++;
  wchar_t mode = *a | 32;
  WNDCLASSW wc = { .lpfnWndProc = proc, .hInstance = hi, .lpszClassName = L"FleetBalanceLab" }; RegisterClassW(&wc);
  if (mode == L'p') {
    while (*a && !(*a >= L'0' && *a <= L'9')) a++;
    HWND par = (HWND)(UINT_PTR)_wcstoui64(a, NULL, 10); if (!IsWindow(par)) return 0;
    RECT r; GetClientRect(par, &r); HWND h = CreateWindowW(L"FleetBalanceLab", L"", WS_CHILD, 0, 0, r.right, r.bottom, par, NULL, hi, NULL);
    SetWindowLongPtrW(h, GWLP_USERDATA, 1); ShowWindow(h, SW_SHOW); MSG m; while (GetMessageW(&m, NULL, 0, 0) > 0) DispatchMessageW(&m); return 0;
  }
  bool ok = unpack(); make_url(); bool br = find_browser();
  if (mode != L's') { // settings: open the lab in a normal window
    if (!ok || !br || !launch(false)) MessageBoxW(NULL, L"Fleet Balance Lab needs Microsoft Edge or Google Chrome.", L"Fleet Balance Lab", MB_ICONINFORMATION);
    return 0;
  }
  HWND h = CreateWindowExW(WS_EX_TOPMOST | WS_EX_TOOLWINDOW, L"FleetBalanceLab", L"", WS_POPUP | WS_VISIBLE, GetSystemMetrics(SM_XVIRTUALSCREEN), GetSystemMetrics(SM_YVIRTUALSCREEN), GetSystemMetrics(SM_CXVIRTUALSCREEN), GetSystemMetrics(SM_CYVIRTUALSCREEN), NULL, NULL, hi, NULL);
  if (!ok || !br || !launch(true)) { msg = L"Fleet Balance Lab needs Microsoft Edge or Google Chrome. Press Escape to close."; InvalidateRect(h, NULL, FALSE); }
  ULONGLONG t0 = GetTickCount64(); int fix = 0; escape();
  for (;;) {
    MSG m; while (PeekMessageW(&m, NULL, 0, 0, PM_REMOVE)) { if (m.message == WM_QUIT) return 0; DispatchMessageW(&m); }
    ULONGLONG t = GetTickCount64() - t0; bool k = escape();
    if (t > 800 && k) break;
    if (job && !shown) EnumWindows(find_window, 0);
    if (shown && !IsWindow(shown)) break;
    if (shown && fix < 40 && fix++ % 8 == 0) SetWindowPos(shown, HWND_TOPMOST, 0, 0, GetSystemMetrics(SM_CXSCREEN), GetSystemMetrics(SM_CYSCREEN), SWP_SHOWWINDOW), SetForegroundWindow(shown);
    Sleep(30);
  }
  // Ask the page to close first, so the browser can write the score tables to disk.
  if (shown && IsWindow(shown)) { PostMessageW(shown, WM_CLOSE, 0, 0); for (int i = 0; i < 50 && IsWindow(shown); i++) Sleep(30); }
  if (job) { ShowWindow(h, SW_HIDE); for (int i = 0; i < 40; i++) { JOBOBJECT_BASIC_ACCOUNTING_INFORMATION q = {0}; QueryInformationJobObject(job, JobObjectBasicAccountingInformation, &q, sizeof q, NULL); if (!q.ActiveProcesses) break; Sleep(50); } TerminateJobObject(job, 0); CloseHandle(job); }
  return 0;
}
