import { useState } from "react";

const loginLogs = [
  { id: 1, account: "admin_super", ip: "192.168.1.100", device: "Chrome/Mac", time: "2026-06-27 11:00:23", result: "success" },
  { id: 2, account: "store_admin_01", ip: "10.0.0.45", device: "Safari/iOS", time: "2026-06-27 10:45:12", result: "success" },
  { id: 3, account: "admin_ops", ip: "61.172.33.87", device: "Firefox/Win", time: "2026-06-27 09:30:05", result: "failed" },
  { id: 4, account: "admin_ops", ip: "61.172.33.87", device: "Firefox/Win", time: "2026-06-27 09:29:58", result: "failed" },
  { id: 5, account: "admin_ops", ip: "61.172.33.87", device: "Firefox/Win", time: "2026-06-27 09:29:51", result: "failed" },
  { id: 6, account: "kefu_001", ip: "192.168.1.102", device: "Chrome/Win", time: "2026-06-27 08:58:34", result: "success" },
];

const opLogs = [
  { id: 1, account: "admin_super", module: "商品管理", action: "上架商品", detail: "商品ID: P001 限量版国潮连衣裙", time: "2026-06-27 10:55:10" },
  { id: 2, account: "admin_ops", module: "订单管理", action: "导出订单", detail: "导出2026-06-27订单数据，共176条", time: "2026-06-27 10:48:33" },
  { id: 3, account: "admin_super", module: "直播管理", action: "指定中奖人", detail: "抽奖ID: LT001，指定用户: 张****明", time: "2026-06-27 10:30:08" },
  { id: 4, account: "store_admin_01", module: "用户管理", action: "禁用用户", detail: "用户ID: U003 王浩然", time: "2026-06-27 09:15:22" },
  { id: 5, account: "admin_super", module: "系统配置", action: "修改微信配置", detail: "更新AppSecret", time: "2026-06-27 08:30:00" },
];

const alerts = [
  { id: 1, type: "frequent_fail", desc: "账号 admin_ops 5分钟内登录失败3次", ip: "61.172.33.87", time: "2026-06-27 09:30:05", level: "high" },
  { id: 2, type: "abnormal_time", desc: "非工作时间操作: admin_super 在 03:22 执行数据导出", ip: "192.168.1.100", time: "2026-06-27 03:22:15", level: "medium" },
];

type LogTab = "login" | "operation" | "alert";

export function SecurityLogs() {
  const [tab, setTab] = useState<LogTab>("login");

  return (
    <div className="space-y-5">
      {/* Alert banner */}
      {alerts.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
          <span className="text-red-500 text-lg flex-shrink-0">⚠</span>
          <div className="flex-1">
            <p className="text-red-700 text-sm" style={{ fontWeight: 500 }}>安全告警 ({alerts.length})</p>
            {alerts.slice(0, 1).map((a) => (
              <p key={a.id} className="text-red-600 text-xs mt-1">{a.desc}</p>
            ))}
          </div>
          <button className="text-red-500 text-sm hover:text-red-700">查看全部</button>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm">
        <div className="flex border-b border-gray-100 px-5 items-center justify-between">
          <div className="flex">
            {([["login", "登录日志"], ["operation", "操作日志"], ["alert", "异常告警"]] as [LogTab, string][]).map(([key, label]) => (
              <button key={key} onClick={() => setTab(key)}
                className={`py-4 px-2 mr-6 text-sm border-b-2 transition-colors ${tab === key ? "border-blue-500 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"}`}>
                {label}
                {key === "alert" && alerts.length > 0 && (
                  <span className="ml-1.5 bg-red-500 text-white text-xs px-1.5 rounded-full">{alerts.length}</span>
                )}
              </button>
            ))}
          </div>
          <button className="border border-gray-200 px-3 py-1.5 rounded-lg text-sm text-gray-600 hover:bg-gray-50 mr-5">导出Excel</button>
        </div>

        {tab === "login" && (
          <div className="p-5">
            <div className="flex gap-2 mb-4">
              <input type="text" placeholder="搜索账号" className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-400" />
              <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm">
                <option>全部结果</option>
                <option>成功</option>
                <option>失败</option>
              </select>
              <input type="date" className="border border-gray-200 rounded-lg px-3 py-2 text-sm" />
            </div>
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">时间</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">账号</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">IP地址</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">设备</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">结果</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {loginLogs.map((log) => (
                  <tr key={log.id} className={`hover:bg-gray-50 ${log.result === "failed" ? "bg-red-50/50" : ""}`}>
                    <td className="px-4 py-3 text-xs text-gray-500">{log.time}</td>
                    <td className="px-4 py-3 text-gray-800">{log.account}</td>
                    <td className="px-4 py-3 text-gray-600 font-mono text-xs">{log.ip}</td>
                    <td className="px-4 py-3 text-xs text-gray-500">{log.device}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs ${log.result === "success" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-500"}`}>
                        {log.result === "success" ? "成功" : "失败"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "operation" && (
          <div className="p-5">
            <div className="flex gap-2 mb-4">
              <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm">
                <option>全部模块</option>
                <option>商品管理</option>
                <option>订单管理</option>
                <option>直播管理</option>
                <option>系统配置</option>
              </select>
              <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm">
                <option>全部操作</option>
                <option>增加</option>
                <option>修改</option>
                <option>删除</option>
                <option>导出</option>
              </select>
            </div>
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">时间</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">操作人</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">模块</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">操作</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">详情</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {opLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-xs text-gray-500">{log.time}</td>
                    <td className="px-4 py-3 text-gray-800">{log.account}</td>
                    <td className="px-4 py-3">
                      <span className="bg-blue-50 text-blue-600 px-2 py-0.5 rounded text-xs">{log.module}</span>
                    </td>
                    <td className="px-4 py-3 text-gray-700">{log.action}</td>
                    <td className="px-4 py-3 text-xs text-gray-500 max-w-xs truncate">{log.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "alert" && (
          <div className="p-5 space-y-3">
            {alerts.map((alert) => (
              <div key={alert.id} className={`border rounded-xl p-4 ${alert.level === "high" ? "border-red-200 bg-red-50" : "border-orange-200 bg-orange-50"}`}>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`px-2 py-0.5 rounded-full text-xs ${alert.level === "high" ? "bg-red-100 text-red-600" : "bg-orange-100 text-orange-600"}`}>
                        {alert.level === "high" ? "高风险" : "中等"}
                      </span>
                      <span className="text-xs text-gray-500">{alert.time}</span>
                    </div>
                    <p className="text-sm text-gray-800">{alert.desc}</p>
                    <p className="text-xs text-gray-500 mt-1">IP: {alert.ip}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="border border-gray-200 px-3 py-1.5 rounded-lg text-xs bg-white hover:bg-gray-50">标记处理</button>
                    <button className="bg-red-500 text-white px-3 py-1.5 rounded-lg text-xs">封禁IP</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
