# 把 gtxyl.com 接入 Cloudflare（命名隧道的前置步骤）

> 目标：让 `https://api.gtxyl.com` 永远指向你电脑上的梅花伞后端（Cloudflare 命名隧道）。
>
> **前提**：域名必须先在 Cloudflare 里"添加站点"，并把 NS 从 Bluehost 换成 Cloudflare 给的两个。
> 这一步不可跳过 —— Cloudflare 隧道只能绑定"在 Cloudflare 里的域名"。
>
> ⚠️ **这个域名正在用 Google 收发邮件**。切 NS 时如果 MX 记录没先建好，邮件当天就断。
> 下面第 2 步就是先建记录、后切 NS。

---

## 现有 DNS 记录（2026-12-13 实测，迁移后必须逐条对上）

| 类型 | 名称 | 值 | 说明 |
|---|---|---|---|
| A | `gtxyl.com`（@） | `34.202.63.170` | Bluehost 上的老站，是否保留看你 |
| CNAME | `www` | `gtxyl.com` | 跟随 apex |
| MX | `gtxyl.com`（@） | `smtp.google.com`，优先级 **1** | **Google Workspace 收信，绝对不能丢** |
| MX | `gtxyl.com`（@） | `enpbqcjni2toqfkhru2grvcpgsxcz5yesnnhnr3mmll3nw3lghga.mx-verification.google.com`，优先级 **15** | Google 的 MX 验证记录，一并保留 |
| TXT | `gtxyl.com`（@） | `google-site-verification=pvA7ZucNOBsFFq6dyWNUq-amc0FLZKy2DQE5eZXYDy4` | 搜索控制台验证 |

NS：`ns1.bluehost.com` / `ns2.bluehost.com`（注册商 Bluehost，域名 2027-07-04 到期）

---

## 操作顺序（顺序错了会断邮件）

### 第 1 步：在 Cloudflare 添加站点（不改任何东西）

1. 打开 https://dash.cloudflare.com/ → **Add a site**（添加站点）
2. 输入 `gtxyl.com` → 选 **Free** 套餐
3. Cloudflare 会自动扫描现有记录，**扫完先别点继续**，先做第 2 步的核对
4. 它会给你两个 NS，形如 `xxx.ns.cloudflare.com` / `yyy.ns.cloudflare.com` —— **先记下来，什么都别改**

### 第 2 步：在 Cloudflare 里把上面 5 条记录补齐/核对

在 Cloudflare 的 **DNS → Records** 里逐条对照上表：

- **MX 两条必须有**，优先级分别是 1 和 15。少了就是邮件断。
- TXT 那条 `google-site-verification` 保留（代理状态无所谓，TXT 不受影响）。
- `www` 的 CNAME 保留，**代理状态先设成「仅 DNS / 灰云」**，等确认老站还要不要再说。
- apex 的 A `34.202.63.170` 保留，同样先灰云。

> 核对方法：Cloudflare 的 DNS 列表和你上表 5 条一一对上，数量、类型、值、优先级都不能差。

### 第 3 步：到 Bluehost 改 NS

Bluehost 后台 → Domains → `gtxyl.com` → Nameservers → 改成第 1 步 Cloudflare 给的那两个。

> 生效一般 5 分钟到几小时。生效判断：`Resolve-DnsName gtxyl.com -Type NS` 变成 `*.ns.cloudflare.com`。

### 第 4 步：验证邮件没断（切完立刻做）

```
nslookup -type=mx gtxyl.com 8.8.8.8
```
必须还能看到 `smtp.google.com`（pref 1）。同时用任意邮箱给 `你@gtxyl.com` 发一封信，确认能收到。

### 第 5 步：建隧道 + 绑域名（我来做）

NS 生效后，跑一次 `data\cloudflared.exe tunnel login`（浏览器里选 `gtxyl.com` → Authorize），
然后我执行：

- 建隧道 `meihua`
- `api.gtxyl.com` → 这条隧道 → `http://127.0.0.1:8080`
- 改 `assets/config.js` 的 `apiBase` 为 `https://api.gtxyl.com`，提交推送
- 验证 `https://api.gtxyl.com/api/health` 返回 `{"ok":true}`

---

## 如果不想动 DNS

域名一旦换 NS，邮件、老站、以后所有记录都归 Cloudflare 管，风险都在你自己手上。
**不想承担这个风险，就别走这条路** —— 改用一个免费固定域名的隧道（ngrok 免费档），
地址同样永久不变，且完全不碰 `gtxyl.com` 的任何记录。见 `长期地址.md` 的对比表。
