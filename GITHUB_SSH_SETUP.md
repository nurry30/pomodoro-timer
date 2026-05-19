# 🔐 GitHub SSH 配置完成指南

## ✅ 已完成的配置

你的 git 和 GitHub SSH 连接已经配置完成！

### 配置信息

- **Git 用户名**: nurry30
- **Git 邮箱**: 1184504846@qq.com
- **SSH 密钥位置**: `~/.ssh/id_rsa`
- **认证方式**: SSH RSA 4096 位

---

## 📋 你的 SSH 公钥

下面是你的 SSH 公钥，需要添加到 GitHub：

```
ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAACAQDRTdJRiO/acM/k+YpRK1BtBuSa7xnI00i67dUETWQ2fQJKw3lwr9djPerWVPq7UCFZi/o2uXYon1rq9hf8ptW7pHaiIfD3KAcgiADCTiqRyEkBpEIDTx25kGC6KdBLQS5f/rJF9r11Y1JViRyMdSQYD2ajsx2ZvLyyE5oh/yGBoDHZx8saxYEsVVDCuU+iezgLSkRWt79FDDUPvUJzeXXCsXf+lUNLnL6+RdXQRQPUcdDvap3cA5tevjHF7eYZLB55fYHCIkt4I/c7eClMNz8Sw5LFOlVu0zgEkNqYV59FbJAw17GtBEQfNkqh1PZ2SgMrPrYQvZoT78hU0CnkDLi4a5rhwUYZqAdV5mFWPk5vPuVvTrBolGEkhR4mOPrJUpysAftxKEHbQv0hs05Y1xmVDW00BlYABhQSMMNiie3AY+kXNHu5MFIwLuYcWzS+g2D7HoPIpps1zfvMrMt7ZAY7+pOLEPfL4uOuGd/pQc7d+Ix/89i0kmwU1q4aMsL15ssng1Z04B3K68MW8nY+9eVVOu+RC8iy36ZdFgscRwqzcDfWsokVV51KOrzqX3Xqn9AQe1c6xExAhB7KgpAGATt66djAghyHdT50JsejPKV7QXB4/LRlcREpcPt/enXrHpv+DHx05F5vtVaJdv9NMHCdrYUnDzaaLBZVAI7lgEnVOw== 1184504846@qq.com
```

---

## 🚀 添加公钥到 GitHub

### 步骤 1：访问 GitHub 设置

1. 登录你的 GitHub 账号
2. 点击右上角头像 → **Settings**（设置）
3. 左侧菜单选择 **SSH and GPG keys**

### 步骤 2：添加新的 SSH 密钥

1. 点击 **New SSH key** 按钮
2. **Title**（标题）：输入一个描述，例如 `My Windows PC`
3. **Key type**（密钥类型）：选择 **Authentication Key**
4. **Key**（密钥）：粘贴上面的公钥内容
5. 点击 **Add SSH key** 按钮

### 步骤 3：验证连接

在终端运行以下命令测试连接：

```bash
ssh -T git@github.com
```

如果成功，你会看到类似的消息：
```
Hi nurry30! You've successfully authenticated, but GitHub does not provide shell access.
```

---

## 📝 验证配置

你可以运行以下命令验证 git 配置：

```bash
# 查看全局 git 配置
git config --global --list

# 查看 SSH 密钥
ls -la ~/.ssh/

# 测试 GitHub 连接
ssh -T git@github.com
```

---

## 🔗 使用 SSH 克隆仓库

现在你可以使用 SSH 方式克隆 GitHub 仓库：

```bash
# SSH 方式（推荐）
git clone git@github.com:nurry30/repository-name.git

# 而不是 HTTPS 方式
# git clone https://github.com/nurry30/repository-name.git
```

---

## 💡 常见问题

### Q: 如何复制公钥？

在 Windows 上，可以使用以下命令复制公钥到剪贴板：

```bash
cat ~/.ssh/id_rsa.pub | clip
```

### Q: 如何重新生成 SSH 密钥？

如果需要重新生成，运行：

```bash
ssh-keygen -t rsa -b 4096 -f ~/.ssh/id_rsa -C "1184504846@qq.com"
```

### Q: SSH 连接失败怎么办？

1. 确保公钥已添加到 GitHub
2. 检查 SSH 密钥权限：`chmod 600 ~/.ssh/id_rsa`
3. 测试连接：`ssh -vT git@github.com`（-v 显示详细信息）

### Q: 如何在现有仓库中更改远程 URL？

如果已有仓库使用 HTTPS，可以改为 SSH：

```bash
# 查看当前远程 URL
git remote -v

# 更改为 SSH
git remote set-url origin git@github.com:nurry30/repository-name.git
```

---

## ✨ 下一步

1. ✅ 添加公钥到 GitHub
2. ✅ 测试 SSH 连接
3. ✅ 开始使用 SSH 克隆和推送代码

---

## 📚 相关资源

- [GitHub SSH 官方文档](https://docs.github.com/en/authentication/connecting-to-github-with-ssh)
- [生成新的 SSH 密钥](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/generating-a-new-ssh-key-and-adding-it-to-the-ssh-agent)

---

**配置完成时间**: 2026-05-19
**用户名**: nurry30
**邮箱**: 1184504846@qq.com
