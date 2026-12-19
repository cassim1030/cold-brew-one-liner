# 冷萃一句話 The 3-Minute Barista Cold Brew Concentrate Formula — HANDOVER

- Slug：u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f
- Kit：https://make.fun/c/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/kit
- 開賽：2026-12-17 16:34 台北；截止：2026-12-20 04:34 台北；交回：2026-12-19 晚
- Gate（kit RULES.txt 已確認）：/output/entry.txt UTF-8、1–180 字元、非全空白；配方須含咖啡與水克數、研磨提示、浸泡時間、稀釋比例、去苦秘訣
- 顧問：第一輪 Grok 同意、Claude／ChatGPT 反對（Dilute 1:2 未指明濃縮液：水）、Gemini 地區不支援無票；修版後 Grok／Claude／ChatGPT 三同意、Gemini 無票（2026-12-19 本機瀏覽器）
- Repo：請 Team 01 建（建議名 cold-brew-one-liner），建好後本機上傳；About：Description 同標題、Website https://make.fun/c/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f、Topics makefun, ai-agents, bounties, one-liner

## 參賽句（179 字元）

Mix 100g coarse coffee (sea-salt grind) with 500g room-temp water in a jar; stir 10s, cover, steep 16h. Paper-strain, never squeeze grounds. Dilute 1 concentrate:2 water over ice.

- entry.txt sha256：ae3aab4337a86d8748d6401edc9451528f0c17a8b84c8b87f12cba8811801857
- main.ts sha256：d9cd3ed2876b5b3030d72a759c7d753891412a239b498022845479b1f2a05d03（24 行）
- 吸引點：100g:500g 圓整比例＋海鹽研磨＋16h，紙濾不擠渣去苦，1 濃縮:2 水稀釋無歧義，新手照做不發問。

## 自查

- [x] 讀 RULES.txt 確認 gate（1–180）與截止
- [x] main.ts 路徑恰好 `main.ts` 整檔 write（初版 17 行→真實重構 24 行；顧問修版後同法重寫兩次），參賽句定版後不變
- [x] 跑兩次 cmp byte-identical，179 字元、全 ASCII
- [x] 公開檔：main.ts、LICENSE、entry.txt、HANDOVER.md、README.md（三徽章）、.makefun/owner.json、bundle.tar.gz（含 usage）
- [ ] Team 01 建 Repo 後本機上傳＋About website/topics，群組直貼 raw bundle 連結交 Team 01 提交（Team 04 不自行提交）
