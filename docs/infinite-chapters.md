# 无限章节

2026-12-07 新增无限退出 1–18、无限进入 1–20、多重无限 1–11，共 49 关。追加在原有 249 关之后；原关卡身份、顺序及完成记录保持不变。章节总数为 18，关卡总数为 298。

## 来源与顺序

每个编号使用 [Steam 全关路线攻略](https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english) 的完整输入串，与 [原始关卡及 `.solution`](https://github.com/hotwords123/parabox/tree/main/levels/vanilla) 唯一匹配。逐关文件名、挑战标记和输入长度见 [infinite-chapter-sources.json](infinite-chapter-sources.json)。导入脚本为 `scripts/import-infinite-chapters.cjs`。

本次没有用近似地图替代原始布局。关卡文本保留完整的房间、引用、原生颜色字段、镜像、目标、玩家、可占据墙及无限绑定字段；新机制与旧关卡引擎隔离。未取得完整原版逐关截图，因此本次不宣称原版像素级外观一致，也没有批量重改旧关配色。

按用户纠正，无限退出章节把原生蓝色槽映射到橙色显示主题，主棋盘、内部地板、外层、引用及新生成的 ε 房间共用这一映射。原生局面的颜色字段不变，以兼容此前导出的中途存档；无限进入和多重无限的配色不随本次纠正变化。

## 规则与状态

- 无限退出按目标房间与方向检测传送循环，使用对应层级的 ∞ 引用；∞ 只能退出。
- 无限进入还比较精确有理数入口位置，并使用对应层级的独立 ε 房间；复用地图中已有的无限绑定。
- 同一动作中各被推实体保留独立的检测缓存；多重无限分别维护各自层级。
- 参考仿真器生成的空间是边长 7 的区域，新增 ε 默认边长 5。此边界来自参考实现，不是对原版数学无限区域的额外保证。
- 动态房间、实体、控制权、坐标和镜像随局面一起保存、撤销和重做。导入检查静态定义、位置、玩家与生成节点，目标定义仍取自关卡。
- 无限关卡目前在套箱模式游玩；它们不提供普通传送门地图转换。

## 验证

49 条原始完整路线均通过规则回归与本地离线 Chrome 网页回放。检查了逐步输入、实际棋盘、预览与地形、撤销/重做、下一关、重开、动态空间中途备份恢复与继续通关。额外检查手机宽度布局。完整测试命令：

```powershell
node --test --test-reporter=dot tests/*.test.cjs
node scripts/check-campaign-browser.cjs 1100 infiniteExit
node scripts/check-campaign-browser.cjs 1100 infiniteEnter
node scripts/check-campaign-browser.cjs 1100 multiInfinite
```
