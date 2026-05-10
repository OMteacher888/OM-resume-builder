# 智联简历 - 本地化部署指南

## 目录

- [一、项目概述](#一项目概述)
- [二、环境要求](#二环境要求)
- [三、本地部署方法](#三本地部署方法)
- [四、公开部署方法](#四公开部署方法)
- [五、常见问题解答](#五常见问题解答)
- [六、技术支持](#六技术支持)

---

## 一、项目概述

### 项目信息
- **项目名称**：智联简历 - 在线简历生成器
- **项目类型**：纯前端静态网站
- **技术栈**：HTML5 + CSS3 + JavaScript (ES6+)
- **核心依赖**：jsPDF, html2canvas

### 功能特点
- ✅ 6套精美简历模板
- ✅ 5个标准简历模块
- ✅ 照片上传与预览
- ✅ 实时预览编辑
- ✅ PDF与图片导出
- ✅ 本地存储数据自动保存
- ✅ 标题与内容字体大小独立调节
- ✅ 模块标题自定义编辑
- ✅ 响应式设计，支持多设备

---

## 二、环境要求

### 硬件要求
- **最低配置**：任何能运行现代浏览器的设备
- **推荐配置**：4GB 以上内存，100MB 可用存储空间

### 软件要求
- **操作系统**：Windows 7+/macOS 10.12+/Linux 任意主流发行版
- **浏览器**：Chrome 60+/Edge 79+/Firefox 55+/Safari 11+
- **可选软件**：Node.js（用于本地服务器）或 Python

### 网络要求
- **本地使用**：无需网络
- **公开部署**：需要稳定的网络连接
- **CDN依赖**：项目使用 CDN 加载 jsPDF 和 html2canvas，需要外网访问

---

## 三、本地部署方法

### 方法一：直接打开（最简单）

#### 步骤

1. **获取项目文件**
   ```
   确保您的文件夹包含：
   Project-jianli/
   ├── index.html
   ├── styles.css
   ├── script.js
   └── README.md
   ```

2. **直接运行**
   - 双击 `index.html` 文件
   - 或用右键选择「打开方式」→ 选择浏览器
   - 即可开始使用！

#### 优缺点

| 优点 | 缺点 |
|-----|------|
| ✅ 操作超级简单，零配置 | ⚠️ 某些浏览器可能限制本地文件的功能 |
| ✅ 无需安装任何软件 | ⚠️ 无法分享给朋友使用 |
| ✅ 完全离线可用 | |

---

### 方法二：使用 Python 启动本地服务器

#### 前置条件

确保已安装 Python 3.x

```bash
# 检查 Python 版本
python --version
# 或
python3 --version
```

#### 部署步骤

1. **打开命令行工具**
   - Windows：按 `Win + R`，输入 `cmd`
   - macOS/Linux：打开终端

2. **进入项目目录**
   ```bash
   cd c:\Users\C。\Desktop\Project-jianli
   # 注意：Windows 和 macOS/Linux 的路径格式不同
   ```

3. **启动服务器**
   ```bash
   # Python 3.x
   python -m http.server 8080
   # 或
   python3 -m http.server 8080
   ```

4. **访问应用**
   打开浏览器，访问：`http://localhost:8080`

#### 停止服务器

在命令行窗口按 `Ctrl + C` 即可停止

---

### 方法三：使用 Node.js 启动本地服务器

#### 前置条件

确保已安装 Node.js 和 npm

```bash
# 检查 Node.js 版本
node --version

# 检查 npm 版本
npm --version
```

#### 部署步骤

1. **安装 http-server**
   ```bash
   npm install -g http-server
   ```

2. **进入项目目录**
   ```bash
   cd c:\Users\C。\Desktop\Project-jianli
   ```

3. **启动服务器**
   ```bash
   http-server -p 8080 -c-1
   # 参数说明：
   # -p 8080：指定端口
   # -c-1：禁用缓存（开发时推荐）
   ```

4. **访问应用**
   打开浏览器，访问：`http://localhost:8080`

---

### 方法四：使用 VS Code 插件（推荐开发者）

#### 步骤

1. **安装 VS Code**
   - 下载地址：https://code.visualstudio.com/

2. **安装 Live Server 插件**
   - 打开 VS Code
   - 点击左侧「扩展」图标
   - 搜索「Live Server」
   - 点击安装

3. **运行项目**
   - 在 VS Code 中打开项目文件夹
   - 右键点击 `index.html`
   - 选择「Open with Live Server」
   - 浏览器会自动打开应用

---

## 四、公开部署方法

### 方法一：使用 Vercel 部署（推荐，最快速）

#### 优点
- ✅ 完全免费
- ✅ 部署速度快（5分钟内完成）
- ✅ 自动 HTTPS
- ✅ 全球 CDN 加速
- ✅ 支持自定义域名
- ✅ 提供在线预览

#### 部署步骤

**前置准备**：需要一个 GitHub 账号

##### 步骤 1：上传项目到 GitHub

1. 登录 GitHub：https://github.com/

2. 创建新仓库：
   - 点击右上角「+」→「New repository」
   - Repository name：`resume-builder`（或其他喜欢的名字）
   - 选择「Public」或「Private」
   - 点击「Create repository」

3. 上传项目文件：
   - 按照 GitHub 页面提示操作：
   ```bash
   # 进入项目目录
   cd c:\Users\C。\Desktop\Project-jianli
   
   # 初始化 Git
   git init
   
   # 添加文件
   git add .
   
   # 提交更改
   git commit -m "初始化项目"
   
   # 关联仓库（替换为您的用户名）
   git remote add origin https://github.com/您的用户名/resume-builder.git
   
   # 推送到 GitHub
   git branch -M main
   git push -u origin main
   ```

##### 步骤 2：使用 Vercel 部署

1. 访问 Vercel：https://vercel.com/

2. 使用 GitHub 账号登录

3. 导入项目：
   - 点击「New Project」
   - 找到您刚才上传的 `resume-builder` 仓库
   - 点击「Import」

4. 配置项目：
   - Project Name：`my-resume`（或其他）
   - Framework Preset：选择「Other」
   - Root Directory：留空（默认）
   - Build Command：留空
   - Output Directory：留空
   - Install Command：留空

5. 点击「Deploy」

6. 等待1-2分钟，部署完成！

7. 您会获得一个类似这样的链接：`https://resume-builder-xxx.vercel.app`

8. 将这个链接分享给您的朋友，他们就能直接使用了！

---

### 方法二：使用 Netlify 部署

#### 部署步骤

1. 访问 Netlify：https://www.netlify.com/

2. 注册并登录

3. 部署项目：
   - 点击「Add new site」→「Deploy manually」
   - 直接拖拽整个项目文件夹到上传区域
   - 等待上传和部署完成

4. 获得访问链接

---

### 方法三：使用 GitHub Pages

#### 部署步骤

1. 在 GitHub 仓库中点击「Settings」

2. 点击左侧菜单「Pages」

3. 配置 GitHub Pages：
   - Source：选择「Deploy from a branch」
   - Branch：选择 `main` 或 `master`
   - Folder：选择 `/ (root)`
   - 点击「Save」

4. 等待2-5分钟，页面会刷新显示您的访问链接

链接格式：`https://您的用户名.github.io/resume-builder/`

---

### 方法四：使用阿里云/腾讯云对象存储

#### 阿里云 OSS 部署

1. 注册阿里云账号：https://www.aliyun.com/

2. 创建 OSS Bucket

3. 上传所有项目文件

4. 开启静态网站托管

5. 配置自定义域名（可选）

#### 腾讯云 COS 部署

步骤类似，具体请参考腾讯云文档

---

## 五、常见问题解答

### Q1：浏览器无法打开 index.html 文件

**问题**：双击 index.html 后浏览器显示错误或空白页

**解决方案**：
- 确认您使用的是现代浏览器（Chrome/Edge/Safari/Firefox）
- 尝试使用「方法二」或「方法三」启动本地服务器
- 检查是否有杀毒软件或防火墙阻止

---

### Q2：照片上传功能不工作

**问题**：点击上传照片按钮没有反应

**解决方案**：
- 如果是直接打开的 index.html，切换到使用本地服务器（方法二或三）
- 检查浏览器控制台是否有错误（按 F12 打开）
- 确保照片格式是 JPG、PNG 或 WebP

---

### Q3：PDF 导出功能不工作

**问题**：点击导出按钮没有反应

**解决方案**：
- 确认网络连接正常（jsPDF 和 html2canvas 从 CDN 加载）
- 检查浏览器是否阻止了弹窗或下载
- 尝试使用 Chrome 或 Edge 浏览器
- 查看浏览器控制台的错误信息

---

### Q4：数据丢失了怎么办？

**问题**：刷新页面或重新打开后，填写的信息不见了

**解决方案**：
- 确认没有清除浏览器缓存或数据
- 检查是否使用隐私/无痕模式（无痕模式不会保存数据）
- 数据只保存在当前浏览器中，换浏览器或设备不会同步
- 建议定期导出 PDF 作为备份

---

### Q5：Vercel 部署失败

**问题**：使用 Vercel 部署时出现错误

**解决方案**：
- 确认 GitHub 仓库中有 index.html 文件
- 确保仓库名称没有特殊字符
- 检查 Build Log 中的具体错误信息
- 尝试删除项目重新部署
- 或者尝试使用 Netlify

---

### Q6：如何自定义项目名称或颜色？

**问题**：我想修改网站的标题或配色

**解决方案**：
- 修改 `index.html` 中的 `<title>` 标签更改网站标题
- 修改 `styles.css` 中的配色变量调整主题色
- 建议先备份原文件再修改

---

### Q7：分享给朋友后中文显示乱码

**问题**：朋友打开链接后看到的是乱码

**解决方案**：
- 确保 `index.html` 中有 `<meta charset="UTF-8">` 标签
- 检查部署时文件编码是否正确
- 尝试重新上传文件

---

## 六、技术支持

### 获取帮助

如果您在部署或使用过程中遇到问题，可以：

1. **查看浏览器控制台**
   - 按 F12 打开开发者工具
   - 查看 Console 标签下的错误信息

2. **检查网络请求**
   - 在开发者工具的 Network 标签下查看是否有请求失败

3. **在线文档**
   - Vercel 文档：https://vercel.com/docs
   - Netlify 文档：https://docs.netlify.com/
   - GitHub Pages 文档：https://pages.github.com/

### 修改和扩展

本项目采用纯前端技术构建，易于修改：

- 页面结构 → 修改 `index.html`
- 样式效果 → 修改 `styles.css`
- 交互逻辑 → 修改 `script.js`
- 模板内容 → 修改 `script.js` 中的模板渲染函数

---

## 七、快速检查清单

部署前确认：

- [ ] 项目文件完整（index.html, styles.css, script.js）
- [ ] 浏览器版本符合要求
- [ ] 网络连接正常（如需公开部署）
- [ ] 准备好 GitHub 账号（如需使用 Vercel）

部署后检查：

- [ ] 页面能正常打开
- [ ] 中文显示正常
- [ ] 照片上传功能正常
- [ ] PDF 导出功能正常
- [ ] 数据保存和读取正常
- [ ] 分享给朋友能正常访问

---

## 八、安全提示

⚠️ **重要提示**：
- 数据存储在浏览器本地，清除浏览器数据会丢失
- 建议定期导出 PDF 备份重要简历
- 不要在公共或不受信任的电脑上保存敏感信息
- 如果部署到公开网络，建议不要在上面保存个人敏感信息

---

**祝您使用愉快！如有问题欢迎反馈。** 🚀
