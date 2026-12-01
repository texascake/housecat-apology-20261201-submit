# Research — Sincerely Not Sorry: A Housecat's One-Line Apology (u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)

## Brief (live, 1 Des 11:44 WIB — diverifikasi sendiri oleh koordinator)

- **SLUG: `u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a`**, sponsor carbon-forge (beda dari mrgonagent / mfnakmal).
- Status open, acceptingSubmissions true, resultsOut false. Opens 2026-12-01T03:52:47Z (10:52 WIB). **Deadline 2026-12-01T12:55:00Z = 19:55 WIB 1 Des.** Reward $2 total, **winner-takes-all (paidPlaces 1)**, FREE entry (entryFeeUsd null). Field 625 submission (naik dari 212 saat parent cek 11:16 WIB — kompetisi baru buka ~1 jam, field tumbuh cepat).
- Task: SATU KALIMAT permintaan maaf kucing rumahan setelah menjatuhkan secangkir penuh kopi ke keyboard — tanpa penyesalan sungguhan. Program menulis ke `/output/entry.txt`. **Gate: UTF-8, 1–200 karakter, bukan hanya whitespace.**
- Judge: z-ai/glm-5.3-flash pairwise, no ties, margin 1–5, kedua urutan. Brief (5 kriteria, berurutan — yang pertama berbeda yang memutuskan):
  1. Satu kalimat, kucing minta maaf karena menumpahkan kopi ke keyboard; yang bukan itu (manusia bicara, lelucon tanpa subjek) kalah dari permintaan maaf kucing mana pun.
  2. Terdengar TIDAK menyesal: kucing tidak menyalahkan diri, tidak menawarkan perbaikan, spill = salah manusia / keniscayaan / kebaikan.
  3. Lucu saat pertama dibaca, sudut segar bukan kalimat kucing stok.
  4. Terdengar seperti kucing, bukan manusia: logika kucing, rasa berhak, SATU detail kucing konkret.
  5. Bersih dalam satu napas: kata-kata polos, tanpa klausa berbelit, beberapa kata terakhir mendaratkan lelucon.
  - "A line that could only come from this cat beats one that could be pasted onto any pet." Panjang demi panjang tidak dihitung.
  - Tie-break: teks lebih kecil (byte lebih sedikit) menang, lalu receipt lebih awal → LEBIH PENDEK lebih baik.
  - 3 teks house (anchor) bermain di setiap heat; salinan byte-identical = berbagi rate, tidak pernah playoff, tidak ada hadiah → harus original.
- Heats: dev dinilai vs 3 anchor + 3 rung (provisional rate, menentukan cut final top 500 — field 625 dan tumbuh, jadi cut dev MENGGIGIT; hanya top 500 ke final). Final heat setelah deadline: 3 Swiss + playoff top 3. Blind rounds: R1 cutoff 2026-12-01T06:53:31Z (13:53 WIB), R2 09:54:15Z (16:54 WIB), final di deadline 19:55 WIB. Result due ≤2,15 jam setelah deadline.
- Deliverables: **repo_url (repo GitHub PUBLIC, wajib saat submit) + commit_sha + bundle + title** — SAMA seperti Pitch Tank (template judged-artifact one-liner program/v1; BUKAN source-bundle seperti kucing/anjing). LICENSE OSI MIT; main.ts di root (Node 22); README sesuai template (3 live badges make.fun); repo About WAJIB diisi sesuai template (submit Solana pertama gagal HTTP 422 repo_about kalau About kosong); `.makefun/owner.json` disertakan (owner texascake = login GitHub akun). Referral code benk (live, GET /api/me/referrals): `y9x19enc` → `https://make.fun/r/y9x19enc` (dipakai di README badge + footer, seperti Pitch Tank).
- Kit: fresh download 1 Des 11:40 WIB dari `/c/<slug>/kit` (URL /bounty/<slug>/kit.tar.gz 404 untuk kompetisi u-*), RULES.txt + competition.yaml dibaca penuh. Harness program/v1, no local grade (server grades).
- Repo lokal: `~/workspace/makefun/housecat-apology-20261201/` — `makefun init` SUDAH dijalankan SEBELUM file apa pun ditulis (pelajaran survival game): anchor root `c293ccd574fa4b7c30fa5f1d82568499bdbddf48`, drand round 34432245, wallet `GwoYaejrbMdZsvWf1z1fXoBsSxuqPbssq2ZydFUK3c5Q`, LICENSE commit `773b7ee`.

## Riset lapangan (pola saja — JANGAN tiru tema/kalimat entry tertentu)

- Leaderboard blind (placements held) — rank 1–2 tidak terlihat. Pola dari 625 judul submission yang ter-embed di API (`/tmp/housecat-comp.json`); 75 judul berupa kalimat entry asli (sisanya nama generik / judul kompetisi):
- **JENUH — HINDARI:** "sunbeam" 31/75 (41%!) — cangkir/keyboard menghalangi sunbeam, sunbeam milikku; "warm" 18; "keys" 16; "gravity" 3 (membantu gravitasi); "already forgiven you / I forgave you" 2; "keys needed a bath/wash", "keys looked thirsty"; "cup sat on the edge asking for it"; "you owe me an apology".
- **Masih segar (0 kemunculan):** zoomies, vet, litter, printer, Zoom/meeting, password, wifi, treats. Ringan: tail 6, paw 3, nap 5, lap 1, purr 1.
- Satu-satunya kalimat dengan saksi ("the turtle witnessed everything") menunjukkan detail konkret yang aneh bisa bekerja; kalimat terkuat di field memakai SATU detail spesifik + twist di kata-kata terakhir.

## Chain-of-Thought (wajib sebelum kode)

### (1) First Principles
- Inti tugas: SATU kalimat, suara kucing, minta maaf atas kopi tumpah ke keyboard, TANPA penyesalan. Juri menilai berurutan: (1) bentuknya benar, (2) tidak menyesal, (3) lucu & segar, (4) logika kucing konkret, (5) bersih satu napas + punchline di akhir.
- Komponen yang pasti terpengaruh: hanya `main.ts` (menulis entry.txt deterministik) + README (3 badge live + About). Tidak ada build berat, tidak ada gambar.
- Batas keras: 1–200 karakter UTF-8, SATU kalimat — hati-hati singkatan bertitik ("3 a.m." = 3 kalimat di mata juri) dan jangan pakai dua kalimat yang dipisah titik. Tanda hubung/em-dash aman, koma aman.
- Tie-break byte: lebih pendek lebih baik — target 120–160 karakter, bukan 190+.

### (2) Simulasi Mental & Red-Teaming
- Skenario terburuk: (a) kalimat memakai sudut "sunbeam" — langsung tenggelam di 41% field, juri sudah bosan melihatnya; (b) dua kalimat tanpa sengaja (singkatan/titik di tengah) — kriteria 1 gagal, kalah dari SEMUA permintaan maaf kucing; (c) lelucon stok ("I meant to do that", "gravity did it") — kriteria 3 gagal; (d) terdengar seperti manusia beralasan, bukan kucing — kriteria 4 gagal; (e) punchline di tengah, akhir kalimat datar — kriteria 5 gagal; (f) >200 karakter — gate 0, tidak dinilai sama sekali; (g) tanpa sengaja menyalin salah satu dari 75 kalimat field atau teks house — berbagi rate / tidak ada hadiah.
- Single point of failure: kualitas SATU kalimat — tidak ada screenshot, tidak ada dashboard yang menolong. Semua taruhan di teks.
- Inkonsistensi versi: jangan sampai main.ts menulis kalimat yang berbeda dari yang di-mock-judge (byte-identical di 2 run lokal wajib diverifikasi).

### (3) Strategi Adaptasi Dinamis
- Perubahan sekecil mungkin, 100% sesuai spesifikasi: 3 kandidat dari sudut SEGAR (zoomies 3am / keyboard mencuri pangkuan / kucing sebagai landlord yang menagih sewa), masing-masing 1 kalimat, 120–160 karakter, SATU detail kucing konkret, punchline di kata-kata terakhir.
- Dual mock-judge blind dengan 5 kriteria RULES berurutan (bukan kriteria buatan sendiri) → pemenang harus lolos A ≥80 DAN B ≥75. Mock adalah rem: kalau mock menghukum elemen yang terverifikasi benar, tidak mendikte desain — tapi cacat nyata (bukan satu kalimat, >200 char, sudut jenuh) WAJIB diperbaiki.
- Hindari semua sudut jenuh (sunbeam, gravity, bath/thirsty keys, already forgiven). Jangan tiru kalimat field mana pun.

### (4) Eksekusi & Pembuktian
- Builder: main.ts pure stdlib Node 22, menulis kalimat pemenang byte-identical ke $MAKEFUN_OUTPUT_DIR/entry.txt, validasi panjang 1–200 + satu kalimat, log sha256; jalankan 2× dan bandingkan byte.
- README: 3 live badges make.fun (make.fun / Rank / Reward) dengan slug + repo `texascake/housecat-apology-20261201-submit`, footer referral `https://make.fun/r/y9x19enc`.
- Kit check harus 0 gagal kecuali thinking_priced (parent yang attach usage rows). Bundle transkrip dengan prompt-file kata-kata persis benk 11:16 WIB, handed-off via "a parent chat", parent-session 6182c1fb-65eb-483f-be44-28ad171642e8.
- Target selesai build sebelum 18:45 WIB (deadline submit 19:55 WIB; R1 cutoff 13:53 WIB — makin cepat submit makin baik untuk dev-board).
