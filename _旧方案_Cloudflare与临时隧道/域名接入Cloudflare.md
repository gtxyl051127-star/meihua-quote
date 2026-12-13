# 把 gtxyl.com 接入 Cloudflare（命名隧道）

> 目标：让 `https://api.gtxyl.com` 永远指向你电脑上的梅花伞后端（Cloudflare 命名隧道 meihua）。
>
> **现状（2026-12-13 17:45 实测）**：
> - Cloudflare 里 `gtxyl.com` 站点已添加成功，状态 **pending**（等 NS 切换）
> - 5 条 DNS 记录已补齐、逐条核对无误（含两条 MX）
> - 隧道 **meihua 已建好**，`api.gtxyl.com` 的 CNAME 已绑上，隧道 status=healthy
> - 本机 `keepalive.ps1` 已改为守护命名隧道，后端和隧道都在跑
> - **只剩一件事：到 Bluehost 把 NS 改成 Cloudflare 给的两个**
>
> ⚠️ **这个域名正在用 Google 收发邮件**。MX 记录已经在 Cloudflare 里建好了，
>    NS 一切换就无缝接管，邮件不会断。但切完当天务必按第 3 步验证一次。

---

## 现在要做的事（只有一步）

### 到 Bluehost 改 NS

Bluehost 后台 → **Domains** → `gtxyl.com` → **Nameservers** → 选「自定义 / custom」，
把两个都换成：

```
colette.ns.cloudflare.com
sage.ns.cloudflare.com
```

保存即可。生效一般 5 分钟到几小时（多数在 30 分钟内）。

**判断生效**（在 PowerShell 里跑）：

```powershell
Resolve-DnsName gtxyl.com -Type NS
```

看到 `colette.ns.cloudflare.com` / `sage.ns.cloudflare.com` 就是切好了。

> ⚠️ 别用「apex 有没有 A 记录」来判断 —— 域名还没切时 `Resolve-DnsName gtxyl.com -Type A`
> 也会返回 Cloudflare 的 `162.159.24.80` 之类（本机缓存/CDN 侧），看着像生效了其实没有。
> **只认 NS 记录，或者只认 `api.gtxyl.com` 能不能解析。**

### 生效后自动完成的部分（不用你做）

- Cloudflare 侧：zone 从 pending → **active**，边缘证书自动签发
- `api.gtxyl.com` 自动解析到隧道
- 本机看护每 90 秒探一次 `https://api.gtxyl.com/api/health`，通了会在
  `data\_keepalive.log` 里写「公网已恢复」；之前它会一直写「DNS 还没切」并跳过检查
  （这是正常行为，不会反复重启隧道）
- 前端 `assets/config.js` 的 `apiBase` 已经是 `https://api.gtxyl.com` 并已推送部署

### 验证

```powershell
Invoke-WebRequest https://api.gtxyl.com/api/health -UseBasicParsing | Select-Object -Expand Content
```

应返回 `{"ok":true,"service":"meihua-quote",...}`。也可以直接开
`https://gtxyl051127-star.github.io/meihua-quote/` 登录，页面会自动调 `api.gtxyl.com`。

---

## 已在 Cloudflare 里的记录（对照用，别删）

| 类型 | 名称 | 值 | 代理 | 说明 |
|---|---|---|---|---|
| A | `gtxyl.com`（@） | `34.202.63.170` | 仅 DNS | Bluehost 上的老站 |
| CNAME | `www` | `gtxyl.com` | 仅 DNS | 跟随 apex |
| **CNAME** | **`api`** | **`467f060b-0990-489a-97d5-8a8b858390a6.cfargotunnel.com`** | **代理（橙云）** | **隧道 meihua 的入口，别动** |
| MX | `gtxyl.com`（@） | `smtp.google.com`，优先级 **1** | — | **Google Workspace 收信，绝对不能丢** |
| MX | `gtxyl.com`（@） | `enpbqcjni2toqfkhru2grvcpgsxcz5yesnnhnr3mmll3nw3lghga.mx-verification.google.com`，优先级 **15** | — | Google 的 MX 验证记录 |
| TXT | `gtxyl.com`（@） | `google-site-verification=pvA7ZucNOBsFFq6dyWNUq-amc0FLZKy2DQE5eZXYDy4` | — | 搜索控制台验证 |

Zone ID：`63890ee23a7aff9ce63696c413dab534`

---

## 本机这边已经配好的东西

| 文件 | 作用 |
|---|---|
| `data\cloudflared\config.yml` | 隧道配置：`tunnel: 467f060b-...`、ingress `api.gtxyl.com → http://127.0.0.1:8080` |
| `data\cloudflared\meihua.json` | 隧道凭据（**绝不进仓库**） |
| `keepalive.ps1` | 常驻看护：每 30s 补后端 / 补隧道，DNS 没切时跳过公网检查 |
| `keepalive-setup.ps1` | 开关：`-Action on/off/start/status` |
| `固定域名启动.bat` | 一键：拉起看护 + 打印状态 |
| `assets\config.js` | `apiBase: 'https://api.gtxyl.com'`（GitHub Pages 页面读这里） |

---

## 如果不想承担换 NS 的风险

换 NS 后，邮件、老站、以后所有记录都归 Cloudflare 管。不想动就把上面第 1 步停在这里，
**Cloudflare 里的配置留着也没影响**（zone 一直 pending 就是了），改用别的免费固定域名隧道。
见 `长期地址.md` 的对比表。
