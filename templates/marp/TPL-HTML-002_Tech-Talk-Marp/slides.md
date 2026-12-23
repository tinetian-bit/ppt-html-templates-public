---
marp: true
theme: tech-clean
paginate: true
header: "TPL-HTML-002 · 极简技术分享模板"
footer: "Marp Markdown Slides · v1.0"
---

<!-- _class: lead -->

# 极简技术分享模板
## 适用于技术方案评审、AI 工具教学与团队内训

主讲人 / 团队名称 · 2026 年 12 月

---

## 01 / 背景与痛点

- **信息分散**：技术方案与演示稿脱节，文档更新后 PPT 还要重画
- **维护成本高**：多人协作改二进制演示文稿容易冲突
- **复用困难**：希望用纯文本 Markdown 管理，一次编写导出 HTML / PDF / PPTX

---

## 02 / 架构示意图

![w:860](./assets/diagram.svg)

---

## 03 / 代码与命令示例

```bash
# 使用 Marp CLI 导出独立 HTML 与 PDF
npx @marp-team/marp-cli slides.md --theme ./themes/tech-clean.css -o dist/slides.html
npx @marp-team/marp-cli slides.md --theme ./themes/tech-clean.css --pdf -o dist/slides.pdf
```

---

## 04 / 方案对比表

| 维度 | 传统 PPTX | Marp Markdown |
| :--- | :--- | :--- |
| 版本控制 | 二进制难 diff | 纯文本，Git 友好 |
| 排版一致性 | 依赖手动对齐 | CSS 主题全局锁定 |
| 导出格式 | PPTX / PDF | HTML / PDF / PPTX |

---

<!-- _class: lead -->

# Q & A
## 感谢参与本次技术分享
