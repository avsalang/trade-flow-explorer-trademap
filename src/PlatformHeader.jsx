export const PLATFORM_TITLE = "Electric Vehicle International Trade Atlas (EVITA)";

export default function PlatformHeader() {
  return (
    <header className="top-header">
      <div className="top-header-content">
        <div className="top-header-logo">
          <img
            src={`${import.meta.env.BASE_URL}ato-observatory-logo.svg`}
            alt="Asian Transport Observatory"
          />
        </div>
        <div className="platform-title">{PLATFORM_TITLE}</div>
      </div>
    </header>
  );
}
