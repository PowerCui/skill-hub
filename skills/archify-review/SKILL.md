---
name: archify-review
description: 从价值、成本与影响三个角度审查 Archify 的 issue、PR 与代码，支撑有据可依的维护决策（仓库内部维护技能）。
category: dev
tags: [review, triage, maintenance, archify]
version: 0.1.0
author: tt-a1i
license: MIT
source_url: "https://github.com/tt-a1i/archify/tree/main/.agents/skills/archify-review"
---

# Archify Review

Judge whether a problem is worth addressing and an approach is worth maintaining over time.

- **Value**: Identify the real problem, who benefits, how often it occurs, its consequences, and whether it is worth addressing now.
- **Cost**: Consider implementation and verification effort, along with the future cost of understanding, changing, and maintaining the code. Prefer existing capabilities and keep the solution proportional to the problem.
- **Impact**: Identify affected behavior and modules, consequences for users and future development, and whether the change improves maintainability or adds coupling and constraints.

Consider maintainability, complexity, compatibility, performance, and other relevant concerns within these three dimensions, according to the specific problem.

Ground judgments in evidence: verify the target revision and relevant facts, distinguish direct verification from existing evidence and assumptions, and choose checks that resolve the key uncertainties.

Explain whether the work is worthwhile, the approach's cost and impact, any better alternatives, and unresolved questions that matter to the decision. Give reasons and scale the detail to the importance of each concern.

Start repository PR reviews with the [readiness gate](../../../REVIEWING.md#check-readiness-before-detailed-review) before detailed investigation or delegation. Continue with the impact-based review and visual comparison procedure in [REVIEWING.md](../../../REVIEWING.md); contribution requirements live in [CONTRIBUTING.md](../../../CONTRIBUTING.md).


---

> 来源：https://github.com/tt-a1i/archify/tree/main/.agents/skills/archify-review（原始路径：archify/.agents/skills/archify-review）
> 作者：tt-a1i · 许可：MIT · 配套文件已完整搬运至本目录。
