import { useState } from "react";

const mockOrders = [
  { id: "ORD2026062701", user: "张小明", product: "限量版国潮连衣裙", store: "南京路旗舰店", amount: 299, status: "paid", time: "2026-06-27 10:23", verifyCode: "VF2A9K3B", shipped: false },
  { id: "ORD2026062702", user: "李婷婷", product: "补水保湿面膜套装", store: "徐家汇店", amount: 128, status: "shipped", time: "2026-06-27 09:15", verifyCode: "RK7M4PQX", shipped: true },
  { id: "ORD2026062703", user: "赵依依", product: "运动跑步鞋", store: "陆家嘴店", amount: 399, status: "refund_pending", time: "2026-06-26 18:40", verifyCode: null, shipped: false },
  { id: "ORD2026062704", user: "陈大伟", product: "婴儿纯棉连体衣", store: "虹桥店", amount: 89, status: "completed", time: "2026-06-26 16:10", verifyCode: "TN5H8WZE", shipped: true },
  { id: "ORD2026062705", user: "王浩然", product: "智能保温杯", store: "陆家嘴店", amount: 189, status: "paid", time: "2026-06-27 11:05", verifyCode: null, shipped: false },
  { id: "ORD2026062706", user: "刘小雨", product: "有机坚果礼盒", store: "南京路旗舰店", amount: 168, status: "refund_approved", time: "2026-06-26 12:30", verifyCode: null, shipped: false },
];

const statusMap: Record<string, { label: string; color: string }> = {
  paid: { label: "待发货", color: "bg-blue-100 text-blue-600" },
  shipped: { label: "已发货", color: "bg-purple-100 text-purple-600" },
  completed: { label: "已完成", color: "bg-green-100 text-green-600" },
  refund_pending: { label: "退款审核中", color: "bg-orange-100 text-orange-500" },
  refund_approved: { label: "已退款", color: "bg-gray-200 text-gray-500" },
};

export function OrderManagement() {
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState<typeof mockOrders[0] | null>(null);
  const [showRefundModal, setShowRefundModal] = useState<typeof mockOrders[0] | null>(null);
  const [showDistribute, setShowDistribute] = useState(false);

  const filtered = statusFilter === "all" ? mockOrders : mockOrders.filter((o) => o.status === statusFilter);

  return (
    <div className="space-y-5">
      {/* Stats */}
      <div className="grid grid-cols-5 gap-3">
        {[
          { label: "今日订单", value: "176", color: "text-blue-600" },
          { label: "待发货", value: "18", color: "text-orange-500" },
          { label: "退款审核", value: "3", color: "text-red-500" },
          { label: "今日营收", value: "¥24,600", color: "text-green-600" },
          { label: "本月营收", value: "¥186,400", color: "text-purple-600" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl p-3 shadow-sm text-center">
            <p className={`text-xl ${s.color}`} style={{ fontWeight: 600 }}>{s.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Order list */}
        <div className="md:col-span-2 bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex gap-1">
                {[["all", "全部"], ["paid", "待发货"], ["shipped", "已发货"], ["refund_pending", "退款审核"]].map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setStatusFilter(key)}
                    className={`px-3 py-1.5 rounded-lg text-xs transition-colors ${statusFilter === key ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <button onClick={() => setShowDistribute(true)} className="border border-gray-200 px-3 py-1.5 rounded-lg text-xs text-gray-600 hover:bg-gray-50">配货单</button>
                <button className="border border-gray-200 px-3 py-1.5 rounded-lg text-xs text-gray-600 hover:bg-gray-50">导出Excel</button>
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">订单号</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">用户</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">门店</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">金额</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">状态</th>
                  <th className="px-4 py-3 text-left text-gray-500 text-xs">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => setSelectedOrder(order)}>
                    <td className="px-4 py-3">
                      <p className="text-blue-500 text-xs">{order.id}</p>
                      <p className="text-gray-400 text-xs mt-0.5">{order.time}</p>
                    </td>
                    <td className="px-4 py-3 text-gray-800">{order.user}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{order.store}</td>
                    <td className="px-4 py-3 text-gray-800">¥{order.amount}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs ${statusMap[order.status].color}`}>
                        {statusMap[order.status].label}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                        {order.status === "paid" && (
                          <button className="text-blue-500 text-xs hover:text-blue-700">发货</button>
                        )}
                        {order.status === "refund_pending" && (
                          <>
                            <button onClick={() => setShowRefundModal(order)} className="text-green-500 text-xs">通过退款</button>
                            <button className="text-red-400 text-xs">驳回</button>
                          </>
                        )}
                        <button onClick={() => setSelectedOrder(order)} className="text-gray-400 text-xs">详情</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Order detail */}
        {selectedOrder ? (
          <div className="bg-white rounded-xl shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-800 text-sm">订单详情</h3>
              <button onClick={() => setSelectedOrder(null)} className="text-gray-400">✕</button>
            </div>
            <div className="space-y-3 text-sm">
              <div className="bg-blue-50 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1">订单号</p>
                <p className="text-blue-600 text-xs">{selectedOrder.id}</p>
              </div>
              {[
                { label: "购买用户", value: selectedOrder.user },
                { label: "商品", value: selectedOrder.product },
                { label: "归属门店", value: selectedOrder.store },
                { label: "支付金额", value: `¥${selectedOrder.amount}` },
                { label: "下单时间", value: selectedOrder.time },
              ].map((item) => (
                <div key={item.label} className="flex justify-between border-b border-gray-50 pb-2">
                  <span className="text-gray-500">{item.label}</span>
                  <span className="text-gray-800">{item.value}</span>
                </div>
              ))}
              <div className="flex justify-between border-b border-gray-50 pb-2">
                <span className="text-gray-500">订单状态</span>
                <span className={statusMap[selectedOrder.status].color.split(" ")[1]}>
                  {statusMap[selectedOrder.status].label}
                </span>
              </div>
              {selectedOrder.verifyCode && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-3">
                  <p className="text-xs text-gray-500 mb-1">核销码</p>
                  <p className="text-green-600 text-lg tracking-widest" style={{ fontWeight: 600 }}>{selectedOrder.verifyCode}</p>
                  <p className="text-xs text-gray-400 mt-1">已推送用户微信</p>
                </div>
              )}
              {selectedOrder.status === "paid" && (
                <button className="w-full bg-blue-600 text-white py-2 rounded-xl text-sm hover:bg-blue-700">
                  发放核销码（发货）
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm flex items-center justify-center text-gray-400 text-sm min-h-48">
            点击订单查看详情
          </div>
        )}
      </div>

      {/* Refund modal */}
      {showRefundModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl">
            <h3 className="text-gray-800 mb-3">退款审核</h3>
            <p className="text-sm text-gray-600 mb-4">
              确认通过用户 <strong>{showRefundModal.user}</strong> 的退款申请？<br />
              退款金额 <strong className="text-green-600">¥{showRefundModal.amount}</strong>，将原路退回微信支付。
            </p>
            <div className="flex gap-3">
              <button onClick={() => setShowRefundModal(null)} className="flex-1 border border-gray-200 py-2 rounded-lg text-sm">取消</button>
              <button onClick={() => setShowRefundModal(null)} className="flex-1 bg-green-600 text-white py-2 rounded-lg text-sm">确认退款</button>
            </div>
          </div>
        </div>
      )}

      {/* Distribute modal */}
      {showDistribute && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-800">配货单生成</h3>
              <button onClick={() => setShowDistribute(false)} className="text-gray-400">✕</button>
            </div>
            <p className="text-sm text-gray-500 mb-4">按门店汇总待发货订单，生成配货清单</p>
            {["南京路旗舰店", "徐家汇店", "陆家嘴店"].map((store) => (
              <div key={store} className="flex items-center gap-3 p-3 border border-gray-100 rounded-xl mb-2">
                <input type="checkbox" defaultChecked className="w-4 h-4" />
                <div className="flex-1">
                  <p className="text-sm text-gray-800">{store}</p>
                  <p className="text-xs text-gray-400 mt-0.5">待配货: 3 单 · ¥586</p>
                </div>
              </div>
            ))}
            <div className="flex gap-3 mt-4">
              <button onClick={() => setShowDistribute(false)} className="flex-1 border border-gray-200 py-2 rounded-lg text-sm">取消</button>
              <button onClick={() => setShowDistribute(false)} className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm">生成配货单并打印</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
