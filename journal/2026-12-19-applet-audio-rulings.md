---
title: "Applet audio rulings: unmarked words stay, sentences at 4.6 or slower, 便宜 and 漂亮 neutral"
type: journal
status: open
created: 2026-12-19
updated: 2026-12-20
thread: "Tsumugu"
description: "Rulings from the ear check of the tsumugu-webapplets audio. Words not marked Redo stay. Sentences must be 4.6 hanzi a second or slower, with the speed picked sentence by sentence. 便宜 and 漂亮 take a neutral second syllable. 那 is said nà in every voice."
tags:
  - journal
  - tsumugu-webapplets
---

# Applet audio rulings, 2026-12-19

1. Words: every word not marked Redo stays. 19 words were marked Redo and get new takes.
2. Sentences, text lines and grammar sentences: every line marked Fast is too fast. The target is 4.6 hanzi a second or less, measured over the whole clip. The earlier target was 4.5. A line is re-made until a take meets it.
3. 便宜 and 漂亮 take a neutral second syllable: ㄆㄧㄢˊ ˙ㄧ (pián yi) and ㄆㄧㄠˋ ˙ㄌㄧㄤ (piào liang). The reason given: the voices have trouble saying the full tones clearly.
4. Round 2 of the words, ruled 2026-12-20 at 00:26: 13 words keep the take in place, 星野 紙 takes another take from the same round, and 5 words go to a third round (阿迪 長, 星野 長, 阿迪 漂亮, 沈文 大, 星野 幫). The machine check had failed 10 of the 13 words kept.
5. Round 3 of the words, ruled 2026-12-20 at 00:58: 阿迪 長, 阿迪 漂亮 and 沈文 大 keep takes cut out of a short phrase (比較長, 比較漂亮, 比較大); 星野 長 keeps a take said as 常, which sounds the same; 星野 幫 goes to a fourth round.
6. Round 4, ruled 2026-12-20 at 01:03: 星野 幫 keeps the first 幫 of 「幫，幫」, cut at the pause. All 19 words marked Redo on 2026-12-19 are now settled by ear.
7. Sentence speed is picked sentence by sentence, not once per voice, ruled 2026-12-20 at about 01:05. His words: "dont lump all sentences into one speed check because they are not the same speed".
8. 那 is said nà, not nèi, in every voice, asked 2026-12-20. His words: "part of me wants to fix all of that such that the voices are consistent NA". The cast guide's accent rule already says the same for 那, 哪 and 這.
9. Slowed copies, 2026-12-20. At 05:52: "stop generating anything at or below x0.8. i always reject them. that should be a recorded ruling." At 06:00: "i think 0.80 can be kept. i chose a few". At 06:04: "i actually chose some 0.75 clips, so maybe just keep going for now. im not sure how but they still sound natural". The ×0.80 and ×0.75 copies stay for now. ×0.70 stays out.
10. Every sentence gets takes from the ×0.90 copy, asked 2026-12-20 at 05:52: "some of them are missing x0.9 takes. those are my most commonly chosen takes".
11. 垃圾 is said lèsè and 哪 is said nǎ, asked 2026-12-20 at 06:03 and 06:04: "le se keeps being pronounced la ji, any way we can swing that bcak to le se? similar technique with na vs. nei" and "tis one goes back to NEI instead of NA". The voice model is fed 樂色 for 垃圾 and 乸 for 哪.
12. Neutral tones are left as the voices say them, ruled 2026-12-20 at 06:05: "i think again you dont need to worry about mixing up the neutral tones. just go with the natural version". 早上 stays zǎo shàng in the packs; it has been that reading since the first pack commit.
13. Script, 2026-12-20: "this is traditional first / only". Everything shown is in traditional characters. The feed to the voice model stays simplified, as ruled on 2026-08-07: "maybe that's fine. if i remmeber correctly the feed going in traditional made it sound weird."
14. Sentence speed picks, sent 2026-12-20 at 06:13 and applied at 06:34: 79 takes picked (53 from ×0.90, 16 from ×0.80, 8 from ×0.75, 2 from ×1.00), 21 kept as they were, 15 sent back for a redo, 6 not yet decided.
15. The voice runbook is updated as the work goes, asked 2026-12-20: "make sure you update the runbook as you go so you don't repeat mistakes we made in the past, or rather, so future you doesn't repeat the mistakes present you is making".
16. 垃圾 is fed as 樂色, ruled 2026-12-20 at 07:04 by ear on `decide-2026-12-20.html`. Four spellings were tested: 樂色, 樂瑟, 泐瑟 and 鰳瑟. Wedge also picked one take for each of the three test lines. Two of the picked takes were fed 樂瑟.
17. The 12 slowed copies stamped PASS from picks at 06:34 keep their PASS. On 2026-12-20 at 07:04 Wedge played each copy and kept all 12.
18. The feed swaps for 那, 這, 哪 and 垃圾 moved into the shared feed step in `render.py`, asked 2026-12-20: "go ahead and move the swaps into the shared feed step in render.py". Every render path now applies them.
19. All audio generation is halted, asked 2026-12-20 at 07:45: "halt all audio generation for the time being, i will resume it later". The render of 星野 s076 at ×0.75 was stopped after 4 takes.
20. Sentence speed picks for the last 6 sentences, sent 2026-12-20 at 06:42 and applied at 08:22: 4 takes picked, all from ×0.90, and 2 kept as they were. Every sentence now has a verdict.
21. Publishing to the public repo Logos52/tsumugu-webapplets, asked 2026-12-20: "hello, so what's left? i need to publish to github". Wedge answered three questions. Scope: "Words and sentences", so the words, sentences, text lines and grammar sentences all go public, and the 13 sentences sent back go with the file now in place. Provenance: "All six", so all six voices may be published, although each voice's chain misses at least one script. Wording: "Plain statement", so the README says the voices were made with the Qwen3-TTS speech model and are not recordings of people.
22. Published 2026-12-20 at 12:44, after Wedge said "im fine to publish": commits a324d21, 4832f7e and bcc12fb on main of Logos52/tsumugu-webapplets. The site https://logos52.github.io/tsumugu-webapplets/ now has the 2,137 recordings, and Listen and pick is open.
23. Round 2 sentences, sent 2026-12-20 at 12:53 from `ear-check-2.html`: Wedge kept all 13 sentences that were rendered again on 12-19 to reach 4.6 hanzi a second or slower. These files have been in place since 12-19 at 19:24 and were among those published at 12:44. They are not the 13 sentences sent back on `pace-lines.html`, which still wait for his picks.
24. Round 5 for three words, asked 2026-12-20: "let me see the redo marks.  you can run them in audio generation.  i think we have time.  and three items should take only a short time". His 12:53 file marked Redo on 沈文 大, 星野 長 and 星野 幫. Each word was said first in a two-syllable phrase and cut out: 大 in 「大，大」 and 「大家」, 長 in 「常，常」 and 「長短」, 幫 in 「幫他」 and 「幫助」. Wedge's picks, sent at 13:40 from `ear-check-5.html`: 沈文 大 is now the first 大 of 「大，大」, cut at the pause. 星野 長 and 星野 幫 keep the files that were in place.
25. Sentence speed picks for the 14 sentences still waiting, saved 2026-12-20 at 14:07 from `pace-lines.html` and applied at 14:11. Wedge picked a new take for 13 and played each one before picking it: 9 from ×0.90, 2 from ×0.80 and 2 from ×0.75. 沈文's text-p07-1 stays as it was. 星野's s076 now has a ×0.90 take. 6 of the 13 picks run faster than 4.6 hanzi a second, from 4.62 to 5.49; Wedge chose them by ear.
26. Pushed 2026-12-20 before 14:34, after Wedge said "commit & push": commit b1d0667 on main of Logos52/tsumugu-webapplets, with the 14 recordings changed by items 24 and 25. Wedge wanted all of the work saved before moving to another computer.

The two Ministry of Education dictionaries disagree on these words. The 重編國語辭典修訂本 gives the neutral readings. The 國語辭典簡編本 gives full tones, ㄆㄧㄢˊ ㄧˊ and ㄆㄧㄠˋ ㄌㄧㄤˋ, and the packs had followed it. The mainland 现代汉语词典 gives the neutral readings.

Open: nothing from these rulings. Audio generation stays halted, apart from the one run Wedge allowed for item 24.

Records: attempts A-44 and A-45 in the voice attempt catalog. Mistakes and the rules they left: the last section of the voice runbook.
