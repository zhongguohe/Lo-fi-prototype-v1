# 第五轮新增演示入口和核心体验

Iteration05（2026-12-04）。完成首次设置后，顶部品牌右侧的 **Demo** 可以统一打开演示控制。

1. Demo → Preview Break Reminder → Prepare Break，查看新的休息准备页面。
2. Start Activity 后，再从 Demo 选择 Advance Activity by 1 Minute。快进只改变计时，不会自动记录活动。
3. Finish Activity → 检查实际时长/强度 → Save Activity，展示活动回执、分别计算的休息/运动进度及积分。确认后可以继续学习或查看 Progress。
4. Progress → View Virtual Pet：Say hello / Quiet moment 展示表情和反馈。下方可以预览三种外观；未来外观会明确写 Preview only，不会提前解锁。
5. Demo → Companion Looks / Sync Scenarios 可以快速进入宠物或模拟同步页。有未完成活动时，Demo 会禁用启动另一段休息的快捷操作。

原有账号和同步演示方法保留在下面。所有演示快进、宠物互动和外观预览都不自动记分；学习、计划运动仍分别统计。请按真实完成情况确认活动；测试输入不代表真实运动记录。

---

# Move More 高保真原型：账号和同步演示

当前版本：Iteration04，2026-12-04。账号、邮件、密码重置和同步均为本地模拟，适合课堂或产品演示。页面已标明 demo，不需要提供任何真实邮箱或密码。

1. 打开原型，完成首次设置。已有设置时直接进入 Home。
2. 点击右上角头像进入 Personal Center，选择 Explore Demo Account。
3. 选择 Create Demo Account，填写一个演示昵称，点击创建。邮箱和密码都是固定演示值，不能改成真实账号。
4. 创建后进入账号概览。Edit Demo Name 可以修改演示昵称；它不会修改活动记录或本地个人资料。
5. Open Sync Preview → 默认 Success → Run Demo Sync。先看到加载，随后看到 Demo sync complete。下方活动/计划数量来自当前浏览器，云同步本身是模拟。
6. 选择 Failure，再运行同步，展示错误和 Retry Demo Sync。切回 Success 再运行即可展示成功恢复。
7. 选择 Offline，展示离线状态；点击 Simulate Reconnecting 模拟恢复连接。这里只切换演示状态，不会真的断开电脑网络。
8. 返回账号页面 → Preview Password Reset → Preview Reset Email。展示模拟邮件，点击 Preview Reset Link 后预览新演示密码步骤。完成后明确提示没有改变真实密码。
9. 选择 Sign Out 并确认。原来的计划、运动记录和积分保留，仍可以 Continue as Guest。
10. 登录页面的 Presentation controls 可以打开失败场景；关闭后重试即可展示正常登录。

电脑运行：解压源码包，进入项目目录，执行 `npm ci` 和 `npm run dev`，打开终端显示的地址。不要直接双击 index.html。实际学习计时、计划、活动确认、历史修改和本地导入/导出仍可点击操作。
