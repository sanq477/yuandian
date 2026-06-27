import { useState } from "react";

const mockStores = [
  { id: "S001", name: "南京路旗舰店", address: "上海市黄浦区南京东路123号", contact: "021-8888-0001", hours: "09:00-22:00", status: "active", customers: 2340, orders: 1580, admin: "张经理" },
  { id: "S002", name: "徐家汇店", address: "上海市徐汇区天钥桥路456号", contact: "021-8888-0002", hours: "10:00-21:00", status: "active", customers: 1870, orders: 1230, admin: "李经理" },
  { id: "S003", name: "陆家嘴店", address: "上海市浦东新区陆家嘴环路789号", contact: "021-8888-0003", hours: "09:30-21:30", status: "active", customers: 2100, orders: 1450, admin: "王经理" },
  { id: "S004", name: "虹桥店", address: "上海市长宁区虹桥路1号", contact: "021-8888-0004", hours: "10:00-20:00", status: "active", customers: 980, orders: 620, admin: "赵经理" },
  { id: "S005", name: "浦东新区店", address: "上海市浦东新区张江路222号", contact: "021-8888-0005", hours: "10:00-21:00", status: "disabled", customers: 540, orders: 310, admin: "陈经理" },
];

const mockCustomers = [
  { name: "张小明", phone: "138****6789", regTime: "2025-12-01", orders: 28 },
  { name: "赵依依", phone: "136****2233", regTime: "2025-11-03", orders: 45 },
  { name: "孙晓丽", phone: "139****1122", regTime: "2026-01-10", orders: 16 },
  { name: "周建国", phone: "133****9900", regTime: "2026-03-22", orders: 8 },
];

export function StoreManagement() {
  const [activeStore, setActiveStore] = useState<typeof mockStores[0] | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [tab, setTab] = useState<"info" | "customers">("info");

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="搜索门店名称"
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-400"
          />
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 flex items-center gap-1"
        >
          <span>+</span> 新增门店
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Store list */}
        <div className="md:col-span-1 space-y-3">
          {mockStores.map((store) => (
            <div
              key={store.id}
              onClick={() => setActiveStore(store)}
              className={`bg-white rounded-xl p-4 shadow-sm cursor-pointer transition-all ${activeStore?.id === store.id ? "border-2 border-blue-500" : "border-2 border-transparent hover:border-blue-200"}`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-gray-800 text-sm">{store.name}</h4>
                  <p className="text-xs text-gray-500 mt-0.5 truncate">{store.address}</p>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-xs flex-shrink-0 ${store.status === "active" ? "bg-green-100 text-green-600" : "bg-gray-200 text-gray-500"}`}>
                  {store.status === "active" ? "营业中" : "已停用"}
                </span>
              </div>
              <div className="flex gap-4 mt-3 text-xs text-gray-500">
                <span>客户: <strong className="text-gray-700">{store.customers.toLocaleString()}</strong></span>
                <span>订单: <strong className="text-gray-700">{store.orders.toLocaleString()}</strong></span>
              </div>
            </div>
          ))}
        </div>

        {/* Store detail */}
        {activeStore ? (
          <div className="md:col-span-2 bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="border-b border-gray-100 px-5 pt-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-gray-800">{activeStore.name}</h3>
                  <p className="text-sm text-gray-500">{activeStore.id}</p>
                </div>
                <div className="flex gap-2">
                  <button className="border border-gray-200 px-3 py-1.5 rounded-lg text-sm hover:bg-gray-50">编辑</button>
                  <button className={`px-3 py-1.5 rounded-lg text-sm ${activeStore.status === "active" ? "bg-red-50 text-red-500" : "bg-green-50 text-green-600"}`}>
                    {activeStore.status === "active" ? "停用" : "启用"}
                  </button>
                </div>
              </div>
              <div className="flex gap-4">
                {(["info", "customers"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`pb-3 text-sm border-b-2 transition-colors ${tab === t ? "border-blue-500 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"}`}
                  >
                    {t === "info" ? "基本信息" : "门店客户"}
                  </button>
                ))}
              </div>
            </div>

            {tab === "info" ? (
              <div className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <label className="text-gray-500 text-xs">地址</label>
                    <p className="mt-1 text-gray-800">{activeStore.address}</p>
                  </div>
                  <div>
                    <label className="text-gray-500 text-xs">联系电话</label>
                    <p className="mt-1 text-gray-800">{activeStore.contact}</p>
                  </div>
                  <div>
                    <label className="text-gray-500 text-xs">营业时间</label>
                    <p className="mt-1 text-gray-800">{activeStore.hours}</p>
                  </div>
                  <div>
                    <label className="text-gray-500 text-xs">门店管理员</label>
                    <p className="mt-1 text-gray-800">{activeStore.admin}</p>
                  </div>
                </div>

                {/* QR code & share link */}
                <div className="border border-gray-100 rounded-xl p-4 bg-gray-50">
                  <h4 className="text-sm text-gray-700 mb-3">专属分享码</h4>
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 bg-white border border-gray-200 rounded-lg flex items-center justify-center">
                      <div className="grid grid-cols-5 gap-0.5">
                        {Array.from({ length: 25 }).map((_, i) => (
                          <div key={i} className={`w-2 h-2 ${Math.random() > 0.5 ? "bg-gray-800" : "bg-white"}`} />
                        ))}
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 mb-1">专属链接</p>
                      <div className="flex items-center gap-2">
                        <code className="text-xs bg-white border border-gray-200 rounded px-2 py-1 flex-1 truncate">
                          https://shop.example.com/?store={activeStore.id}
                        </code>
                        <button className="text-blue-500 text-xs hover:text-blue-700">复制</button>
                      </div>
                      <p className="text-xs text-gray-400 mt-2">用户通过此链接进入后将自动归属至本门店</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-blue-50 rounded-xl p-3 text-center">
                    <p className="text-xl text-blue-600" style={{ fontWeight: 600 }}>{activeStore.customers.toLocaleString()}</p>
                    <p className="text-xs text-gray-500 mt-1">归属客户总数</p>
                  </div>
                  <div className="bg-green-50 rounded-xl p-3 text-center">
                    <p className="text-xl text-green-600" style={{ fontWeight: 600 }}>{activeStore.orders.toLocaleString()}</p>
                    <p className="text-xs text-gray-500 mt-1">历史订单总数</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-gray-500 text-xs">客户姓名</th>
                      <th className="px-4 py-3 text-left text-gray-500 text-xs">手机号</th>
                      <th className="px-4 py-3 text-left text-gray-500 text-xs">注册时间</th>
                      <th className="px-4 py-3 text-left text-gray-500 text-xs">订单数</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {mockCustomers.map((c, i) => (
                      <tr key={i} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-gray-800">{c.name}</td>
                        <td className="px-4 py-3 text-gray-500">{c.phone}</td>
                        <td className="px-4 py-3 text-gray-500">{c.regTime}</td>
                        <td className="px-4 py-3 text-blue-600">{c.orders}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : (
          <div className="md:col-span-2 bg-white rounded-xl shadow-sm flex items-center justify-center text-gray-400 min-h-48">
            点击左侧门店查看详情
          </div>
        )}
      </div>

      {/* Add store modal */}
      {showAdd && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-800">新增门店</h3>
              <button onClick={() => setShowAdd(false)} className="text-gray-400">✕</button>
            </div>
            <div className="space-y-3">
              {[
                { label: "门店名称", placeholder: "输入门店名称" },
                { label: "门店地址", placeholder: "输入详细地址" },
                { label: "联系电话", placeholder: "021-XXXX-XXXX" },
                { label: "营业时间", placeholder: "如 09:00-21:00" },
                { label: "管理员账号", placeholder: "登录账号" },
                { label: "初始密码", placeholder: "设置登录密码", type: "password" },
              ].map((field) => (
                <div key={field.label}>
                  <label className="text-sm text-gray-600 mb-1 block">{field.label}</label>
                  <input
                    type={field.type || "text"}
                    placeholder={field.placeholder}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-400"
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setShowAdd(false)} className="flex-1 border border-gray-200 py-2 rounded-lg text-sm hover:bg-gray-50">取消</button>
              <button onClick={() => setShowAdd(false)} className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm hover:bg-blue-700">确认创建</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
