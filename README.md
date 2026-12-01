# Placard from 3026 — entry

Program Node 22 untuk kompetisi make.fun
`u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae`.

Program ini menulis satu kalimat museum wall card dari tahun 3026 —
penjelasan deadpan tentang satu benda rumah tangga biasa tahun 2026
untuk arkeolog masa depan — ke `entry.txt` di direktori output.

## Menjalankan

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Di dalam sandbox grader, variabel `MAKEFUN_OUTPUT_DIR` sudah diatur ke
`/output`, sehingga program menulis ke `/output/entry.txt`.

## Keluaran

Satu file teks UTF-8, satu kalimat, 1–280 karakter, tanpa baris kosong.
