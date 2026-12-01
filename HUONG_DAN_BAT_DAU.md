# Đọc tiếp Reelhouse / TMDB

Giữ bản TMDB và giao diện tối/vàng đang có. Mở bằng Live Server, không mở file://
để crypto.subtle và các request hoạt động đúng môi trường.

## Luồng dữ liệu

- `storage.js`: đọc/ghi JSON, danh sách tài khoản hash và phiên chưa hết hạn.
- `config.js`: URL TMDB/ảnh/ngôn ngữ/key. Không sao chép key vào tài liệu.
- `api.js`: getData kiểm tra HTTP; chi tiết trả một object, danh sách trả results.
- `home.js`: trang chủ, tìm/thể loại, chi tiết, phim liên quan, watchlist và bình luận.

Card dẫn `movie.html?id=ID`. `loadMovie` dùng fetchMovieDetails rồi render.
Phim liên quan gọi `/movie/ID/similar`; lỗi phần này không làm mất chi tiết.
Các khu vực danh sách có thông báo lỗi và nút thử lại.

Tìm kiếm trim và giới hạn 80 ký tự, có số thứ tự request để chặn kết quả cũ.
Nội dung nguồn được escape khi ghép HTML; nhận xét dùng textContent.

## Tài khoản và tương tác

`register.js` giữ salt/hash cũ, kiểm tra form trước khi tạo tài khoản.
`login.js` so hash, giữ giới hạn số lần sai và thời hạn phiên.
Lưu trữ/hash lỗi phải báo và bật lại nút; phiên không chứa mật khẩu/hash.

Watchlist dùng key theo email. Bình luận dùng key theo ID phim.
Khi gửi/xóa phải kiểm tra lại phiên; lưu lỗi giữ nội dung đang nhập.
Chỉ người viết đang đăng nhập mới có thể xóa nhận xét của mình ở mức demo.

## Thứ tự nạp

- Trang chủ/chi tiết: storage -> config -> api -> home.
- Đăng ký/đăng nhập: storage -> register hoặc login.

Bốn trang HTML chính vẫn là index, movie, login và register.
File JS cũ trùng chức năng đã được bỏ, không cần nạp thêm script tham khảo.

Xem `NOTE_REVIEW_CUA_THAY.txt` để thực hành từng tình huống.
Tất cả tài khoản/watchlist/nhận xét vẫn là demo localStorage, chưa có backend.
