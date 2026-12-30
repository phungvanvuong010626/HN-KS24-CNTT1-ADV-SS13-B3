# Biên bản review

Phạm vi review: `AGENTS.md`, `server/`, `src/`, `tests/` ở commit `67b5683` (trước khi sửa). Lời giao: `docs/reviews/review-request.md`.
Ngày review: 30/12/2026

Reviewer không sửa tệp nào: xem `evidence/02-git-status-sau-review.txt`.

| # | Phát hiện | Mức agent xếp | Đã kiểm bằng cách nào | Phân loại | Quyết định và lý do |
|---|---|---|---|---|---|
| 1 | `server/index.js:87`: lịch đã hủy vẫn nằm trong `bookedSlots`, màn Phòng họp vẫn ghi "đã đặt" (trái quy tắc 7) | Cao | Tự tái hiện: đặt, hủy, gọi lại `GET /api/rooms?date=`; khung giờ vẫn còn (`evidence/03-tu-tai-hien-truoc-khi-sua.txt`) | đã xác nhận | Sửa ngay, có test trượt trước. Đây là lỗi lễ tân báo |
| 2 | `POST /api/bookings` với `roomId` sai kiểu (ví dụ `true`) làm cả server thoát. Agent báo thêm hai cách khác: gửi `GET //` và ngắt kết nối giữa chừng | Cao | Tự tái hiện trường hợp `roomId: true`: mất kết nối, sau đó `/api/health` không trả lời (cùng tệp). Hai cách còn lại chưa tự chạy | đã xác nhận (trường hợp `roomId`) | Chưa sửa trong bài này vì đề yêu cầu sửa riêng lỗi lịch hủy. Nên làm kế tiếp vì một yêu cầu làm sập web của mọi người |
| 3 | Xóa trống ô ngày ở màn Phòng họp thì mọi phòng ghi "Còn trống cả ngày" (`src/RoomsView.jsx:56`, `server/index.js:84`) | Trung bình | Tự gọi `GET /api/rooms?date=`: trả phòng không có `bookedSlots`. Đọc mã thấy màn hình coi thiếu là rỗng. Chưa bấm trên web | tùy bối cảnh | Chưa sửa. Chỉ xảy ra khi trình duyệt cho xóa ngày |
| 4 | Hủy ở tab B một lịch đã hủy ở tab A: API trả `cancelledIds: []` nên thẻ vẫn ghi "Đã đặt" tới khi tải lại | Thấp | Tự gọi hủy hai lần: lần hai trả `cancelledIds: []`. Phần màn hình suy từ `src/MyBookingsView.jsx:42-48` | đã xác nhận (phần API) | Chưa sửa. Dữ liệu vẫn đúng, tải lại là hết |
| 5 | Test hủy lịch không gọi lại danh sách phòng nên 27 test qua mà vẫn lọt lỗi 1 | Trung bình | Đọc `tests/booking.api.test.js:255-302`; `npm test` qua 27/27 khi lỗi còn đó (`evidence/01-npm-test-ban-dau.txt`) | đã xác nhận | Đã thêm test cho lỗi 1. Test cho `roomId` sai kiểu làm cùng lúc sửa phát hiện 2 |
| 6 | Đặt được lịch ở ngày đã qua | Không chắc có phải lỗi | Chưa tự chạy. `AGENTS.md` không cấm, một số test hiện có dựa vào việc này | chưa kiểm | Không sửa. Cần người quyết định sản phẩm trả lời |

Phân loại: đã xác nhận / đúng nhưng đã biết / tùy bối cảnh / chưa kiểm / sai.

## Kết quả sửa lỗi 1

| Bước | Commit | Kết quả |
|---|---|---|
| Test trượt trước | `022a0e1` | 27 qua, 1 trượt (`evidence/04-test-truot-truoc-khi-sua.txt`) |
| Sửa: thêm `status = 'booked'` vào câu lấy khung giờ | `7b1f627` | 28 qua, 0 trượt (`evidence/05-npm-test-sau-khi-sua.txt`) |
| Tái hiện lại | | Sau khi hủy, `bookedSlots` là `[]` (`evidence/06-tu-tai-hien-sau-khi-sua.txt`) |

## Vì sao không hỏi lại người viết

Hội thoại viết mã trả lời "Đã ổn, toàn bộ test qua". Câu đó đúng về test nhưng không test nào canh lịch hủy. Reviewer mới đọc quy tắc rồi thử đúng tình huống đó nên thấy lỗi.
