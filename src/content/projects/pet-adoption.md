---
title: 宠物领养管理系统
summary: 帮助救助团队审核领养申请，安排七天、百日和年度回访，及时跟进异常情况。
kind: 团队项目
date: 2026-12-31
published: true
featured: true
cover: /images/library.png
repo: https://github.com/syj5732/pet-adoption-management-system
tags: [Vue 3, Spring Boot, MySQL]
---

一只猫有了新家，谁会记得在一周后问问它吃得好不好？这套系统把领养和回访放在一起。管理员通过申请时，系统就会生成第一条回访任务。

## 一次审核会改变哪些记录？

领养人提交申请后，宠物进入审核中状态。管理员通过申请时，后端在同一个事务里更新申请单、标记宠物已领养，并安排七天后的回访。如果申请被驳回，宠物就会重新开放申请。

## 前后端怎样认出同一份申请？

系统使用长整型 ID 关联宠物、申请与回访。部分 ID 超出了 JavaScript 能精确表示的整数范围。前端在 Axios 收到响应时用 `json-bigint` 将大整数读成字符串，保留原始编号。可以在 [前端请求模块](https://github.com/syj5732/pet-adoption-management-system/blob/main/frontend/src/utils/request.js) 查看实现。
