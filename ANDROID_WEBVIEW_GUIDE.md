# Android WebView Integration Guide — Study Zone & TEAMVB Digital Universe

This website is built as an **independent web project** so it never modifies `MainActivity.java`, `index.enc`, encryption keys, or existing Study Zone native Android resources.

## Recommended Integration

1. **Host the built site** on GitHub Pages (`https://bhairamdeen75-png.github.io/Study-Zone/`) using `.github/workflows/deploy.yml`.
2. **Open inside an Android `WebView`** with these safe settings:
   - `settings.setJavaScriptEnabled(true)`
   - `settings.setDomStorageEnabled(true)` (persists EN/हिंदी language & 2D Lite toggle)
   - `settings.setMediaPlaybackRequiresUserGesture(true)`
   - `settings.setLoadWithOverviewMode(true)`
   - `settings.setUseWideViewPort(true)`
3. **External Link Handling** inside `WebViewClient.shouldOverrideUrlLoading(...)`:
   - Keep `bhairamdeen75-png.github.io/Study-Zone` hash routes (`#/study-zone`, `#/kush-ai`, etc.) inside the WebView.
   - Open external links (`github.com/bhairamdeen75-png/studyzone-releases`, `t.me`, `chat.whatsapp.com`, `x.com`, `mailto:`) via `Intent.ACTION_VIEW` so APK downloads and messaging apps launch cleanly outside WebView.
4. **Low-End Devices & WebGL Fallback**:
   - The site automatically detects software WebGL and missing WebGL contexts, rendering the lightweight 2D fallback (`2D Lite`).
   - Users can also manually switch between **3D View** and **2D Lite** directly from the Hero bar.
   - Background tabs and scrolled-off 3D scenes pause rendering via `IntersectionObserver` and `visibilitychange`.
5. **Safe-Area Insets**:
   - `viewport-fit=cover` is enabled and header/sticky footer bars honor `env(safe-area-inset-top)` and `env(safe-area-inset-bottom)`.
