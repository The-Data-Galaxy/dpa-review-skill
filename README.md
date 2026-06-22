# dpa-review

`dpa-review` 是一个可安装、可回归、分阶段输出的数据处理协议审核 Skill，用于 DPA、数据处理附则和服务协议数据保护条款的第一轮审查支持。

当前发布版本：`v0.2.12`

## 这个仓库包含什么

- `dpa-review/`：可安装的 Codex Skill 源码。
- `RELEASE_NOTES.md`：中文发布说明、设计来源、能力边界和 benchmark 状态。
- `INSTALL.md`：安装和 smoke test 说明。
- `MANIFEST.md`：发布包清单。
- `CHECKSUMS.txt`：发布归档校验值。
- `dpa-review-v0.2.12.tar.gz`：GitHub release 用归档包。

## 安装

将 `dpa-review/` 目录复制到本机 Codex skills 目录：

```text
~/.codex/skills/dpa-review
```

然后重启或刷新 Codex，让 Skill 列表重新加载。

## 使用定位

这个 Skill 适合做：

- 供应商 DPA 准入初审；
- 客户 DPA 反审；
- SaaS 服务协议中的数据保护条款审查；
- AI / 产品数据使用、模型训练、去标识化数据复用条款审查；
- 子处理者、跨境传输、安全措施、删除返还、审计、泄露通知审查；
- 签署前内部升级和对外谈判准备。

它提供审核支持、风险识别和文本修改建议，不构成最终法律意见，也不替代合格律师或内部法律团队判断。

## 致谢

本项目参考并吸收了 Anthropic Claude for Legal 原版 DPA 审查能力，以及 CSlawyer / CSlawyer1985 在中国法和中文企业法务语境下的经验。具体说明见 `RELEASE_NOTES.md`。
