const BASE_URL = import.meta.env.BASE_URL || "/";

export function assetUrl(path) {
  return `${BASE_URL}${path.replace(/^\/+/, "")}`;
}

export default function GuidanceShell({ children }) {
  return (
    <div className="app-shell guidance-shell">
      <main className="guidance-workspace">
        <div className="guidance-content">{children}</div>
      </main>
    </div>
  );
}
