# dpa-review v0.2.13 发布说明

发布日期：2026-06-22

这是一次开源发布元数据修正版本，Skill 审查逻辑和 benchmark 结果不变。

## 本次更新

- 增加 Apache-2.0 开源协议。
- 将项目定位、设计来源、独特性、benchmark 状态和适用场景前移到 `README.md`，让 GitHub 首页承担主要宣传和说明功能。
- 保留 `RELEASE_NOTES.md` 作为版本变更记录。
- 发布包升级为 `dpa-review-v0.2.13.tar.gz`。

## 与 v0.2.12 的关系

`v0.2.13` 是 `v0.2.12` 的发布包装修正版本，不改变 DPA 审查流程、输出结构、playbook、benchmark 任务或 benchmark 结论。

## Benchmark 状态

沿用 `v0.2.12` 的通过结果：

```text
task_all_pass_rate: 100%
criterion_pass_rate: 100%
automatic_failure_count: 0
regression_failure_count: 0
```

## 安装方式

见 `INSTALL.md`。

## 法律声明

本项目提供审核支持、风险识别和文本修改建议，不构成最终法律意见，也不替代合格律师或内部法律团队判断。
