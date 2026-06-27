import { useState } from "react";

const roles = [
  { key: "super", name: "超级管理员", desc: "全部模块与数据，不可删除自身", accounts: 1, color: "bg-red-100 text-red-600" },
  { key: "admin", name: "普通管理员", desc: "除系统配置、权限管理外的全部业务模块", accounts: 3, color: "bg-blue-100 text-blue-600" },
  { key: "store", name: "门店管理员", desc: "本门店数据及商品核销相关", accounts: 24, color: "bg-green-100 text-green-600" },
  { key: "service", name: "客服人员", desc: "客服工作台、会话记录、用户基础信息", accounts: 3, color: "bg-purple-100 text-purple-600" },
];

const modules = ["用户管理", "门店管理", "直播管理", "商品管理", "订单管理", "财务管理", "客服功能", "弹幕管理", "安全日志", "流量监控", "权限与角色", "系统配置"];
const actions = ["查看", "新增", "编辑", "删除", "导出"];

const permissions: Record<string, Record<string, boolean[]>> = {
  super: Object.fromEntries(modules.map((m) => [m, [true, true, true, true, true]])),
  admin: Object.fromEntries(modules.map((m, i) => [m, [true, i < 8, i < 8, i < 6, i < 7]])),
  store: Object.fromEntries(modules.map((m, i) => [m, [i < 5, false, i === 4, false, false]])),
  service: Object.fromEntries(modules.map((m, i) => [m, [i === 0 || i === 6, false, false, false, false]])),
};

const accounts = [
  { id: "ACC001", name: "系统管理员", login: "admin_super", role: "super", status: "active", lastLogin: "2026-06-27 11:00" },
  { id: "ACC002", name: "运营总监", login: "admin_ops", role: "admin", status: "active", lastLogin: "2026-06-26 18:30" },
  { id: "ACC003", name: "南京路店长", login: "store_nanking", role: "store", status: "active", lastLogin: "2026-06-27 09:15" },
  { id: "ACC004", name: "客服王", login: "kefu_001", role: "service", status: "active", lastLogin: "2026-06-27 08:58" },
];

type PermTab = "roles" | "matrix" | "accounts";

export function PermissionManagement() {
  const [tab, setTab] = useState<PermTab>("roles");
  const [selectedRole, setSelectedRole] = useState("super");
  const [showAddAccount, setShowAddAccount] = useState(false);

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-xl shadow-sm">
        <div className="flex border-b border-gray-100 px-5">
          {([["roles", "角色管理"], ["matrix", "权限矩阵"], ["accounts", "账号管理"]] as [PermTab, string][]).map(([key, label]) => (
            <button key={key} onClick={() => setTab(key)}
              className={`py-4 px-2 mr-6 text-sm border-b-2 transition-colors ${tab === key ? "border-blue-500 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"}`}>
              {label}
            </button>
          ))}
        </div>

        {tab === "roles" && (
          <div className="p-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {roles.map((role) => (
                <div key={role.key} className="border border-gray-100 rounded-xl p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded-full text-xs ${role.color}`}>{role.name}</span>
                    </div>
                    <button
                      onClick={() => { setSelectedRole(role.key); setTab("matrix"); }}
                      className="text-blue-500 text-xs hover:text-blue-700"
                    >
                      编辑权限
                    </button>
                  </div>
                  <p className="text-sm text-gray-600">{role.desc}</p>
                  <div className="mt-3 flex items-center justify-between text-xs text-gray-400">
                    <span>关联账号: <strong className="text-gray-700">{role.accounts}</strong> 个</span>
                    <span className="text-gray-400">预设角色，不可删除</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "matrix" && (
          <div className="p-5">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-sm text-gray-600">当前角色:</span>
              <div className="flex gap-2">
                {roles.map((r) => (
                  <button key={r.key} onClick={() => setSelectedRole(r.key)}
                    className={`px-3 py-1 rounded-lg text-xs transition-colors ${selectedRole === r.key ? "bg-blue-600 text-white" : `${r.color} border border-transparent`}`}>
                    {r.name}
                  </button>
                ))}
              </div>
              <button className="ml-auto bg-blue-600 text-white px-3 py-1.5 rounded-lg text-sm">保存权限</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-gray-100 rounded-xl overflow-hidden">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-gray-600 text-xs w-32">模块</th>
                    {actions.map((a) => <th key={a} className="px-4 py-3 text-center text-gray-500 text-xs">{a}</th>)}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {modules.map((mod) => (
                    <tr key={mod} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-700 text-xs">{mod}</td>
                      {(permissions[selectedRole][mod] ?? [false, false, false, false, false]).map((checked, i) => (
                        <td key={i} className="px-4 py-3 text-center">
                          <input
                            type="checkbox"
                            defaultChecked={checked}
                            disabled={selectedRole === "super"}
                            className="w-4 h-4 accent-blue-600"
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {selectedRole === "super" && (
              <p className="text-xs text-gray-400 mt-2">超级管理员拥有全部权限，不可修改</p>
            )}
          </div>
        )}

        {tab === "accounts" && (
          <div className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex gap-2">
                <input type="text" placeholder="搜索账号" className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-400" />
                <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm">
                  <option>全部角色</option>
                  {roles.map((r) => <option key={r.key}>{r.name}</option>)}
                </select>
              </div>
              <button onClick={() => setShowAddAccount(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm">+ 新增账号</button>
            </div>
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">账号</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">登录名</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">角色</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">状态</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">最近登录</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {accounts.map((acc) => {
                  const role = roles.find((r) => r.key === acc.role);
                  return (
                    <tr key={acc.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-800">{acc.name}</td>
                      <td className="px-4 py-3 text-gray-500 font-mono text-xs">{acc.login}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs ${role?.color}`}>{role?.name}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-green-600 text-xs">● 启用</span>
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-400">{acc.lastLogin}</td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button className="text-blue-500 text-xs">编辑</button>
                          <button className="text-orange-400 text-xs">重置密码</button>
                          {acc.role !== "super" && <button className="text-red-400 text-xs">禁用</button>}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showAddAccount && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-800">新增账号</h3>
              <button onClick={() => setShowAddAccount(false)} className="text-gray-400">✕</button>
            </div>
            <div className="space-y-3 text-sm">
              {[{ label: "姓名", ph: "输入真实姓名" }, { label: "登录账号", ph: "设置登录用户名" }].map((f) => (
                <div key={f.label}>
                  <label className="text-gray-600 mb-1 block">{f.label}</label>
                  <input type="text" placeholder={f.ph} className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400" />
                </div>
              ))}
              <div>
                <label className="text-gray-600 mb-1 block">初始密码</label>
                <input type="password" placeholder="设置初始密码" className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400" />
              </div>
              <div>
                <label className="text-gray-600 mb-1 block">角色</label>
                <select className="w-full border border-gray-200 rounded-lg px-3 py-2">
                  {roles.filter((r) => r.key !== "super").map((r) => <option key={r.key}>{r.name}</option>)}
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setShowAddAccount(false)} className="flex-1 border border-gray-200 py-2 rounded-lg text-sm">取消</button>
              <button onClick={() => setShowAddAccount(false)} className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm">创建</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
