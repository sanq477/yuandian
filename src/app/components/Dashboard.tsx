import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const revenueData = [
  { day: "6/21", revenue: 12400, orders: 89 },
  { day: "6/22", revenue: 18600, orders: 134 },
  { day: "6/23", revenue: 15200, orders: 112 },
  { day: "6/24", revenue: 22800, orders: 167 },
  { day: "6/25", revenue: 19500, orders: 143 },
  { day: "6/26", revenue: 28400, orders: 198 },
  { day: "6/27", revenue: 24600, orders: 176 },
];

const userTrendData = [
  { day: "6/21", new: 120, active: 680 },
  { day: "6/22", new: 145, active: 720 },
  { day: "6/23", new: 98, active: 690 },
  { day: "6/24", new: 167, active: 780 },
  { day: "6/25", new: 134, active: 760 },
  { day: "6/26", new: 189, active: 830 },
  { day: "6/27", new: 156, active: 800 },
];

const sourceData = [
  { name: "门店分享链接", value: 38 },
  { name: "公众号菜单", value: 29 },
  { name: "好友分享", value: 21 },
  { name: "其他渠道", value: 12 },
];

const COLORS = ["#1677ff", "#52c41a", "#faad14", "#ff4d4f"];

const liveRooms = [
  { name: "618大促直播间", status: "live", viewers: 1284, sales: 18600 },
  { name: "美妆专场", status: "live", viewers: 867, sales: 9200 },
  { name: "服装特卖", status: "idle", viewers: 0, sales: 0 },
  { name: "食品预售", status: "scheduled", viewers: 0, sales: 0 },
];

function StatCard({ label, value, sub, trend, color }: { label: string; value: string; sub?: string; trend?: string; color?: string }) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 mb-1">{label}</p>
          <p className="text-2xl text-gray-900" style={{ fontWeight: 600 }}>{value}</p>
          {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
        </div>
        {trend && (
          <span className={`text-xs px-2 py-1 rounded-full ${trend.startsWith("+") ? "bg-green-50 text-green-600" : "bg-red-50 text-red-500"}`}>
            {trend}
          </span>
        )}
      </div>
    </div>
  );
}

export function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="今日营收" value="¥24,600" sub="较昨日" trend="+8.5%" />
        <StatCard label="今日订单" value="176" sub="较昨日" trend="+5.4%" />
        <StatCard label="活跃用户" value="800" sub="7日均值: 780" trend="+2.6%" />
        <StatCard label="直播在线人数" value="2,151" sub="共2个直播中" trend="+12.3%" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard label="总用户数" value="12,480" sub="本月新增: 1,230" />
        <StatCard label="门店数量" value="24" sub="启用: 22 / 停用: 2" />
        <StatCard label="在售商品" value="386" sub="下架: 42" />
        <StatCard label="待处理订单" value="18" sub="退款审核: 3" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Revenue trend */}
        <div className="md:col-span-2 bg-white rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-800">近7日营收趋势</h3>
            <div className="flex gap-3 text-xs text-gray-500">
              <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-blue-500 inline-block"></span>营收(元)</span>
              <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-green-400 inline-block"></span>订单量</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1677ff" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#1677ff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Area type="monotone" dataKey="revenue" stroke="#1677ff" fill="url(#revGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Traffic source */}
        <div className="bg-white rounded-xl p-5 shadow-sm">
          <h3 className="text-gray-800 mb-4">流量来源分布</h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={sourceData} cx="50%" cy="50%" outerRadius={65} dataKey="value" label={({ name, value }) => `${value}%`} labelLine={false} fontSize={10}>
                {sourceData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1 mt-2">
            {sourceData.map((item, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ background: COLORS[i] }} />
                  <span className="text-gray-600">{item.name}</span>
                </div>
                <span className="text-gray-800">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* User trend + Live rooms */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 bg-white rounded-xl p-5 shadow-sm">
          <h3 className="text-gray-800 mb-4">用户趋势（近7日）</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={userTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="new" name="新增用户" fill="#52c41a" radius={[3, 3, 0, 0]} />
              <Bar dataKey="active" name="活跃用户" fill="#1677ff" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Live rooms status */}
        <div className="bg-white rounded-xl p-5 shadow-sm">
          <h3 className="text-gray-800 mb-4">直播间状态</h3>
          <div className="space-y-3">
            {liveRooms.map((room, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                <div>
                  <div className="text-sm text-gray-800 truncate max-w-[120px]">{room.name}</div>
                  <div className="text-xs text-gray-500 mt-0.5">
                    {room.status === "live" ? `${room.viewers} 人在线` : room.status === "scheduled" ? "即将开播" : "未开播"}
                  </div>
                </div>
                <div className="text-right">
                  <span className={`inline-block px-2 py-0.5 rounded-full text-xs ${
                    room.status === "live" ? "bg-red-100 text-red-500" :
                    room.status === "scheduled" ? "bg-blue-100 text-blue-500" :
                    "bg-gray-200 text-gray-500"
                  }`}>
                    {room.status === "live" ? "● 直播中" : room.status === "scheduled" ? "即将开始" : "未开始"}
                  </span>
                  {room.sales > 0 && (
                    <div className="text-xs text-green-600 mt-0.5">¥{room.sales.toLocaleString()}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
