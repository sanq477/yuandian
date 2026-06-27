import { useState } from "react";

const mockProducts = [
  { id: "P001", name: "限量版国潮连衣裙", category: "女装", price: 299, stock: 145, sales: 892, status: "on", img: "👗" },
  { id: "P002", name: "补水保湿面膜套装", category: "美妆", price: 128, stock: 532, sales: 2341, status: "on", img: "🧴" },
  { id: "P003", name: "有机坚果礼盒", category: "食品", price: 168, stock: 0, sales: 450, status: "off", img: "🥜" },
  { id: "P004", name: "婴儿纯棉连体衣", category: "母婴", price: 89, stock: 267, sales: 678, status: "on", img: "👶" },
  { id: "P005", name: "运动跑步鞋", category: "运动", price: 399, stock: 88, sales: 234, status: "on", img: "👟" },
  { id: "P006", name: "智能保温杯", category: "家居", price: 189, stock: 0, sales: 156, status: "off", img: "☕" },
];

const categories = ["全部", "女装", "美妆", "食品", "母婴", "运动", "家居"];

export function ProductManagement() {
  const [selectedCategory, setSelectedCategory] = useState("全部");
  const [showEdit, setShowEdit] = useState<typeof mockProducts[0] | null>(null);
  const [showVerify, setShowVerify] = useState(false);

  const filtered = selectedCategory === "全部" ? mockProducts : mockProducts.filter((p) => p.category === selectedCategory);

  return (
    <div className="space-y-5">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "在售商品", value: "386", color: "text-blue-600" },
          { label: "已下架", value: "42", color: "text-gray-500" },
          { label: "库存预警", value: "8", color: "text-orange-500" },
          { label: "今日成交", value: "¥24,600", color: "text-green-600" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl p-4 shadow-sm text-center">
            <p className={`text-2xl ${s.color}`} style={{ fontWeight: 600 }}>{s.value}</p>
            <p className="text-sm text-gray-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-100 flex items-center justify-between flex-wrap gap-3">
          <div className="flex gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${selectedCategory === cat ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input type="text" placeholder="搜索商品" className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-blue-400" />
            <button onClick={() => setShowVerify(true)} className="border border-gray-200 px-3 py-1.5 rounded-lg text-sm text-gray-600 hover:bg-gray-50">生成核销码</button>
            <button className="bg-blue-600 text-white px-3 py-1.5 rounded-lg text-sm hover:bg-blue-700">+ 添加商品</button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-gray-500 text-xs">商品</th>
                <th className="px-4 py-3 text-left text-gray-500 text-xs">分类</th>
                <th className="px-4 py-3 text-left text-gray-500 text-xs">价格</th>
                <th className="px-4 py-3 text-left text-gray-500 text-xs">库存</th>
                <th className="px-4 py-3 text-left text-gray-500 text-xs">累计销量</th>
                <th className="px-4 py-3 text-left text-gray-500 text-xs">状态</th>
                <th className="px-4 py-3 text-left text-gray-500 text-xs">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-xl">{p.img}</div>
                      <div>
                        <p className="text-gray-800">{p.name}</p>
                        <p className="text-xs text-gray-400">{p.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="bg-blue-50 text-blue-600 px-2 py-0.5 rounded text-xs">{p.category}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-800">¥{p.price}</td>
                  <td className="px-4 py-3">
                    <span className={p.stock === 0 ? "text-red-500" : p.stock < 50 ? "text-orange-500" : "text-gray-800"}>
                      {p.stock === 0 ? "已售罄" : p.stock}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{p.sales.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs ${p.status === "on" ? "bg-green-100 text-green-600" : "bg-gray-200 text-gray-500"}`}>
                      {p.status === "on" ? "已上架" : "已下架"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => setShowEdit(p)} className="text-blue-500 text-xs hover:text-blue-700">编辑</button>
                      <button className={`text-xs ${p.status === "on" ? "text-orange-400" : "text-green-500"}`}>
                        {p.status === "on" ? "下架" : "上架"}
                      </button>
                      <button className="text-gray-400 text-xs hover:text-gray-600">核销码</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit modal */}
      {showEdit && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-800">编辑商品</h3>
              <button onClick={() => setShowEdit(null)} className="text-gray-400">✕</button>
            </div>
            <div className="space-y-3 text-sm">
              <div>
                <label className="text-gray-600 mb-1 block">商品名称</label>
                <input type="text" defaultValue={showEdit.name} className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-600 mb-1 block">价格</label>
                  <input type="number" defaultValue={showEdit.price} className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400" />
                </div>
                <div>
                  <label className="text-gray-600 mb-1 block">库存</label>
                  <input type="number" defaultValue={showEdit.stock} className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400" />
                </div>
              </div>
              <div>
                <label className="text-gray-600 mb-1 block">商品分类</label>
                <select className="w-full border border-gray-200 rounded-lg px-3 py-2">
                  {categories.slice(1).map((c) => <option key={c} selected={c === showEdit.category}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="text-gray-600 mb-1 block">商品描述</label>
                <textarea className="w-full border border-gray-200 rounded-lg px-3 py-2 h-20 resize-none focus:outline-none focus:border-blue-400" placeholder="输入商品详细描述（支持富文本）" />
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setShowEdit(null)} className="flex-1 border border-gray-200 py-2 rounded-lg text-sm">取消</button>
              <button onClick={() => setShowEdit(null)} className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm">保存</button>
            </div>
          </div>
        </div>
      )}

      {/* Verify code modal */}
      {showVerify && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-800">生成核销码</h3>
              <button onClick={() => setShowVerify(false)} className="text-gray-400">✕</button>
            </div>
            <div className="space-y-3 text-sm">
              <div>
                <label className="text-gray-600 mb-1 block">关联商品SKU</label>
                <select className="w-full border border-gray-200 rounded-lg px-3 py-2">
                  {mockProducts.map((p) => <option key={p.id}>{p.name}</option>)}
                </select>
              </div>
              <div>
                <label className="text-gray-600 mb-1 block">生成数量</label>
                <input type="number" defaultValue={100} className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400" />
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500">格式预览: <code className="bg-white border border-gray-200 px-2 py-0.5 rounded text-xs ml-1">VF2A9K3B</code></p>
                <p className="text-xs text-gray-400 mt-1">字母+数字组合，8位，生成后可导出Excel</p>
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setShowVerify(false)} className="flex-1 border border-gray-200 py-2 rounded-lg text-sm">取消</button>
              <button onClick={() => setShowVerify(false)} className="flex-1 bg-green-600 text-white py-2 rounded-lg text-sm">生成并导出</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
