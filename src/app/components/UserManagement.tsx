import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const mockUsers = [
  { id: "U001", name: "张小明", phone: "138****6789", store: "南京路旗舰店", status: "active", tags: ["VIP", "高频"], regTime: "2025-12-01", orders: 28 },
  { id: "U002", name: "李婷婷", phone: "139****4321", store: "徐家汇店", status: "active", tags: ["新用户"], regTime: "2026-05-14", orders: 3 },
  { id: "U003", name: "王浩然", phone: "137****8890", store: "陆家嘴店", status: "disabled", tags: ["黑名单"], regTime: "2025-08-20", orders: 7 },
  { id: "U004", name: "赵依依", phone: "136****2233", store: "南京路旗舰店", status: "active", tags: ["VIP"], regTime: "2025-11-03", orders: 45 },
  { id: "U005", name: "陈大伟", phone: "135****5566", store: "虹桥店", status: "active", tags: [], regTime: "2026-01-18", orders: 12 },
  { id: "U006", name: "刘小雨", phone: "134****7788", store: "浦东新区店", status: "active", tags: ["活跃"], regTime: "2026-03-07", orders: 19 },
  { id: "U007", name: "周建国", phone: "133****9900", store: "未归属", status: "active", tags: [], regTime: "2026-06-01", orders: 1 },
];

const trendData = [
  { month: "1月", value: 890 },
  { month: "2月", value: 720 },
  { month: "3月", value: 1050 },
  { month: "4月", value: 1380 },
  { month: "5月", value: 1230 },
  { month: "6月", value: 1560 },
];

export function UserManagement() {
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState<typeof mockUsers[0] | null>(null);
  const [showTagModal, setShowTagModal] = useState(false);
  const [newTag, setNewTag] = useState("");

  const filtered = mockUsers.filter(
    (u) =>
      u.name.includes(search) ||
      u.phone.includes(search) ||
      u.store.includes(search)
  );

  return (
    <div className="space-y-5">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm text-center">
          <p className="text-2xl text-blue-600" style={{ fontWeight: 600 }}>12,480</p>
          <p className="text-sm text-gray-500 mt-1">总用户数</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm text-center">
          <p className="text-2xl text-green-500" style={{ fontWeight: 600 }}>156</p>
          <p className="text-sm text-gray-500 mt-1">今日新增</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm text-center">
          <p className="text-2xl text-orange-500" style={{ fontWeight: 600 }}>800</p>
          <p className="text-sm text-gray-500 mt-1">今日活跃</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* User table */}
        <div className="md:col-span-2 bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="text-gray-800">用户列表</h3>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="搜索昵称/手机号/门店"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-blue-400"
              />
              <button className="bg-blue-600 text-white px-3 py-1.5 rounded-lg text-sm hover:bg-blue-700">
                批量打标签
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">用户</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">手机号</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">归属门店</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">标签</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">状态</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-xs">
                          {user.name[0]}
                        </div>
                        <span className="text-gray-800">{user.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-500">{user.phone}</td>
                    <td className="px-4 py-3 text-gray-600">{user.store}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1 flex-wrap">
                        {user.tags.map((tag) => (
                          <span key={tag} className={`px-1.5 py-0.5 rounded text-xs ${
                            tag === "VIP" ? "bg-yellow-100 text-yellow-700" :
                            tag === "黑名单" ? "bg-red-100 text-red-600" :
                            "bg-blue-50 text-blue-600"
                          }`}>{tag}</span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs ${user.status === "active" ? "bg-green-100 text-green-600" : "bg-gray-200 text-gray-500"}`}>
                        {user.status === "active" ? "正常" : "禁用"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => setSelectedUser(user)}
                          className="text-blue-500 hover:text-blue-700 text-xs"
                        >
                          详情
                        </button>
                        <button className={`text-xs ${user.status === "active" ? "text-red-400 hover:text-red-600" : "text-green-500 hover:text-green-700"}`}>
                          {user.status === "active" ? "禁用" : "启用"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
            <span>共 {filtered.length} 条记录</span>
            <div className="flex gap-1">
              {[1, 2, 3].map((p) => (
                <button key={p} className={`w-7 h-7 rounded text-xs ${p === 1 ? "bg-blue-600 text-white" : "hover:bg-gray-100"}`}>{p}</button>
              ))}
            </div>
          </div>
        </div>

        {/* User detail / trend */}
        {selectedUser ? (
          <div className="bg-white rounded-xl shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-800">用户详情</h3>
              <button onClick={() => setSelectedUser(null)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-lg">
                {selectedUser.name[0]}
              </div>
              <div>
                <p className="text-gray-800">{selectedUser.name}</p>
                <p className="text-sm text-gray-500">{selectedUser.phone}</p>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-1.5 border-b border-gray-50">
                <span className="text-gray-500">归属门店</span>
                <span className="text-gray-800">{selectedUser.store}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-gray-50">
                <span className="text-gray-500">注册时间</span>
                <span className="text-gray-800">{selectedUser.regTime}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-gray-50">
                <span className="text-gray-500">历史订单</span>
                <span className="text-blue-600">{selectedUser.orders} 单</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-gray-50">
                <span className="text-gray-500">账号状态</span>
                <span className={selectedUser.status === "active" ? "text-green-600" : "text-red-500"}>
                  {selectedUser.status === "active" ? "正常" : "已禁用"}
                </span>
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm text-gray-500 mb-2">标签</p>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {selectedUser.tags.map((tag) => (
                  <span key={tag} className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-xs flex items-center gap-1">
                    {tag} <button className="hover:text-red-400">×</button>
                  </span>
                ))}
              </div>
              <div className="flex gap-1">
                <input
                  type="text"
                  placeholder="添加标签"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  className="flex-1 border border-gray-200 rounded px-2 py-1 text-xs focus:outline-none focus:border-blue-400"
                />
                <button className="bg-blue-600 text-white px-2 py-1 rounded text-xs">添加</button>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <button className="flex-1 py-2 bg-red-50 text-red-500 rounded-lg text-sm hover:bg-red-100">禁用账号</button>
              <button className="flex-1 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">发消息</button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm p-5">
            <h3 className="text-gray-800 mb-4">新增用户趋势</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="value" name="新增用户" fill="#1677ff" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <p className="text-center text-sm text-gray-400 mt-2">点击用户行查看详情</p>
          </div>
        )}
      </div>
    </div>
  );
}
