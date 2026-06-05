import { NavLink, Outlet } from "react-router";

const NAV_ITEMS = [
  { to: "/", label: "Home" },
  { to: "/docs/button", label: "Button" },
  { to: "/docs/input", label: "Input" },
  { to: "/docs/badge", label: "Badge" },
  { to: "/docs/card", label: "Card" },
  { to: "/docs/dialog", label: "Dialog" },
];

export default function DocsLayout() {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 border-r border-border bg-muted/30 p-6">
        <NavLink to="/" className="mb-8 block text-xl font-bold">
          Orbit UI
        </NavLink>
        <nav className="flex flex-col gap-1">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Components
          </p>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-muted"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}
