import { useState } from "react";

const mockRooms = [
  { id: "L001", name: "618大促直播间", cover: "🎪", status: "live", viewers: 1284, maxViewers: 5000, hasCart: true, startTime: "2026-06-27 10:00", sales: 18600, bandwidth: "2.4 Gbps", resolution: "1080P", bitrate: "3000kbps" },
  { id: "L002", name: "美妆专场", cover: "💄", status: "live", viewers: 867, maxViewers: 2000, hasCart: true, startTime: "2026-06-27 14:00", sales: 9200, bandwidth: "1.8 Gbps", resolution: "720P", bitrate: "2000kbps" },
  { id: "L003", name: "服装特卖", cover: "👗", status: "idle", viewers: 0, maxViewers: 3000, hasCart: true, startTime: "2026-06-28 10:00", sales: 0, bandwidth: "0", resolution: "1080P", bitrate: "3000kbps" },
  { id: "L004", name: "食品预售", cover: "🍎", status: "scheduled", viewers: 0, maxViewers: 1000, hasCart: false, startTime: "2026-06-29 20:00", sales: 0, bandwidth: "0", resolution: "720P", bitrate: "1500kbps" },
  { id: "L005", name: "母婴好物", cover: "🍼", status: "ended", viewers: 0, maxViewers: 2000, hasCart: true, startTime: "2026-06-26 15:00", sales: 32400, bandwidth: "0", resolution: "1080P", bitrate: "3000kbps" },
];

const mockLotteries = [
  { id: "LT001", room: "618大促直播间", prize: "iPhone 16 Pro", quantity: 3, baseCount: 50, multiplier: 2, participants: 68, status: "ready", winner: null },
  { id: "LT002", room: "618大促直播间", prize: "AirPods Pro", quantity: 5, baseCount: 100, multiplier: 1.5, participants: 210, status: "drawn", winner: "张****明" },
];

const mockChannels = [
  { id: "CH001", name: "主推流通道-A", pushUrl: "rtmp://push.example.com/live/CH001", pullUrl: "https://pull.example.com/live/CH001.m3u8", status: "online", concurrent: 1200, maxConcurrent: 2000 },
  { id: "CH002", name: "备用通道-B", pushUrl: "rtmp://push.example.com/live/CH002", pullUrl: "https://pull.example.com/live/CH002.m3u8", status: "online", concurrent: 867, maxConcurrent: 2000 },
  { id: "CH003", name: "弹性通道-C", pushUrl: "rtmp://push.example.com/live/CH003", pullUrl: "https://pull.example.com/live/CH003.m3u8", status: "offline", concurrent: 0, maxConcurrent: 2000 },
];

type LiveTab = "rooms" | "channels" | "lottery";

export function LiveManagement() {
  const [tab, setTab] = useState<LiveTab>("rooms");
  const [selectedRoom, setSelectedRoom] = useState<typeof mockRooms[0] | null>(null);
  const [showCreateRoom, setShowCreateRoom] = useState(false);
  const [showLotteryModal, setShowLotteryModal] = useState(false);
  const [showDrawModal, setShowDrawModal] = useState<typeof mockLotteries[0] | null>(null);

  // Lottery state
  const [lotteryForm, setLotteryForm] = useState({ prize: "", quantity: 1, baseCount: 50, multiplier: 2.0, specifiedWinner: "" });
  const [drawResult, setDrawResult] = useState<string[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);

  const handleDraw = (lottery: typeof mockLotteries[0]) => {
    setIsDrawing(true);
    setDrawResult([]);
    const effectivePool = Math.max(lottery.participants, lottery.baseCount);
    const finalPool = Math.round(effectivePool * lottery.multiplier);

    setTimeout(() => {
      const winners = lotteryForm.specifiedWinner
        ? [lotteryForm.specifiedWinner, "李****婷", "王****浩"]
        : ["张****明", "李****婷", "王****浩"];
      setDrawResult(winners.slice(0, lottery.quantity));
      setIsDrawing(false);
    }, 2000);
  };

  return (
    <div className="space-y-5">
      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm">
        <div className="flex border-b border-gray-100 px-5">
          {([["rooms", "直播间管理"], ["channels", "通道管理"], ["lottery", "抽奖管理"]] as [LiveTab, string][]).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`py-4 px-2 mr-6 text-sm border-b-2 transition-colors ${tab === key ? "border-blue-500 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"}`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* ---- ROOMS TAB ---- */}
        {tab === "rooms" && (
          <div className="p-5">
            <div className="flex justify-end mb-4">
              <button onClick={() => setShowCreateRoom(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
                + 创建直播间
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockRooms.map((room) => (
                <div key={room.id} className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${selectedRoom?.id === room.id ? "border-blue-500 bg-blue-50" : "border-gray-100 hover:border-blue-200 bg-white"}`}
                  onClick={() => setSelectedRoom(selectedRoom?.id === room.id ? null : room)}>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-2xl">{room.cover}</div>
                      <div>
                        <h4 className="text-gray-800 text-sm">{room.name}</h4>
                        <p className="text-xs text-gray-500 mt-0.5">{room.id} · {room.startTime}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-xs flex-shrink-0 ${
                      room.status === "live" ? "bg-red-100 text-red-500" :
                      room.status === "scheduled" ? "bg-blue-100 text-blue-500" :
                      room.status === "ended" ? "bg-gray-200 text-gray-500" :
                      "bg-yellow-100 text-yellow-600"
                    }`}>
                      {room.status === "live" ? "● 直播中" : room.status === "scheduled" ? "待开播" : room.status === "ended" ? "已结束" : "未开始"}
                    </span>
                  </div>

                  <div className="flex gap-4 mt-3 text-xs text-gray-500">
                    <span>在线: <strong className="text-gray-700">{room.viewers.toLocaleString()}</strong>/{room.maxViewers.toLocaleString()}</span>
                    <span>挂车: <strong className={room.hasCart ? "text-green-600" : "text-gray-400"}>{room.hasCart ? "是" : "否"}</strong></span>
                    {room.sales > 0 && <span>成交: <strong className="text-green-600">¥{room.sales.toLocaleString()}</strong></span>}
                  </div>

                  {selectedRoom?.id === room.id && (
                    <div className="mt-4 border-t border-blue-200 pt-4 space-y-3">
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="bg-white rounded-lg p-2">
                          <p className="text-gray-400">推流分辨率</p>
                          <p className="text-gray-800 mt-0.5">{room.resolution}</p>
                        </div>
                        <div className="bg-white rounded-lg p-2">
                          <p className="text-gray-400">码率</p>
                          <p className="text-gray-800 mt-0.5">{room.bitrate}</p>
                        </div>
                        <div className="bg-white rounded-lg p-2">
                          <p className="text-gray-400">当前带宽</p>
                          <p className="text-blue-600 mt-0.5">{room.bandwidth}</p>
                        </div>
                        <div className="bg-white rounded-lg p-2">
                          <p className="text-gray-400">人数上限</p>
                          <p className="text-gray-800 mt-0.5">{room.maxViewers.toLocaleString()}</p>
                        </div>
                      </div>

                      {/* Push key */}
                      <div className="bg-gray-800 rounded-lg p-3">
                        <p className="text-gray-400 text-xs mb-1">推流地址（OBS配置）</p>
                        <code className="text-green-400 text-xs break-all">rtmp://push.example.com/live/{room.id}</code>
                        <div className="flex gap-2 mt-2">
                          <button className="text-xs text-blue-400 hover:text-blue-300">复制地址</button>
                          <button className="text-xs text-yellow-400 hover:text-yellow-300">重置密钥</button>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        {room.status === "idle" && <button className="flex-1 bg-red-500 text-white py-1.5 rounded-lg text-xs hover:bg-red-600">开始直播</button>}
                        {room.status === "live" && <button className="flex-1 bg-gray-600 text-white py-1.5 rounded-lg text-xs hover:bg-gray-700">结束直播</button>}
                        <button className="flex-1 border border-gray-300 py-1.5 rounded-lg text-xs hover:bg-gray-50">编辑</button>
                        <button className="px-3 py-1.5 border border-red-200 text-red-500 rounded-lg text-xs hover:bg-red-50">删除</button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ---- CHANNELS TAB ---- */}
        {tab === "channels" && (
          <div className="p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex gap-3">
                <div className="bg-green-50 border border-green-200 rounded-lg px-4 py-2 text-center">
                  <p className="text-lg text-green-600" style={{ fontWeight: 600 }}>2</p>
                  <p className="text-xs text-gray-500">在线通道</p>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-center">
                  <p className="text-lg text-gray-500" style={{ fontWeight: 600 }}>1</p>
                  <p className="text-xs text-gray-500">离线通道</p>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-lg px-4 py-2 text-center">
                  <p className="text-lg text-blue-600" style={{ fontWeight: 600 }}>2067</p>
                  <p className="text-xs text-gray-500">总并发人数</p>
                </div>
              </div>
              <div className="flex gap-2">
                <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600">
                  <option>负载均衡: 按人数</option>
                  <option>负载均衡: 轮询</option>
                </select>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm">+ 新建通道</button>
              </div>
            </div>

            {mockChannels.map((ch) => (
              <div key={ch.id} className="border border-gray-100 rounded-xl p-4 bg-white">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full flex-shrink-0 ${ch.status === "online" ? "bg-green-500" : "bg-gray-400"}`} />
                    <div>
                      <h4 className="text-sm text-gray-800">{ch.name}</h4>
                      <p className="text-xs text-gray-400 mt-0.5">{ch.id}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-600">
                      并发: <strong className={ch.concurrent > ch.maxConcurrent * 0.8 ? "text-orange-500" : "text-gray-800"}>{ch.concurrent.toLocaleString()}</strong>/{ch.maxConcurrent.toLocaleString()}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-xs ${ch.status === "online" ? "bg-green-100 text-green-600" : "bg-gray-200 text-gray-500"}`}>
                      {ch.status === "online" ? "在线" : "离线"}
                    </span>
                    <button className="text-red-400 hover:text-red-600 text-sm">删除</button>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-gray-400 mb-1">推流地址</p>
                    <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-1.5">
                      <code className="text-xs text-gray-700 truncate flex-1">{ch.pushUrl}</code>
                      <button className="text-blue-500 text-xs flex-shrink-0">复制</button>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">拉流地址</p>
                    <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-1.5">
                      <code className="text-xs text-gray-700 truncate flex-1">{ch.pullUrl}</code>
                      <button className="text-blue-500 text-xs flex-shrink-0">复制</button>
                    </div>
                  </div>
                </div>

                {ch.status === "online" && (
                  <div className="mt-2">
                    <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                      <span>并发使用率</span>
                      <span>{Math.round(ch.concurrent / ch.maxConcurrent * 100)}%</span>
                    </div>
                    <div className="h-1.5 bg-gray-100 rounded-full">
                      <div
                        className={`h-1.5 rounded-full ${ch.concurrent / ch.maxConcurrent > 0.8 ? "bg-orange-500" : "bg-blue-500"}`}
                        style={{ width: `${ch.concurrent / ch.maxConcurrent * 100}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* ---- LOTTERY TAB ---- */}
        {tab === "lottery" && (
          <div className="p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-gray-700 text-sm">抽奖活动列表</h4>
              <button onClick={() => setShowLotteryModal(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
                + 创建抽奖
              </button>
            </div>

            {mockLotteries.map((lt) => (
              <div key={lt.id} className="border border-gray-100 rounded-xl p-4 bg-white">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-sm text-gray-800">{lt.prize} × {lt.quantity}</h4>
                    <p className="text-xs text-gray-500 mt-0.5">直播间: {lt.room} · {lt.id}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs ${lt.status === "drawn" ? "bg-green-100 text-green-600" : "bg-yellow-100 text-yellow-600"}`}>
                    {lt.status === "drawn" ? "已开奖" : "待开奖"}
                  </span>
                </div>

                {/* Lottery rules display */}
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <div className="bg-blue-50 rounded-lg p-2.5 text-center">
                    <p className="text-xs text-gray-500">初始人数（基数）</p>
                    <p className="text-base text-blue-600 mt-0.5" style={{ fontWeight: 600 }}>{lt.baseCount}</p>
                    <p className="text-xs text-gray-400 mt-0.5">实际 {lt.participants} 人</p>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-2.5 text-center">
                    <p className="text-xs text-gray-500">进入倍数</p>
                    <p className="text-base text-purple-600 mt-0.5" style={{ fontWeight: 600 }}>×{lt.multiplier}</p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      奖池: {Math.round(Math.max(lt.participants, lt.baseCount) * lt.multiplier)} 位
                    </p>
                  </div>
                  <div className="bg-orange-50 rounded-lg p-2.5 text-center">
                    <p className="text-xs text-gray-500">奖品数量</p>
                    <p className="text-base text-orange-500 mt-0.5" style={{ fontWeight: 600 }}>{lt.quantity} 份</p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {lt.winner ? `中奖: ${lt.winner}等` : "待开奖"}
                    </p>
                  </div>
                </div>

                {lt.status === "ready" && (
                  <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-gray-500">指定中奖人（可选）:</span>
                      <input
                        type="text"
                        placeholder="搜索用户ID或昵称"
                        className="flex-1 border border-gray-200 rounded px-2 py-1 text-xs focus:outline-none focus:border-blue-400"
                        onChange={(e) => setLotteryForm({ ...lotteryForm, specifiedWinner: e.target.value })}
                      />
                    </div>
                    <p className="text-xs text-gray-400 mt-1">指定用户将直接中奖，其余奖品随机分配 · 操作将记录审计日志</p>
                  </div>
                )}

                <div className="flex gap-2 mt-3">
                  {lt.status === "ready" ? (
                    <button onClick={() => setShowDrawModal(lt)} className="flex-1 bg-red-500 text-white py-2 rounded-lg text-sm hover:bg-red-600 flex items-center justify-center gap-1">
                      🎰 开奖
                    </button>
                  ) : (
                    <button className="flex-1 bg-gray-100 text-gray-600 py-2 rounded-lg text-sm">
                      ✓ 中奖名单: {lt.winner}
                    </button>
                  )}
                  <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50">数据</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create room modal */}
      {showCreateRoom && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-800">创建直播间</h3>
              <button onClick={() => setShowCreateRoom(false)} className="text-gray-400">✕</button>
            </div>
            <div className="space-y-3 text-sm">
              <div>
                <label className="text-gray-600 mb-1 block">直播间名称 *</label>
                <input type="text" className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400" placeholder="输入直播间名称" />
              </div>
              <div>
                <label className="text-gray-600 mb-1 block">简介</label>
                <textarea className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400 h-20 resize-none" placeholder="直播间介绍" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-600 mb-1 block">开播时间</label>
                  <input type="datetime-local" className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400" />
                </div>
                <div>
                  <label className="text-gray-600 mb-1 block">人数上限</label>
                  <input type="number" defaultValue={5000} className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-600 mb-1 block">分辨率</label>
                  <select className="w-full border border-gray-200 rounded-lg px-3 py-2">
                    <option>1080P 高清</option>
                    <option>720P 标清</option>
                    <option>480P 流畅</option>
                  </select>
                </div>
                <div>
                  <label className="text-gray-600 mb-1 block">码率</label>
                  <select className="w-full border border-gray-200 rounded-lg px-3 py-2">
                    <option>3000 kbps</option>
                    <option>2000 kbps</option>
                    <option>1500 kbps</option>
                  </select>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <label className="text-gray-600">挂车（商品橱窗）</label>
                <div className="relative inline-block w-10 h-5">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-10 h-5 bg-blue-500 rounded-full peer-checked:bg-blue-500 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-5" />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <label className="text-gray-600">自动录制</label>
                <div className="relative inline-block w-10 h-5">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-10 h-5 bg-gray-300 rounded-full peer-checked:bg-blue-500 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-5" />
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setShowCreateRoom(false)} className="flex-1 border border-gray-200 py-2 rounded-lg text-sm">取消</button>
              <button onClick={() => setShowCreateRoom(false)} className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm hover:bg-blue-700">创建</button>
            </div>
          </div>
        </div>
      )}

      {/* Create lottery modal */}
      {showLotteryModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-800">创建抽奖活动</h3>
              <button onClick={() => setShowLotteryModal(false)} className="text-gray-400">✕</button>
            </div>
            <div className="space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-600 mb-1 block">奖品名称 *</label>
                  <input type="text" placeholder="如: iPhone 16 Pro" className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400" />
                </div>
                <div>
                  <label className="text-gray-600 mb-1 block">奖品数量 *</label>
                  <input type="number" defaultValue={1} className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400" />
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                <h4 className="text-blue-700 mb-3 flex items-center gap-1.5">🎯 抽奖规则配置</h4>
                <div className="space-y-3">
                  <div>
                    <label className="text-gray-700 mb-1 block">① 初始人数（参与基数）</label>
                    <div className="flex items-center gap-2">
                      <input type="number" defaultValue={50} className="w-32 border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:border-blue-400" />
                      <span className="text-gray-500 text-xs">若实际参与人数低于此值，按此基数生成奖池（多余位为虚拟填充位，不会中奖）</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-gray-700 mb-1 block">② 进入倍数（四舍五入）</label>
                    <div className="flex items-center gap-2">
                      <input type="number" defaultValue={2.0} step={0.1} className="w-32 border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:border-blue-400" />
                      <span className="text-gray-500 text-xs">实际/基数（取较大值）× 倍数 = 最终奖池容量（四舍五入）</span>
                    </div>
                    <div className="mt-1.5 text-xs text-blue-600 bg-blue-100 rounded-lg px-3 py-1.5">
                      示例: 实际68人，基数50，倍数2 → 奖池 = max(68, 50) × 2 = 136
                    </div>
                  </div>
                  <div>
                    <label className="text-gray-700 mb-1 block">③ 指定中奖人（可选，需权限）</label>
                    <input type="text" placeholder="搜索用户ID或昵称" className="w-full border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:border-blue-400" />
                    <p className="text-xs text-orange-500 mt-1">⚠ 指定操作将记录审计日志，需有相应管理员权限</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setShowLotteryModal(false)} className="flex-1 border border-gray-200 py-2 rounded-lg text-sm">取消</button>
              <button onClick={() => setShowLotteryModal(false)} className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm hover:bg-blue-700">创建活动</button>
            </div>
          </div>
        </div>
      )}

      {/* Draw modal */}
      {showDrawModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl text-center">
            <h3 className="text-gray-800 mb-2">开奖确认</h3>
            <p className="text-gray-500 text-sm mb-4">奖品: {showDrawModal.prize} × {showDrawModal.quantity}</p>

            <div className="bg-gray-50 rounded-xl p-4 text-left space-y-2 mb-4 text-sm">
              <p className="text-gray-600">实际参与: <strong>{showDrawModal.participants}</strong> 人</p>
              <p className="text-gray-600">初始基数: <strong>{showDrawModal.baseCount}</strong> 人</p>
              <p className="text-gray-600">进入倍数: <strong>×{showDrawModal.multiplier}</strong></p>
              <p className="text-blue-600">最终奖池: <strong>{Math.round(Math.max(showDrawModal.participants, showDrawModal.baseCount) * showDrawModal.multiplier)}</strong> 位</p>
              {lotteryForm.specifiedWinner && (
                <p className="text-orange-500">指定中奖人: <strong>{lotteryForm.specifiedWinner}</strong></p>
              )}
            </div>

            {isDrawing ? (
              <div className="py-8">
                <div className="text-4xl animate-bounce mb-3">🎰</div>
                <p className="text-gray-500 text-sm">抽奖中...</p>
              </div>
            ) : drawResult.length > 0 ? (
              <div className="py-4">
                <p className="text-green-600 mb-3">🎉 开奖完成！</p>
                <div className="space-y-2">
                  {drawResult.map((winner, i) => (
                    <div key={i} className="bg-yellow-50 border border-yellow-200 rounded-lg px-4 py-2 text-sm text-gray-800">
                      第 {i + 1} 名: {winner}
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="flex gap-3 mt-4">
              <button onClick={() => { setShowDrawModal(null); setDrawResult([]); }} className="flex-1 border border-gray-200 py-2 rounded-lg text-sm">
                {drawResult.length > 0 ? "关闭" : "取消"}
              </button>
              {drawResult.length === 0 && (
                <button onClick={() => handleDraw(showDrawModal)} className="flex-1 bg-red-500 text-white py-2 rounded-lg text-sm hover:bg-red-600">
                  确认开奖
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
