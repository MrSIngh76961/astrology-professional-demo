import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronRight,
  FileText,
  LayoutDashboard,
  MoonStar,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { NAV_GROUPS } from '../../config/navigation';

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard,
  Users,
  MoonStar,
  Sparkles,
  FileText,
  Settings,
};

export function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    NAV_GROUPS.forEach((g) => {
      initial[g.id] = Boolean(g.defaultOpen);
    });
    return initial;
  });

  const toggleGroup = (id: string) => {
    if (collapsed) {
      onToggleCollapse();
      setOpenGroups((prev) => ({ ...prev, [id]: true }));
      return;
    }
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const sections: Array<'WORKSPACE' | 'ASTROLOGY ENGINES' | 'OUTPUT & PREFERENCES'> = [
    'WORKSPACE',
    'ASTROLOGY ENGINES',
    'OUTPUT & PREFERENCES',
  ];

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`no-print fixed lg:sticky top-0 left-0 z-40 h-screen flex flex-col border-r border-[#b1c2de]/12 bg-[#0a101c]/95 backdrop-blur-xl transition-all duration-300 ${
          collapsed ? 'w-[76px]' : 'w-[288px]'
        } ${mobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'}`}
      >
        {/* Brand Header */}
        <div className="flex items-center justify-between px-4 pt-5 pb-4 border-b border-white/[0.06]">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-3 text-left min-w-0"
          >
            <div className="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br from-[#f2d39a] to-[#a8793c] grid place-items-center text-[#171521] text-lg font-bold shadow-[0_6px_22px_rgba(214,168,91,0.25)]">
              ✧
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <div className="font-heading text-[13px] font-extrabold tracking-[0.1em] text-[#edf2fb] truncate">
                  ASTROLOGY PRO
                </div>
                <div className="text-[10px] tracking-[0.16em] text-[#91a0b8] mt-0.5 truncate">
                  CELESTIAL WORKSPACE
                </div>
              </div>
            )}
          </button>

          <button
            onClick={onToggleCollapse}
            className="hidden lg:inline-flex items-center justify-center rounded-lg p-1.5 text-[#91a0b8] hover:text-[#f0d39b] hover:bg-[#1a2639] transition-colors"
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? (
              <PanelLeftOpen className="w-4 h-4" />
            ) : (
              <PanelLeftClose className="w-4 h-4" />
            )}
          </button>

          <button
            onClick={onCloseMobile}
            className="lg:hidden rounded-lg p-1.5 text-[#91a0b8] hover:text-white"
            aria-label="Close navigation"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Groups */}
        <nav className="flex-1 overflow-y-auto px-3.5 py-4 space-y-2">
          {sections.map((section) => {
            const groups = NAV_GROUPS.filter((g) => g.section === section);
            return (
              <div key={section} className="pt-2.5 first:pt-0">
                {!collapsed && (
                  <div className="px-3 pb-2 pt-1.5 text-[10.5px] font-bold tracking-[0.16em] text-[#7c8ea9]">
                    {section}
                  </div>
                )}

                {groups.map((group) => {
                  const Icon = ICON_MAP[group.icon] ?? LayoutDashboard;
                  const isOpen = openGroups[group.id];
                  const groupActive = group.items.some((i) => location.pathname === i.path);

                  return (
                    <div key={group.id} className="mb-1">
                      <button
                        onClick={() => toggleGroup(group.id)}
                        title={collapsed ? group.label : undefined}
                        className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13.5px] font-semibold tracking-[-0.01em] transition-all ${
                          groupActive
                            ? 'text-[#f0d39b] bg-[#162135] shadow-[inset_0_0_0_1px_rgba(216,173,104,0.18)]'
                            : 'text-[#e5ecf6] hover:bg-[#1a2639] hover:text-white'
                        }`}
                      >
                        <Icon className="w-[17px] h-[17px] shrink-0 opacity-90" />
                        {!collapsed && (
                          <>
                            <span className="flex-1 truncate">{group.label}</span>
                            <ChevronRight
                              className={`w-4 h-4 text-[#7d8ea8] transition-transform duration-200 ${
                                isOpen ? 'rotate-90 text-[#d8ad68]' : ''
                              }`}
                            />
                          </>
                        )}
                      </button>

                      {!collapsed && isOpen && (
                        <div className="mt-1.5 mb-2 ml-4 pl-3 border-l border-[#d8ad68]/20 space-y-1">
                          {group.items.map((item) => (
                            <NavLink
                              key={item.path}
                              to={item.path}
                              onClick={onCloseMobile}
                              className={({ isActive }) =>
                                `group flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] leading-snug transition-all ${
                                  isActive
                                    ? 'bg-gradient-to-r from-[#d8ad68]/20 to-[#d8ad68]/5 text-[#f4daaa] font-semibold shadow-[inset_2px_0_0_#d8ad68]'
                                    : 'text-[#c7d3e6] font-medium hover:bg-[#1a2639]/85 hover:text-white hover:translate-x-0.5'
                                }`
                              }
                            >
                              {({ isActive }) => (
                                <>
                                  <span
                                    className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${
                                      isActive
                                        ? 'bg-[#f0d39b] shadow-[0_0_8px_rgba(240,211,155,0.8)]'
                                        : 'bg-[#5c6f8d] group-hover:bg-[#d8ad68]/80'
                                    }`}
                                  />
                                  <span className="truncate">{item.label}</span>
                                </>
                              )}
                            </NavLink>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </nav>

        {/* Bottom Practice Card */}
        {!collapsed && (
          <div className="p-3 border-t border-white/[0.06]">
            <div className="rounded-xl border border-[#d8ad68]/20 bg-gradient-to-br from-[#1c2638] to-[#151d2d] p-3.5">
              <div className="font-heading text-[11px] font-bold text-[#f0d39b]">
                ✦ Professional Edition
              </div>
              <p className="mt-1 text-[10px] leading-relaxed text-[#91a0b8]">
                Jaimini, Predictive & Consultation reports in one unified desk.
              </p>
              <button
                onClick={() => {
                  navigate('/settings/profile');
                  onCloseMobile();
                }}
                className="mt-2.5 w-full rounded-lg bg-[#d8ad68] hover:bg-[#e5be7d] py-1.5 text-[10px] font-bold text-[#171521] transition-colors"
              >
                Workspace Settings
              </button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
