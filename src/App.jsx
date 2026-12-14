import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { BookOpen, ChartNoAxesCombined, Info, Network, PanelLeftClose, PanelLeftOpen } from "lucide-react";

const TradeExplorerApp = lazy(() => import("./TradeExplorerApp.jsx"));
const EVValueChainApp = lazy(() => import("./EVValueChainOnlyApp.jsx"));
const AboutPage = lazy(() => import("./AboutPage.jsx"));
const HowToPage = lazy(() => import("./HowToPage.jsx"));

const PLATFORM_TITLE = "Electric Vehicle International Trade Atlas (EVITA)";

const MODULES = {
  about: { hash: "#/about", title: "About", icon: Info },
  howto: { hash: "#/how-to", title: "How to", icon: BookOpen },
  trade: { hash: "#/trade-explorer", title: "Transport products", icon: ChartNoAxesCombined },
  ev: { hash: "#/ev-value-chain", title: "EV value chain", icon: Network },
};

function moduleFromHash() {
  const hash = window.location.hash.toLowerCase();
  if (hash.startsWith("#/about")) return "about";
  if (hash.startsWith("#/how-to")) return "howto";
  if (hash.startsWith("#/ev-value-chain")) return "ev";
  return "trade";
}

export default function App() {
  const [collapsed, setCollapsed] = useState(false);
  const contentRef = useRef(null);
  const [activeModule, setActiveModule] = useState(moduleFromHash);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveModule(moduleFromHash());
      if (!window.location.hash.startsWith("#/how-to/guide-")) {
        contentRef.current?.scrollTo({ top: 0 });
      }
    };

    if (!window.location.hash) {
      window.history.replaceState(null, "", MODULES.trade.hash);
    }

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    document.title = `${MODULES[activeModule].title} | ${PLATFORM_TITLE}`;
  }, [activeModule]);

  return (
    <div className={collapsed ? "platform-shell sidebar-collapsed" : "platform-shell"}>
      <header className="masthead">
        <div className="masthead-brand">
          <img
            src={`${import.meta.env.BASE_URL}ato-observatory-logo.svg`}
            alt="Asian Transport Observatory"
            width="178"
            height="53"
          />
          <span>{PLATFORM_TITLE}</span>
        </div>
      </header>
      <aside className="sidebar">
        <nav id="explorer-pages" aria-label="Explorer pages">
          {Object.entries(MODULES).map(([key, module]) => (
            <a
              key={key}
              href={module.hash}
              title={module.title}
              aria-current={activeModule === key ? "page" : undefined}
            >
              <module.icon size={18} strokeWidth={1.75} aria-hidden="true" />
              <span>{module.title}</span>
            </a>
          ))}
        </nav>
        <button
          type="button"
          aria-controls="explorer-pages"
          aria-expanded={!collapsed}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
          <span>{collapsed ? "Expand sidebar" : "Collapse sidebar"}</span>
        </button>
      </aside>

      <div ref={contentRef} className="platform-module">
        <Suspense
          fallback={
            <div className="platform-module-loading" role="status">
              Loading {MODULES[activeModule].title}…
            </div>
          }
        >
          {activeModule === "about" ? (
            <AboutPage />
          ) : activeModule === "howto" ? (
            <HowToPage />
          ) : activeModule === "ev" ? (
            <EVValueChainApp />
          ) : (
            <TradeExplorerApp />
          )}
        </Suspense>
      </div>
    </div>
  );
}
