import { LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const realtimeData = [
  { time: "11:00", viewers: 1800, bandwidth: 3.2 },
  { time: "11:05", viewers: 2100, bandwidth: 3.8 },
  { time: "11:10", viewers: 2400, bandwidth: 4.2 },
  { time: "11:15", viewers: 2151, bandwidth: 3.9 },
  { time: "11:20", viewers: 2300, bandwidth: 4.1 },
  { time: "11:25", viewers: 2500, bandwidth: 4.5 },
  { time: "11:30", viewers: 2350, bandwidth: 4.2 },
];

const hourlyData = [
  { hour: "08:00", pv: 3200, uv: 1200 },
  { hour: "09:00", pv: 5600, uv: 2100 },
  { hour: "10:00", pv: 8900, uv: 3400 },
  { hour: "11:00", pv: 12400, uv: 4800 },
  { hour: "12:00", pv: 9800, uv: 3900 },
  { hour: "13:00", pv: 7200, uv: 2900 },
];

const sourceData = [
  { name: "门店分享", value: 38 },
  { name: "公众号菜单", value: 29 },
  { name: "好友分享", value: 21 },
  { name: "其他", value: 12 },
];

const COLORS = ["#1677ff", "#52c41a", "#faad14", "#ff4d4f"];

export function TrafficMonitor() {
  return (
    <div className="space-y-5">
      {/* Real-time stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { label: "当前在线人数", value: "2,151", unit: "人", status: "normal", color: "text-blue-600" },
          { label: "当前带宽消耗", value: "4.2", unit: "Gbps", status: "warning", color: "text-orange-500" },
          { label: "今日PV", value: "58,400", unit: "", status: "normal", color: "text-gray-800" },
          { label: "今日UV", value: "18,200", unit: "", status: "normal", color: "text-gray-800" },
          { label: "今日估算费用", value: "¥2,340", unit: "", status: "normal", color: "text-green-600" },
        ].map((s) => (
          <div key={s.label} className={`bg-white rounded-xl p-4 shadow-sm ${s.status === "warning" ? "border border-orange-200" : ""}`}>
            <p className="text-xs text-gray-500 mb-1">{s.label}</p>
            <p className={`text-xl ${s.color}`} style={{ fontWeight: 600 }}>
              {s.value}<span className="text-sm ml-0.5 text-gray-400">{s.unit}</span>
            </p>
            {s.status === "warning" && (
              <p className="text-xs text-orange-500 mt-1">⚠ 接近阈值(5Gbps)</p>
            )}
          </div>
        ))}
      </div>

      {/* Real-time chart */}
      <div className="bg-white rounded-xl shadow-sm p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-800">实时在线人数与带宽（5秒刷新）</h3>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs text-green-600">实时数据</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={realtimeData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="time" tick={{ fontSize: 11 }} />
            <YAxis yAxisId="left" tick={{ fontSize: 11 }} />
            <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} />
            <Tooltip />
            <Line yAxisId="left" type="monotone" dataKey="viewers" name="在线人数" stroke="#1677ff" strokeWidth={2} dot={false} />
            <Line yAxisId="right" type="monotone" dataKey="bandwidth" name="带宽(Gbps)" stroke="#ff4d4f" strokeWidth={2} dot={false} strokeDasharray="5 3" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* PV/UV trend */}
        <div className="md:col-span-2 bg-white rounded-xl shadow-sm p-5">
          <h3 className="text-gray-800 mb-4">流量趋势（按小时）</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={hourlyData}>
              <defs>
                <linearGradient id="pvGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1677ff" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#1677ff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="hour" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Area type="monotone" dataKey="pv" name="PV" stroke="#1677ff" fill="url(#pvGrad)" strokeWidth={2} />
              <Area type="monotone" dataKey="uv" name="UV" stroke="#52c41a" fill="none" strokeWidth={1.5} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Source pie */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h3 className="text-gray-800 mb-4">来源渠道分析</h3>
          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Pie data={sourceData} cx="50%" cy="50%" outerRadius={60} dataKey="value" fontSize={10}>
                {sourceData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {sourceData.map((s, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ background: COLORS[i] }} />
                  <span className="text-gray-600">{s.name}</span>
                </div>
                <span className="text-gray-800">{s.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bandwidth alerts config */}
      <div className="bg-white rounded-xl shadow-sm p-5">
        <h3 className="text-gray-800 mb-4">告警配置</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border border-gray-100 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm text-gray-700">带宽超限告警</h4>
              <div className="w-10 h-5 bg-blue-500 rounded-full relative cursor-pointer">
                <div className="absolute top-0.5 right-0.5 w-4 h-4 bg-white rounded-full" />
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-gray-500">阈值:</span>
              <input type="number" defaultValue={5} className="w-20 border border-gray-200 rounded-lg px-2 py-1 text-center focus:outline-none" />
              <span className="text-gray-500">Gbps</span>
            </div>
            <p className="text-xs text-gray-400 mt-2">超过阈值时发送站内通知 + 短信</p>
          </div>
          <div className="border border-gray-100 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm text-gray-700">费用估算单价</h4>
              <span className="text-xs text-blue-500 cursor-pointer">自定义单价</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-gray-500">CDN单价:</span>
              <input type="number" defaultValue={0.28} step={0.01} className="w-24 border border-gray-200 rounded-lg px-2 py-1 text-center focus:outline-none" />
              <span className="text-gray-500">元/GB</span>
            </div>
            <p className="text-xs text-gray-400 mt-2">今日累计流量: 8.36TB · 估算费用: ¥2,340</p>
          </div>
        </div>
      </div>
    </div>
  );
}
