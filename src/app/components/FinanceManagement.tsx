import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useState } from "react";

const revenueData = [
  { date: "6/21", revenue: 12400, orders: 89, refund: 800 },
  { date: "6/22", revenue: 18600, orders: 134, refund: 1200 },
  { date: "6/23", revenue: 15200, orders: 112, refund: 600 },
  { date: "6/24", revenue: 22800, orders: 167, refund: 1500 },
  { date: "6/25", revenue: 19500, orders: 143, refund: 900 },
  { date: "6/26", revenue: 28400, orders: 198, refund: 2100 },
  { date: "6/27", revenue: 24600, orders: 176, refund: 1000 },
];

const storeRevenue = [
  { store: "南京路", amount: 68400 },
  { store: "徐家汇", amount: 45200 },
  { store: "陆家嘴", amount: 52800 },
  { store: "虹桥", amount: 28600 },
  { store: "浦东", amount: 19400 },
];

const transactions = [
  { id: "TXN001", time: "2026-06-27 11:23", order: "ORD2026062701", store: "南京路旗舰店", amount: 299, method: "微信支付", type: "收款" },
  { id: "TXN002", time: "2026-06-27 10:45", order: "ORD2026062702", store: "徐家汇店", amount: 128, method: "微信支付", type: "收款" },
  { id: "TXN003", time: "2026-06-27 09:30", order: "ORD2026062703", store: "陆家嘴店", amount: -399, method: "原路退款", type: "退款" },
  { id: "TXN004", time: "2026-06-26 18:20", order: "ORD2026062604", store: "虹桥店", amount: 89, method: "微信支付", type: "收款" },
];

const withdrawals = [
  { store: "南京路旗舰店", amount: 20000, status: "pending", time: "2026-06-25" },
  { store: "陆家嘴店", amount: 15000, status: "approved", time: "2026-06-20" },
  { store: "徐家汇店", amount: 12000, status: "approved", time: "2026-06-15" },
];

type FinTab = "overview" | "transactions" | "withdraw" | "settlement";

export function FinanceManagement() {
  const [tab, setTab] = useState<FinTab>("overview");
  const [period, setPeriod] = useState<"day" | "week" | "month">("week");

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-xl shadow-sm">
        <div className="flex border-b border-gray-100 px-5">
          {([["overview", "营收概览"], ["transactions", "交易流水"], ["withdraw", "提现管理"], ["settlement", "门店结算"]] as [FinTab, string][]).map(([key, label]) => (
            <button key={key} onClick={() => setTab(key)}
              className={`py-4 px-2 mr-6 text-sm border-b-2 transition-colors ${tab === key ? "border-blue-500 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"}`}>
              {label}
            </button>
          ))}
        </div>

        {tab === "overview" && (
          <div className="p-5 space-y-5">
            <div className="grid grid-cols-4 gap-4">
              {[
                { label: "本月总营收", value: "¥186,400", trend: "+12.3%" },
                { label: "本月订单量", value: "1,892", trend: "+8.6%" },
                { label: "本月退款", value: "¥8,100", trend: "-2.1%" },
                { label: "净收入", value: "¥178,300", trend: "+13.0%" },
              ].map((s) => (
                <div key={s.label} className="bg-gray-50 rounded-xl p-4">
                  <p className="text-sm text-gray-500">{s.label}</p>
                  <p className="text-xl text-gray-900 mt-1" style={{ fontWeight: 600 }}>{s.value}</p>
                  <p className={`text-xs mt-1 ${s.trend.startsWith("+") ? "text-green-500" : "text-red-500"}`}>{s.trend} 较上月</p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <h4 className="text-sm text-gray-700">营收趋势</h4>
              <div className="flex gap-1">
                {(["day", "week", "month"] as const).map((p) => (
                  <button key={p} onClick={() => setPeriod(p)}
                    className={`px-3 py-1 rounded-lg text-xs ${period === p ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600"}`}>
                    {p === "day" ? "日" : p === "week" ? "周" : "月"}
                  </button>
                ))}
              </div>
            </div>

            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="finGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1677ff" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#1677ff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" name="营收(元)" stroke="#1677ff" fill="url(#finGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="refund" name="退款(元)" stroke="#ff4d4f" fill="none" strokeWidth={1.5} strokeDasharray="4 2" />
              </AreaChart>
            </ResponsiveContainer>

            <div>
              <h4 className="text-sm text-gray-700 mb-3">门店营收排行（本月）</h4>
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={storeRevenue} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 11 }} />
                  <YAxis dataKey="store" type="category" tick={{ fontSize: 11 }} width={55} />
                  <Tooltip />
                  <Bar dataKey="amount" name="营收(元)" fill="#52c41a" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {tab === "transactions" && (
          <div className="p-5">
            <div className="flex gap-2 mb-4">
              <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm">
                <option>全部门店</option>
                <option>南京路旗舰店</option>
                <option>徐家汇店</option>
              </select>
              <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm">
                <option>全部类型</option>
                <option>收款</option>
                <option>退款</option>
              </select>
              <button className="ml-auto border border-gray-200 px-3 py-2 rounded-lg text-sm hover:bg-gray-50">导出Excel</button>
            </div>
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">时间</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">流水号</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">订单号</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">门店</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">金额</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">方式</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {transactions.map((t) => (
                  <tr key={t.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-xs text-gray-500">{t.time}</td>
                    <td className="px-4 py-3 text-xs text-blue-500">{t.id}</td>
                    <td className="px-4 py-3 text-xs text-gray-600">{t.order}</td>
                    <td className="px-4 py-3 text-xs text-gray-600">{t.store}</td>
                    <td className={`px-4 py-3 text-sm ${t.amount < 0 ? "text-red-500" : "text-green-600"}`} style={{ fontWeight: 500 }}>
                      {t.amount > 0 ? "+" : ""}¥{Math.abs(t.amount)}
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-500">{t.method}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "withdraw" && (
          <div className="p-5 space-y-3">
            {withdrawals.map((w, i) => (
              <div key={i} className="flex items-center justify-between border border-gray-100 rounded-xl p-4">
                <div>
                  <p className="text-sm text-gray-800">{w.store}</p>
                  <p className="text-xs text-gray-400 mt-0.5">申请时间: {w.time}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-gray-800" style={{ fontWeight: 600 }}>¥{w.amount.toLocaleString()}</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${w.status === "pending" ? "bg-orange-100 text-orange-500" : "bg-green-100 text-green-600"}`}>
                    {w.status === "pending" ? "待审核" : "已通过"}
                  </span>
                  {w.status === "pending" && (
                    <div className="flex gap-2">
                      <button className="bg-green-600 text-white px-3 py-1.5 rounded-lg text-xs">通过</button>
                      <button className="bg-red-50 text-red-500 px-3 py-1.5 rounded-lg text-xs">驳回</button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "settlement" && (
          <div className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex gap-2">
                <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm">
                  <option>2026年6月</option>
                  <option>2026年5月</option>
                </select>
                <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm">
                  <option>全部门店</option>
                </select>
              </div>
              <button className="border border-gray-200 px-3 py-2 rounded-lg text-sm">导出结算单</button>
            </div>
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">门店</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">订单总额</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">退款</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">佣金(10%)</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">实结金额</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {storeRevenue.map((s) => (
                  <tr key={s.store} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-gray-800">{s.store}店</td>
                    <td className="px-4 py-3 text-gray-700">¥{s.amount.toLocaleString()}</td>
                    <td className="px-4 py-3 text-red-500">-¥{Math.round(s.amount * 0.03).toLocaleString()}</td>
                    <td className="px-4 py-3 text-orange-500">-¥{Math.round(s.amount * 0.1).toLocaleString()}</td>
                    <td className="px-4 py-3 text-green-600" style={{ fontWeight: 500 }}>
                      ¥{Math.round(s.amount * 0.87).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
