---
name: remotion-captions
description: 字幕转写、显示与动画。
category: content
tags: [remotion, captions, video]
version: 4.0.547
author: magpie
license: 见原文
source_url: ""
---

> 收录自本机 magpie 技能库（`~/.config/magpie/library/skills/remotion-captions`），正文保留原文，外部 references/ 与 scripts/ 未一并纳入。

All captions must be processed in JSON. The captions must use the [`Caption`](https://www.remotion.dev/docs/captions/caption.md) type which is the following:

```ts
import type { Caption } from "@remotion/captions";
```

This is the definition:

```ts
type Caption = {
  text: string;
  startMs: number;
  endMs: number;
  timestampMs: number | null;
  confidence: number | null;
  pageBreakAfter?: boolean;
};
```

## Generating captions

To transcribe video and audio files to generate captions, load the [transcribe-captions.md](transcribe-captions.md) file for more instructions.

## Displaying captions

To display captions in your video, load the [display-captions.md](display-captions.md) file for more instructions.

## Importing captions

To import captions from a .srt file, load the [import-srt-captions.md](import-srt-captions.md) file for more instructions.

## Post-creation

After you're done, load this skill: Remotion Best Practices (`remotion-best-practices` skill)

If not already done, open the Remotion Studio, unless instructed otherwise.
