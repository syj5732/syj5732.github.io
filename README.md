# 薯条码头

[博客首页](https://syj5732.github.io/) · [关于海鸥](https://syj5732.github.io/about/) · [发布记录](https://github.com/syj5732/syj5732.github.io/actions/workflows/deploy.yml)

这里收录我做过的项目、实验和随笔。首个作品是团队开发的[宠物领养管理系统](https://syj5732.github.io/projects/pet-adoption/)。可以先看界面与回访流程，也可以[模拟一次领养](https://syj5732.github.io/projects/pet-adoption/demo/)，切换到管理员查看审核结果。

[完整项目源码与运行说明](https://github.com/syj5732/pet-adoption-management-system#readme)单独维护。博客用 Astro 生成静态页面，部署在 GitHub Pages。模拟体验使用虚构资料，所有选择只保留在当前页面的内存里，刷新或重置即可清空。

## 本地运行

使用 Node.js 24 和 npm。在仓库根目录执行以下命令。

```sh
npm ci
npm run dev
```

打开终端显示的本地地址。发布前可用以下命令检查申请和审核逻辑、构建静态页面、检查站内链接与常见隐私风险，再预览构建结果。

```sh
npm test
npm run build
npm run verify
npm run preview
```

## 新增内容

在 `src/content/` 下选择一个目录，新建以小写英文和短横线命名的 Markdown 文件。目录不存在时可直接新建。

| 目录 | 导航 | 示例路径 |
| --- | --- | --- |
| `projects` | 项目 | `projects/pet-adoption.md` |
| `lab` | 实验室 | `lab/one-button.md` |
| `research` | 科研 | `research/paper-notes.md` |
| `blog` | 随笔 | `blog/first-post.md` |

以项目为例，复制以下模板，替换标题、摘要、日期、仓库链接和正文。

```markdown
---
title: 我的新项目
summary: 一句话说明谁会使用它，以及它解决了什么问题。
date: 2027-01-01
published: false
featured: false
kind: 个人项目
tags: [JavaScript]
repo: https://github.com/OWNER/REPO
---

## 为什么做它

## 怎样使用

## 实现时遇到的问题
```

- 必填项为 `title`、`summary` 和 `date`。文章可以省略 `kind` 和 `repo`。需要封面时，将可公开的图片放进 `public/images/`，并填入 `cover: /images/文件名.png`。
- 准备好后设置 `published: true`。栏目有公开内容时自动出现，撤下最后一篇后自动隐藏。创建其他 GitHub 仓库不会自动生成博客文章。
- 项目设置 `featured: true` 后会在首页精选区展示。若没有手动精选，首页展示最新项目。最近更新会排除已精选的项目。
- 修改导航、联系方式或栏目名称可查看 [catalog.ts](src/lib/catalog.ts)。宠物领养的截图和流程由[详情页模板](src/pages/%5Bsection%5D/%5B...slug%5D.astro)渲染，模拟逻辑见 [adoption.mjs](src/lib/adoption.mjs)。

**公开范围**　`published: false` 仅控制页面生成。仓库中的文件、提交历史和 `public/` 里的资源仍可能被任何人访问。私人草稿放在已忽略的根目录 `drafts/` 或仓库外。推送前检查暂存清单、作者信息、截图、图片元数据和外链。自动检查无法替代人工审阅。

## 发布和恢复

1. 确认仓库 Settings → Pages 的来源为 GitHub Actions。只暂存本次修改的文件，用 `git diff --cached` 复核，提交后执行 `git push origin main`。
2. [发布工作流](.github/workflows/deploy.yml)在每次推送到 `main` 时安装依赖、运行测试、构建并检查产物。全部通过后才部署 `dist/`。在 Actions 中查看 build 和 deploy 两项记录。
3. 部署后用无痕窗口打开首页、更新过的内容和相关链接。发布失败时，先查看失败步骤的日志并核对当前线上版本，修复后重新推送。临时故障可在 Actions 里重跑。
4. 若已发布的修改需要撤回，用 `git log --oneline` 找到引入问题的提交，执行 `git revert <提交号>`，本地复验后推送恢复提交。再次确认部署结果与公开网址。
