// Lấy div preview và tất cả hình thu nhỏ
const preview = document.getElementById("preview");
const thumbnails = document.querySelectorAll(".thumbnail");

// Lưu trạng thái ban đầu
const defaultText = preview.textContent;
const defaultBackground = preview.style.backgroundImage;

// Hàm cập nhật preview khi hover
function updatePreview(event) {
    const img = event.target;
    console.log("Hover:", img.alt, img.src); // kiểm tra console
    preview.textContent = img.alt; // thay đổi văn bản
    preview.style.backgroundImage = `url(${img.src})`; // thay đổi hình nền
}

// Hoàn tác về trạng thái ban đầu khi chuột rời
function resetPreview() {
    preview.textContent = defaultText;
    preview.style.backgroundImage = defaultBackground;
}

// Thêm sự kiện hover và rời chuột cho tất cả thumbnails
thumbnails.forEach(img => {
    img.addEventListener("mouseover", updatePreview);
    img.addEventListener("mouseout", resetPreview);
});
