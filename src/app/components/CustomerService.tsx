import { useState } from "react";

const mockConversations = [
  { id: "C001", user: "张小明", avatar: "张", lastMsg: "我的订单什么时候发货？", time: "11:23", status: "active", unread: 2 },
  { id: "C002", user: "李婷婷", avatar: "李", lastMsg: "收到了谢谢", time: "10:45", status: "ended", unread: 0 },
  { id: "C003", user: "王浩然", avatar: "王", lastMsg: "这个颜色还有库存吗", time: "10:12", status: "queue", unread: 1 },
  { id: "C004", user: "赵依依", avatar: "赵", lastMsg: "我要退款", time: "09:30", status: "active", unread: 3 },
];

const mockMessages: Record<string, { role: "user" | "agent"; content: string; time: string }[]> = {
  C001: [
    { role: "user", content: "你好，我的订单ORD2026062701什么时候发货？", time: "11:20" },
    { role: "agent", content: "您好！您的订单我们已经在处理配货了，预计今天下午发放核销码，请稍等～", time: "11:21" },
    { role: "user", content: "好的，那我等等，谢谢", time: "11:22" },
    { role: "user", content: "我的订单什么时候发货？", time: "11:23" },
  ],
  C004: [
    { role: "user", content: "我要申请退款，商品不满意", time: "09:25" },
    { role: "agent", content: "非常抱歉给您带来不好的体验，请问是什么原因想退款呢？", time: "09:26" },
    { role: "user", content: "收到的颜色和网上不一样", time: "09:28" },
    { role: "user", content: "我要退款", time: "09:30" },
  ],
};

const agentStats = [
  { name: "王客服", orders: 45, avgResponse: "2.3分钟", satisfaction: "96%" },
  { name: "张客服", orders: 38, avgResponse: "3.1分钟", satisfaction: "91%" },
  { name: "李客服", orders: 52, avgResponse: "1.8分钟", satisfaction: "98%" },
];

type ServiceTab = "workbench" | "history" | "stats" | "accounts";

export function CustomerService() {
  const [tab, setTab] = useState<ServiceTab>("workbench");
  const [activeConv, setActiveConv] = useState<string>("C001");
  const [inputMsg, setInputMsg] = useState("");

  const conversation = mockConversations.find((c) => c.id === activeConv);
  const messages = mockMessages[activeConv] ?? [];

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl shadow-sm">
        <div className="flex border-b border-gray-100 px-5">
          {([["workbench", "客服工作台"], ["history", "会话记录"], ["stats", "绩效统计"], ["accounts", "客服账号"]] as [ServiceTab, string][]).map(([key, label]) => (
            <button key={key} onClick={() => setTab(key)}
              className={`py-4 px-2 mr-6 text-sm border-b-2 transition-colors ${tab === key ? "border-blue-500 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"}`}>
              {label}
            </button>
          ))}
        </div>

        {tab === "workbench" && (
          <div className="flex h-[520px]">
            {/* Conversation list */}
            <div className="w-64 border-r border-gray-100 overflow-y-auto flex-shrink-0">
              <div className="p-3 border-b border-gray-50">
                <div className="flex gap-1 text-xs">
                  {[["queue", "排队(1)", "orange"], ["active", "接待中(2)", "green"], ["ended", "已结束(1)", "gray"]].map(([s, label, c]) => (
                    <span key={s} className={`px-1.5 py-0.5 rounded text-${c}-500 bg-${c}-50`}>{label}</span>
                  ))}
                </div>
              </div>
              {mockConversations.map((conv) => (
                <div key={conv.id} onClick={() => setActiveConv(conv.id)}
                  className={`flex items-center gap-3 p-3 cursor-pointer transition-colors border-b border-gray-50 ${activeConv === conv.id ? "bg-blue-50" : "hover:bg-gray-50"}`}>
                  <div className="relative flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-sm">
                      {conv.avatar}
                    </div>
                    {conv.unread > 0 && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-white text-xs">
                        {conv.unread}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-800 truncate">{conv.user}</span>
                      <span className="text-xs text-gray-400 flex-shrink-0 ml-1">{conv.time}</span>
                    </div>
                    <p className="text-xs text-gray-500 truncate mt-0.5">{conv.lastMsg}</p>
                    <span className={`text-xs mt-0.5 inline-block ${
                      conv.status === "active" ? "text-green-500" :
                      conv.status === "queue" ? "text-orange-500" : "text-gray-400"
                    }`}>
                      {conv.status === "active" ? "接待中" : conv.status === "queue" ? "排队中" : "已结束"}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Chat area */}
            <div className="flex-1 flex flex-col">
              {/* Chat header */}
              <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-sm">
                    {conversation?.avatar}
                  </div>
                  <span className="text-gray-800 text-sm">{conversation?.user}</span>
                </div>
                <div className="flex gap-2">
                  <button className="border border-gray-200 px-3 py-1 rounded-lg text-xs text-gray-600 hover:bg-gray-50">转接</button>
                  <button className="border border-gray-200 px-3 py-1 rounded-lg text-xs text-gray-600 hover:bg-gray-50">结束会话</button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === "agent" ? "flex-row-reverse" : ""} items-end gap-2`}>
                    <div className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs ${msg.role === "agent" ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-600"}`}>
                      {msg.role === "agent" ? "客" : conversation?.avatar}
                    </div>
                    <div className={`max-w-xs px-3 py-2 rounded-xl text-sm ${msg.role === "agent" ? "bg-blue-600 text-white rounded-br-sm" : "bg-white text-gray-800 rounded-bl-sm shadow-sm"}`}>
                      {msg.content}
                      <p className={`text-xs mt-1 ${msg.role === "agent" ? "text-blue-200" : "text-gray-400"}`}>{msg.time}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Input */}
              <div className="p-3 border-t border-gray-100 bg-white">
                <div className="flex gap-2">
                  <button className="text-gray-400 hover:text-gray-600 px-1">🖼</button>
                  <input
                    type="text"
                    value={inputMsg}
                    onChange={(e) => setInputMsg(e.target.value)}
                    placeholder="输入消息..."
                    className="flex-1 bg-gray-100 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                    onKeyDown={(e) => { if (e.key === "Enter") setInputMsg(""); }}
                  />
                  <button onClick={() => setInputMsg("")} className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm hover:bg-blue-700">
                    发送
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "stats" && (
          <div className="p-5">
            <div className="grid grid-cols-3 gap-4">
              {agentStats.map((agent) => (
                <div key={agent.name} className="border border-gray-100 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">{agent.name[0]}</div>
                    <span className="text-gray-800 text-sm">{agent.name}</span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">接单量</span>
                      <span className="text-gray-800">{agent.orders}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">平均响应</span>
                      <span className="text-gray-800">{agent.avgResponse}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">满意度</span>
                      <span className="text-green-600">{agent.satisfaction}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "accounts" && (
          <div className="p-5">
            <div className="flex justify-between mb-4">
              <h4 className="text-sm text-gray-700">客服账号列表</h4>
              <button className="bg-blue-600 text-white px-3 py-1.5 rounded-lg text-sm">+ 新增客服</button>
            </div>
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">客服</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">登录账号</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">在线状态</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {agentStats.map((a) => (
                  <tr key={a.name} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-gray-800">{a.name}</td>
                    <td className="px-4 py-3 text-gray-500">kefu_{a.name[0].toLowerCase()}001</td>
                    <td className="px-4 py-3"><span className="text-green-500 text-xs">● 在线</span></td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button className="text-blue-500 text-xs">编辑</button>
                        <button className="text-orange-400 text-xs">重置密码</button>
                        <button className="text-red-400 text-xs">停用</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "history" && (
          <div className="p-5">
            <div className="flex gap-2 mb-4">
              <input type="text" placeholder="搜索用户或关键词" className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-400" />
              <input type="date" className="border border-gray-200 rounded-lg px-3 py-2 text-sm" />
              <button className="bg-blue-600 text-white px-3 py-2 rounded-lg text-sm">搜索</button>
            </div>
            <div className="space-y-2">
              {mockConversations.filter((c) => c.status === "ended").map((c) => (
                <div key={c.id} className="border border-gray-100 rounded-xl p-3 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-800">{c.user}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{c.lastMsg}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-400">{c.time}</span>
                    <button className="text-blue-500 text-xs">查看详情</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
