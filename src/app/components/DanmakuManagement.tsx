import { useState } from "react";

const mockDanmaku = [
  { id: "D001", user: "张小明", content: "主播好棒！！", time: "11:23:45", room: "618大促直播间", status: "normal" },
  { id: "D002", user: "匿名用户88", content: "这个价格也太贵了吧", time: "11:23:12", room: "618大促直播间", status: "normal" },
  { id: "D003", user: "李婷婷", content: "【已屏蔽内容】", time: "11:22:55", room: "美妆专场", status: "blocked" },
  { id: "D004", user: "王浩然", content: "链接发一下", time: "11:22:30", room: "618大促直播间", status: "normal" },
  { id: "D005", user: "赵依依", content: "买了买了！", time: "11:21:58", room: "美妆专场", status: "normal" },
  { id: "D006", user: "屏蔽用户99", content: "【违规内容已屏蔽】", time: "11:21:10", room: "618大促直播间", status: "blocked" },
];

const keywords = ["广告", "刷单", "代购", "私聊", "联系方式"];

export function DanmakuManagement() {
  const [danmakuEnabled, setDanmakuEnabled] = useState(true);
  const [newKeyword, setNewKeyword] = useState("");
  const [kwList, setKwList] = useState(keywords);
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? mockDanmaku : mockDanmaku.filter((d) => d.status === filter);

  const addKeyword = () => {
    if (newKeyword.trim() && !kwList.includes(newKeyword.trim())) {
      setKwList([...kwList, newKeyword.trim()]);
      setNewKeyword("");
    }
  };

  return (
    <div className="space-y-5">
      {/* Control panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Global switch */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h3 className="text-gray-800 mb-4">弹幕开关</h3>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-700">全局弹幕</p>
              <p className="text-xs text-gray-400 mt-0.5">{danmakuEnabled ? "用户可正常发送弹幕" : "弹幕发送按钮已置灰"}</p>
            </div>
            <button
              onClick={() => setDanmakuEnabled(!danmakuEnabled)}
              className={`w-12 h-6 rounded-full transition-colors relative ${danmakuEnabled ? "bg-blue-600" : "bg-gray-300"}`}
            >
              <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${danmakuEnabled ? "left-6" : "left-0.5"}`} />
            </button>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-2 gap-3 text-center text-sm">
            <div>
              <p className="text-xl text-blue-600" style={{ fontWeight: 600 }}>1,284</p>
              <p className="text-xs text-gray-400">今日弹幕总量</p>
            </div>
            <div>
              <p className="text-xl text-red-500" style={{ fontWeight: 600 }}>23</p>
              <p className="text-xs text-gray-400">今日屏蔽数</p>
            </div>
          </div>
        </div>

        {/* Keyword filter */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h3 className="text-gray-800 mb-4">关键词黑名单</h3>
          <div className="flex flex-wrap gap-1.5 mb-3">
            {kwList.map((kw) => (
              <span key={kw} className="flex items-center gap-1 px-2 py-0.5 bg-red-50 text-red-500 rounded-full text-xs">
                {kw}
                <button onClick={() => setKwList(kwList.filter((k) => k !== kw))} className="hover:text-red-700">×</button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={newKeyword}
              onChange={(e) => setNewKeyword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addKeyword()}
              placeholder="添加关键词"
              className="flex-1 border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-blue-400"
            />
            <button onClick={addKeyword} className="bg-blue-600 text-white px-3 py-1.5 rounded-lg text-sm">添加</button>
          </div>
          <p className="text-xs text-gray-400 mt-2">包含黑名单关键词的弹幕将自动屏蔽，不写入数据库</p>
        </div>

        {/* Stats */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h3 className="text-gray-800 mb-4">直播间弹幕量</h3>
          <div className="space-y-3">
            {[
              { name: "618大促直播间", count: 892, max: 1200 },
              { name: "美妆专场", count: 392, max: 1200 },
            ].map((r) => (
              <div key={r.name}>
                <div className="flex justify-between text-xs text-gray-600 mb-1">
                  <span>{r.name}</span>
                  <span>{r.count}</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full">
                  <div className="h-2 bg-blue-500 rounded-full" style={{ width: `${r.count / r.max * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Danmaku history */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-gray-800">弹幕历史记录</h3>
          <div className="flex gap-2">
            <select className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm" onChange={(e) => setFilter(e.target.value)}>
              <option value="all">全部状态</option>
              <option value="normal">正常</option>
              <option value="blocked">已屏蔽</option>
            </select>
            <select className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm">
              <option>全部直播间</option>
              <option>618大促直播间</option>
              <option>美妆专场</option>
            </select>
            <input type="text" placeholder="搜索用户" className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-blue-400" />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-gray-500 text-xs">时间</th>
                <th className="px-4 py-3 text-left text-gray-500 text-xs">用户</th>
                <th className="px-4 py-3 text-left text-gray-500 text-xs">内容</th>
                <th className="px-4 py-3 text-left text-gray-500 text-xs">直播间</th>
                <th className="px-4 py-3 text-left text-gray-500 text-xs">状态</th>
                <th className="px-4 py-3 text-left text-gray-500 text-xs">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((d) => (
                <tr key={d.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-xs text-gray-400">{d.time}</td>
                  <td className="px-4 py-3 text-gray-700">{d.user}</td>
                  <td className="px-4 py-3">
                    <span className={d.status === "blocked" ? "text-gray-400 italic" : "text-gray-800"}>{d.content}</span>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-500">{d.room}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs ${d.status === "normal" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-500"}`}>
                      {d.status === "normal" ? "正常" : "已屏蔽"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {d.status === "normal" && (
                      <div className="flex gap-2">
                        <button className="text-red-400 text-xs hover:text-red-600">删除</button>
                        <button className="text-orange-400 text-xs hover:text-orange-600">禁言</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
