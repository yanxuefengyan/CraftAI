# 🎨 非遗手作AI小导师 - 部署指南

## 📦 快速部署（推荐）

### 方式一：Windows一键启动
双击运行 `start.bat`，然后用手机扫码访问

### 方式二：Mac/Linux启动
终端运行 `./start.sh`

---

## 🌐 扫码访问步骤

### 1. 启动本地服务器
```bash
# Windows
双击 start.bat

# Mac/Linux
chmod +x start.sh
./start.sh
```

### 2. 获取访问地址
启动后会显示本地地址，例如：
```
🌐 本地访问: http://localhost:8888
📱 手机扫码: http://192.168.x.x:8888
```

### 3. 手机扫码访问
- 打开手机相机
- 对准终端窗口中的二维码扫描
- 或在手机浏览器输入显示的IP地址

---

## ☁️ 公网部署（永久访问）

### 方案1：使用内网穿透（免费）

**安装 ngrok：**
```bash
# Windows (PowerShell)
irm https://install.隧.exe | iex

# 或下载：https://ngrok.com/download
```

**启动服务：**
```bash
ngrok http 8888
```

**扫码访问：**
复制ngrok提供的公网URL，生成二维码即可永久访问

### 方案2：部署到云服务器

**推荐平台（免费额度）：**
- Vercel (https://vercel.com)
- Netlify (https://netlify.com)
- GitHub Pages

**部署步骤：**
```bash
# 1. 上传所有文件到GitHub仓库
git init
git add .
git commit -m "非遗手作AI小导师"
git push

# 2. Vercel部署
# 访问 https://vercel.com
# Import GitHub仓库
# 自动部署，获得永久URL

# 3. 生成二维码指向你的URL
```

### 方案3：使用花生壳/frp内网穿透

```bash
# 花生壳配置
服务地址：oray.com
映射类型：Web
内网主机：127.0.0.1
内网端口：8888
```

---

## 📱 小程序适配

### 使用草料二维码（推荐）
1. 访问 https://cli.im
2. 输入你的网站URL
3. 选择"微信跳转"模板
4. 生成小程序码

### 使用码上游
1. 访问 https://ma.sys.51，孔
2. 生成二维码
3. 支持微信内直接打开

### 自定义小程序跳转
```javascript
// 在网页中检测微信环境
if (navigator.userAgent.match(/MicroMessenger/i)) {
  // 微信内打开，显示跳转到小程序提示
}
```

---

## ⚠️ 常见问题

### Q: 手机无法访问？
**检查：**
- 手机和电脑在同一WiFi网络
- 防火墙允许8888端口
- 尝试使用IP地址而非localhost

### Q: 二维码扫描失败？
**解决：**
- 确保二维码清晰可见
- 距离扫码器20-30cm
- 调整终端字体大小

### Q: 页面显示异常？
**解决：**
- 强制刷新页面（Ctrl+F5）
- 清除浏览器缓存
- 确认使用的是完整文件路径

---

## 📋 文件结构

```
├── index.html          # 主应用入口
├── assets/             # 静态资源
│   ├── css/           # 样式文件
│   └── js/            # JavaScript文件
├── start.bat          # Windows启动脚本
├── start.sh           # Mac/Linux启动脚本
├── deploy.html        # 二维码生成工具
├── qrcode.html        # 二维码展示页
└── README.md          # 部署说明
```

---

## 🎯 推荐：使用VS Code Live Server

如果你使用VS Code：
1. 安装"Live Server"扩展
2. 右键点击index.html
3. 选择"Open with Live Server"
4. 右键生成的URL，选择"生成二维码"

---

## 🌟 部署检查清单

- [ ] 本地服务器启动成功
- [ ] 手机可以访问网站
- [ ] 页面在手机上显示正常
- [ ] 所有功能可正常使用
- [ ] 二维码可以正常扫描
- [ ] （可选）已配置公网访问

---

## 📞 技术支持

如遇部署问题，请检查：
1. Node.js 是否安装（运行 `node -v`）
2. 端口8888是否被占用（尝试修改端口）
3. 网络设置是否正确

---

## 📄 License

MIT License - 可免费商用和二次开发

---

**享受非遗手作学习之旅！🎨**
