import type { PageKey } from "../App";

interface NavItem {
  key: PageKey;
  label: string;
  icon: string;
  group?: string;
}

const navItems: NavItem[] = [
  { key: "dashboard", label: "数据概览", icon: "📊" },
  { key: "users", label: "用户管理", icon: "👥", group: "业务管理" },
  { key: "stores", label: "门店管理", icon: "🏪", group: "业务管理" },
  { key: "live", label: "直播管理", icon: "📡", group: "业务管理" },
  { key: "products", label: "商品管理", icon: "🛍️", group: "业务管理" },
  { key: "orders", label: "订单管理", icon: "📋", group: "业务管理" },
  { key: "finance", label: "财务管理", icon: "💰", group: "业务管理" },
  { key: "service", label: "客服功能", icon: "💬", group: "运营工具" },
  { key: "danmaku", label: "弹幕管理", icon: "🎯", group: "运营工具" },
  { key: "traffic", label: "流量监控", icon: "📶", group: "运营工具" },
  { key: "security", label: "安全日志", icon: "🔒", group: "系统管理" },
  { key: "permissions", label: "权限与角色", icon: "🛡️", group: "系统管理" },
  { key: "config", label: "系统配置", icon: "⚙️", group: "系统管理" },
];

interface SidebarProps {
  currentPage: PageKey;
  onNavigate: (page: PageKey) => void;
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ currentPage, onNavigate, collapsed, onToggle }: SidebarProps) {
  const groups = ["", "业务管理", "运营工具", "系统管理"];

  return (
    <div
      className="flex flex-col bg-[#001529] transition-all duration-300 flex-shrink-0"
      style={{ width: collapsed ? 64 : 220 }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-white/10">
        <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
          <span className="text-white text-sm">直</span>
        </div>
        {!collapsed && (
          <div className="text-white font-medium text-sm leading-tight">
            <div>直播电商</div>
            <div className="text-blue-300 text-xs">管理平台</div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-2">
        {groups.map((group) => {
          const items = navItems.filter((item) => (item.group ?? "") === group);
          if (items.length === 0) return null;
          return (
            <div key={group} className="mb-1">
              {group && !collapsed && (
                <div className="px-4 py-2 text-xs text-gray-500 uppercase tracking-wider">
                  {group}
                </div>
              )}
              {items.map((item) => (
                <button
                  key={item.key}
                  onClick={() => onNavigate(item.key)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                    currentPage === item.key
                      ? "bg-blue-600 text-white"
                      : "text-gray-400 hover:bg-white/5 hover:text-white"
                  }`}
                  title={collapsed ? item.label : undefined}
                >
                  <span className="text-base flex-shrink-0">{item.icon}</span>
                  {!collapsed && <span className="truncate">{item.label}</span>}
                  {currentPage === item.key && !collapsed && (
                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white" />
                  )}
                </button>
              ))}
            </div>
          );
        })}
      </nav>

      {/* Collapse button */}
      <button
        onClick={onToggle}
        className="flex items-center justify-center p-4 text-gray-500 hover:text-white border-t border-white/10 transition-colors"
      >
        <span className="text-sm">{collapsed ? "▶" : "◀"}</span>
      </button>
    </div>
  );
}
