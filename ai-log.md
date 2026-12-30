# Nhật ký giao việc

Agent: Claude Code (Opus 5.6). Agent chính soạn lời giao, tái hiện, viết test, sửa mã và soạn tài liệu. Reviewer là một agent con mới với ngữ cảnh trống, không phải một cửa sổ chat do người mở tay.

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Dán nguyên đề Bài 03, trong đó có: "Mở hội thoại mới, tự viết lời giao review. Không kể cho reviewer biết lỗi nằm ở đâu."; "Giao agent sửa riêng lỗi lịch đã hủy, có test trượt trước." | Lời giao review, biên bản, commit test `022a0e1`, commit sửa `7b1f627` | Chạy `npm test` trước và sau khi sửa (`evidence/04`, `05`) |
| 2 | Lời giao cho reviewer, nguyên văn ở `docs/reviews/review-request.md` | 5 phát hiện và 1 điểm không chắc, ghi trong `docs/reviews/review-report.md` | `git status` sau review (`evidence/02`); chạy `evidence/tai-hien.mjs` cho phát hiện 1, 2, 3, 4 |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: reviewer nói về màn hình (phát hiện 1, 3, 4) nhưng chỉ suy từ mã, không mở trình duyệt.
- Phát hiện bằng cách nào: reviewer tự ghi rõ "suy từ mã" vì lời giao yêu cầu phân biệt đã chạy với suy đoán.
- Đã xử lý và kiểm lại ra sao: chạy lại phần API của từng phát hiện, và ghi trong biên bản phần nào chưa bấm trên web.
