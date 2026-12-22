import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  ChevronRight,
  LogOut,
  Menu,
  Search,
  Settings,
  User,
} from 'lucide-react';
import { findBreadcrumb, NAV_GROUPS } from '../../config/navigation';
import { useWorkspace } from '../../context/WorkspaceContext';

interface TopbarProps {
  onOpenMobileMenu: () => void;
}

export function Topbar({ onOpenMobileMenu }: TopbarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { clients, settings, setSelectedClientId, notify, logout } = useWorkspace();

  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const crumb = useMemo(() => findBreadcrumb(location.pathname), [location.pathname]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { pages: [], clients: [] };

    const pages = NAV_GROUPS.flatMap((g) =>
      g.items
        .filter((i) => i.label.toLowerCase().includes(q) || g.label.toLowerCase().includes(q))
        .map((i) => ({ ...i, group: g.label }))
    ).slice(0, 5);

    const matchedClients = clients
      .filter(
        (c) =>
          c.fullName.toLowerCase().includes(q) ||
          c.birthplace.toLowerCase().includes(q)
      )
      .slice(0, 4);

    return { pages, clients: matchedClients };
  }, [query, clients]);

  const initials = settings.astrologerName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('') || 'AS';

  return (
    <header className="no-print sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-white/[0.06] bg-[#090d18]/80 backdrop-blur-xl px-4 sm:px-8 py-3.5">
      {/* Left: Mobile menu + Breadcrumb */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onOpenMobileMenu}
          className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border border-[#b1c2de]/15 bg-[#111b2b] text-[#c7d1e2] hover:border-[#d8ad68]/40"
          aria-label="Open menu"
        >
          <Menu className="w-4 h-4" />
        </button>

        <nav className="flex items-center gap-1.5 text-xs text-[#91a0b8] truncate">
          <button
            onClick={() => navigate('/dashboard')}
            className="hover:text-[#f0d39b] transition-colors hidden sm:inline"
          >
            Workspace
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#56657b] hidden sm:inline" />
          <span className="hidden md:inline text-[#91a0b8]">{crumb.group}</span>
          <ChevronRight className="w-3.5 h-3.5 text-[#56657b] hidden md:inline" />
          <span className="font-semibold text-[#edf2fb] truncate">{crumb.page}</span>
        </nav>
      </div>

      {/* Right: Search, Notifications, Settings, Profile */}
      <div className="flex items-center gap-2.5">
        {/* Global Search */}
        <div className="relative hidden sm:block">
          <div className="flex items-center gap-2 rounded-xl border border-[#b1c2de]/15 bg-[#111b2b] px-3 py-2 focus-within:border-[#d8ad68]/60 transition-colors w-56 md:w-64">
            <Search className="w-3.5 h-3.5 text-[#7c8ca6]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
              placeholder="Search clients or modules…"
              className="w-full bg-transparent text-xs text-[#edf2fb] placeholder:text-[#6f809b] outline-none"
            />
          </div>

          {searchFocused && query.trim().length > 0 && (
            <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-[#d8ad68]/25 bg-[#111b2c] p-2 shadow-2xl z-30">
              {searchResults.clients.length === 0 && searchResults.pages.length === 0 ? (
                <div className="px-3 py-4 text-center text-xs text-[#91a0b8]">
                  No matching clients or pages found.
                </div>
              ) : (
                <>
                  {searchResults.clients.length > 0 && (
                    <div className="mb-1.5">
                      <div className="px-2.5 py-1 text-[9px] font-bold tracking-widest text-[#66758e]">
                        CLIENTS
                      </div>
                      {searchResults.clients.map((c) => (
                        <button
                          key={c.id}
                          onMouseDown={() => {
                            setSelectedClientId(c.id);
                            navigate(`/clients/${c.id}`);
                            setQuery('');
                          }}
                          className="w-full flex items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs hover:bg-[#1a2639] text-[#edf2fb]"
                        >
                          <span className="font-medium">{c.fullName}</span>
                          <span className="text-[10px] text-[#91a0b8]">{c.birthplace}</span>
                        </button>
                      ))}
                    </div>
                  )}

                  {searchResults.pages.length > 0 && (
                    <div>
                      <div className="px-2.5 py-1 text-[9px] font-bold tracking-widest text-[#66758e]">
                        MODULES & PAGES
                      </div>
                      {searchResults.pages.map((p) => (
                        <button
                          key={p.path}
                          onMouseDown={() => {
                            navigate(p.path);
                            setQuery('');
                          }}
                          className="w-full flex items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs hover:bg-[#1a2639] text-[#edf2fb]"
                        >
                          <span>{p.label}</span>
                          <span className="text-[10px] text-[#d8ad68]">{p.group}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifs((v) => !v);
              setShowProfile(false);
            }}
            className="relative w-9 h-9 rounded-xl border border-[#b1c2de]/15 bg-[#111b2b] grid place-items-center text-[#c7d1e2] hover:border-[#d8ad68]/45 hover:text-[#f0d39b] transition-colors"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-[#e7b86d]" />
          </button>

          {showNotifs && (
            <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-[#b1c2de]/15 bg-[#111b2c] p-3 shadow-2xl z-30">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10">
                <span className="text-xs font-bold text-[#edf2fb]">Workspace Updates</span>
                <button
                  onClick={() => {
                    setShowNotifs(false);
                    notify('All notifications marked as read', 'info');
                  }}
                  className="text-[10px] text-[#d8ad68] hover:underline"
                >
                  Mark read
                </button>
              </div>
              <div className="space-y-2 text-[11px]">
                <div className="rounded-lg bg-[#162235] p-2.5">
                  <div className="font-semibold text-[#edf2fb]">Arjun Mehta dossier ready</div>
                  <div className="text-[#91a0b8] mt-0.5">Jaimini report saved · 24m ago</div>
                </div>
                <div className="rounded-lg bg-[#162235] p-2.5">
                  <div className="font-semibold text-[#edf2fb]">Lahiri Ayanamsa active</div>
                  <div className="text-[#91a0b8] mt-0.5">Default calculation preference</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Settings Shortcut */}
        <button
          onClick={() => navigate('/settings/ayanamsa')}
          className="w-9 h-9 rounded-xl border border-[#b1c2de]/15 bg-[#111b2b] grid place-items-center text-[#c7d1e2] hover:border-[#d8ad68]/45 hover:text-[#f0d39b] transition-colors"
          title="Ayanamsa & Calculation Settings"
        >
          <Settings className="w-4 h-4" />
        </button>

        {/* User Profile */}
        <div className="relative">
          <button
            onClick={() => {
              setShowProfile((v) => !v);
              setShowNotifs(false);
            }}
            className="flex items-center gap-2 rounded-xl border border-[#8294b7]/30 bg-gradient-to-br from-[#374868] to-[#202d45] px-2.5 py-1.5 hover:border-[#d8ad68]/50 transition-colors"
          >
            <span className="text-xs font-bold text-[#f0d39b]">{initials}</span>
          </button>

          {showProfile && (
            <div className="absolute right-0 mt-2 w-60 rounded-2xl border border-[#b1c2de]/15 bg-[#111b2c] p-2 shadow-2xl z-30">
              <div className="px-3 py-2 border-b border-white/10 mb-1">
                <div className="text-xs font-bold text-[#edf2fb] truncate">
                  {settings.astrologerName}
                </div>
                <div className="text-[10px] text-[#91a0b8] truncate">
                  {settings.practiceName}
                </div>
              </div>
              <button
                onClick={() => {
                  setShowProfile(false);
                  navigate('/settings/profile');
                }}
                className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-[#c7d1e2] hover:bg-[#1a2639] hover:text-white"
              >
                <User className="w-3.5 h-3.5" />
                Profile Settings
              </button>
              <button
                onClick={() => {
                  setShowProfile(false);
                  navigate('/settings/backup');
                }}
                className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-[#c7d1e2] hover:bg-[#1a2639] hover:text-white"
              >
                <Settings className="w-3.5 h-3.5" />
                Backup & Restore
              </button>
              <div className="my-1 border-t border-white/10" />
              <button
                onClick={() => {
                  setShowProfile(false);
                  logout();
                  navigate('/login');
                }}
                className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-rose-300 hover:bg-rose-500/10 hover:text-rose-200"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
