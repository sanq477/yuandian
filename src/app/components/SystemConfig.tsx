import { useState } from "react";

type ConfigTab = "platform" | "wechat" | "sms" | "storage";

export function SystemConfig() {
  const [tab, setTab] = useState<ConfigTab>("platform");
  const [testSmsResult, setTestSmsResult] = useState<"idle" | "success" | "fail">("idle");

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-xl shadow-sm">
        <div className="flex border-b border-gray-100 px-5">
          {([["platform", "平台设置"], ["wechat", "微信配置"], ["sms", "短信配置"], ["storage", "存储配置"]] as [ConfigTab, string][]).map(([key, label]) => (
            <button key={key} onClick={() => setTab(key)}
              className={`py-4 px-2 mr-6 text-sm border-b-2 transition-colors ${tab === key ? "border-blue-500 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"}`}>
              {label}
            </button>
          ))}
        </div>

        {tab === "platform" && (
          <div className="p-6 max-w-2xl space-y-5">
            <div>
              <label className="block text-sm text-gray-600 mb-2">平台名称</label>
              <input type="text" defaultValue="直播电商管理平台" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-blue-400" />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-2">平台Logo</label>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-blue-100 flex items-center justify-center text-2xl border-2 border-dashed border-blue-300">
                  🏪
                </div>
                <button className="border border-gray-200 px-4 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50">上传图片</button>
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-2">首页公告（支持富文本，客户端同步展示）</label>
              <div className="border border-gray-200 rounded-xl overflow-hidden">
                <div className="bg-gray-50 border-b border-gray-100 px-3 py-2 flex gap-2 text-xs text-gray-500">
                  <button className="hover:text-gray-800">粗体</button>
                  <button className="hover:text-gray-800">斜体</button>
                  <button className="hover:text-gray-800">颜色</button>
                  <button className="hover:text-gray-800">链接</button>
                </div>
                <textarea
                  className="w-full px-4 py-3 text-sm focus:outline-none h-28 resize-none"
                  defaultValue="欢迎使用直播电商平台！618大促活动进行中，满300减50，点击直播间查看更多好物～"
                />
              </div>
            </div>
            <button className="bg-blue-600 text-white px-6 py-2.5 rounded-xl text-sm hover:bg-blue-700">保存设置</button>
          </div>
        )}

        {tab === "wechat" && (
          <div className="p-6 max-w-2xl space-y-5">
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex items-start gap-3">
              <span className="text-yellow-500 text-lg flex-shrink-0">ℹ</span>
              <p className="text-sm text-yellow-700">微信配置变更将记录操作日志，请谨慎修改。</p>
            </div>
            {[
              { label: "AppID（服务号）", value: "wx1234567890abcdef", type: "text" },
              { label: "AppSecret", value: "••••••••••••••••••••••••••••••••", type: "password" },
              { label: "支付商户号", value: "1234567890", type: "text" },
              { label: "支付API密钥", value: "••••••••••••••••••••••••••••••••", type: "password" },
            ].map((f) => (
              <div key={f.label}>
                <label className="block text-sm text-gray-600 mb-2">{f.label}</label>
                <div className="flex gap-2">
                  <input type={f.type} defaultValue={f.value} className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-blue-400" />
                  {f.type === "password" && <button className="border border-gray-200 px-3 py-2 rounded-xl text-sm text-gray-500 hover:bg-gray-50">显示</button>}
                </div>
              </div>
            ))}
            <div>
              <label className="block text-sm text-gray-600 mb-2">公众号底部菜单配置</label>
              <div className="border border-gray-100 rounded-xl overflow-hidden">
                {[
                  { name: "直播间", url: "https://shop.example.com/live" },
                  { name: "我的订单", url: "https://shop.example.com/orders" },
                  { name: "个人中心", url: "https://shop.example.com/profile" },
                ].map((menu, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 border-b border-gray-50 last:border-0">
                    <span className="text-sm text-gray-700 w-20">{menu.name}</span>
                    <input type="text" defaultValue={menu.url} className="flex-1 border border-gray-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none" />
                  </div>
                ))}
              </div>
              <button className="mt-2 text-blue-500 text-sm hover:text-blue-700">同步至公众号</button>
            </div>
            <button className="bg-blue-600 text-white px-6 py-2.5 rounded-xl text-sm hover:bg-blue-700">保存配置</button>
          </div>
        )}

        {tab === "sms" && (
          <div className="p-6 max-w-2xl space-y-5">
            {[
              { label: "短信签名", value: "【直播商城】" },
              { label: "短信平台API密钥", value: "YOUR_SMS_API_KEY_HERE" },
              { label: "验证码模板ID", value: "SMS_TEMPLATE_001" },
              { label: "订单通知模板ID", value: "SMS_TEMPLATE_002" },
            ].map((f) => (
              <div key={f.label}>
                <label className="block text-sm text-gray-600 mb-2">{f.label}</label>
                <input type="text" defaultValue={f.value} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-blue-400" />
              </div>
            ))}
            <div>
              <label className="block text-sm text-gray-600 mb-2">验证码有效期</label>
              <div className="flex items-center gap-2">
                <input type="number" defaultValue={5} className="w-24 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none text-center" />
                <span className="text-sm text-gray-500">分钟</span>
              </div>
            </div>
            <div className="flex gap-3">
              <input type="text" placeholder="输入手机号测试" className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none" />
              <button
                onClick={() => { setTestSmsResult("success"); setTimeout(() => setTestSmsResult("idle"), 3000); }}
                className="bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm hover:bg-blue-700"
              >
                发送测试短信
              </button>
            </div>
            {testSmsResult === "success" && (
              <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-3 text-green-600 text-sm">✓ 短信发送成功，连通性验证通过</div>
            )}
            <button className="bg-blue-600 text-white px-6 py-2.5 rounded-xl text-sm hover:bg-blue-700">保存配置</button>
          </div>
        )}

        {tab === "storage" && (
          <div className="p-6 max-w-2xl space-y-5">
            <div>
              <label className="block text-sm text-gray-600 mb-2">存储服务商</label>
              <div className="flex gap-3">
                {["阿里云OSS", "腾讯云COS", "七牛云"].map((s) => (
                  <label key={s} className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="storage" defaultChecked={s === "阿里云OSS"} />
                    <span className="text-sm text-gray-700">{s}</span>
                  </label>
                ))}
              </div>
            </div>
            {[
              { label: "Bucket名称", value: "livestream-shop" },
              { label: "访问域名", value: "https://livestream-shop.oss-cn-shanghai.aliyuncs.com" },
              { label: "AccessKey ID", value: "LTAI5tYOUR_ACCESS_KEY" },
              { label: "AccessKey Secret", value: "••••••••••••••••••••••••", type: "password" },
              { label: "所在地域", value: "cn-shanghai" },
            ].map((f) => (
              <div key={f.label}>
                <label className="block text-sm text-gray-600 mb-2">{f.label}</label>
                <input type={f.type || "text"} defaultValue={f.value} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-blue-400" />
              </div>
            ))}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm text-gray-600">
              <p className="mb-2">上传测试:</p>
              <div className="flex gap-3 items-center">
                <div className="border-2 border-dashed border-gray-300 rounded-xl px-6 py-3 text-gray-400 text-xs cursor-pointer hover:border-blue-300">
                  点击或拖拽文件至此测试上传
                </div>
                <span className="text-green-500 text-xs">✓ 上次测试成功</span>
              </div>
            </div>
            <button className="bg-blue-600 text-white px-6 py-2.5 rounded-xl text-sm hover:bg-blue-700">保存配置</button>
          </div>
        )}
      </div>
    </div>
  );
}
