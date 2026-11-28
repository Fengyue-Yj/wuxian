import "./fonts/fonts.css";
import "./globals.css";
import { SettingsProvider } from "./contexts/SettingsContext";
import ReadingFont from "./components/ReadingFont";

const initPreferencesScript = `(function(){try{var r=document.documentElement;var t=localStorage.getItem('app-theme');if(t==='light'){r.classList.remove('dark');}else{r.classList.add('dark');}var l=localStorage.getItem('app-lang');r.lang=(l==='zh-CN'||l==='zh-TW'||l==='en')?l:'zh-CN';}catch(e){}})();`;

export const metadata = {
  metadataBase: new URL("https://fengyue-yj.github.io"),
  title: "吴现 · 无限",
  description: "枝生无限月，花满自然秋。",
  openGraph: {
    title: "吴现 · 无限",
    description: "枝生无限月，花满自然秋。",
    type: "website",
    url: "/wuxian/",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="zh-CN"
      className="dark"
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: initPreferencesScript }} />
        <ReadingFont />
      </head>
      <body>
        <SettingsProvider>
          {children}
        </SettingsProvider>
      </body>
    </html>
  );
}
