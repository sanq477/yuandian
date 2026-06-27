import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { Dashboard } from "./components/Dashboard";
import { UserManagement } from "./components/UserManagement";
import { StoreManagement } from "./components/StoreManagement";
import { LiveManagement } from "./components/LiveManagement";
import { ProductManagement } from "./components/ProductManagement";
import { OrderManagement } from "./components/OrderManagement";
import { FinanceManagement } from "./components/FinanceManagement";
import { CustomerService } from "./components/CustomerService";
import { DanmakuManagement } from "./components/DanmakuManagement";
import { SecurityLogs } from "./components/SecurityLogs";
import { TrafficMonitor } from "./components/TrafficMonitor";
import { PermissionManagement } from "./components/PermissionManagement";
import { SystemConfig } from "./components/SystemConfig";

export type PageKey =
  | "dashboard"
  | "users"
  | "stores"
  | "live"
  | "products"
  | "orders"
  | "finance"
  | "service"
  | "danmaku"
  | "security"
  | "traffic"
  | "permissions"
  | "config";

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageKey>("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard": return <Dashboard />;
      case "users": return <UserManagement />;
      case "stores": return <StoreManagement />;
      case "live": return <LiveManagement />;
      case "products": return <ProductManagement />;
      case "orders": return <OrderManagement />;
      case "finance": return <FinanceManagement />;
      case "service": return <CustomerService />;
      case "danmaku": return <DanmakuManagement />;
      case "security": return <SecurityLogs />;
      case "traffic": return <TrafficMonitor />;
      case "permissions": return <PermissionManagement />;
      case "config": return <SystemConfig />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#f0f2f5]">
      <Sidebar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="text-sm text-gray-500">直播电商管理平台</div>
            <span className="text-gray-300">/</span>
            <PageTitle page={currentPage} />
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">3</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm">超</div>
              <span className="text-sm text-gray-700">超级管理员</span>
            </div>
          </div>
        </header>
        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

function PageTitle({ page }: { page: PageKey }) {
  const titles: Record<PageKey, string> = {
    dashboard: "数据概览",
    users: "用户管理",
    stores: "门店管理",
    live: "直播管理",
    products: "商品管理",
    orders: "订单管理",
    finance: "财务管理",
    service: "客服功能",
    danmaku: "弹幕管理",
    security: "安全日志",
    traffic: "流量监控",
    permissions: "权限与角色",
    config: "系统配置",
  };
  return <span className="text-sm text-gray-800">{titles[page]}</span>;
}
