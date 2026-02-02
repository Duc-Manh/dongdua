// --- 1. DỮ LIỆU HÌNH ẢNH KHÔNG GIAN ---
const spaceData = {
  floor1: ["/images/floor1.jpg"],
  floor2: [
    "/images/floor2.jpg",
    "/images/floor2-1.jpg",
    "/images/floor2-2.jpg",
  ],
};

let currentCat = "floor1";
let currentIndex = 0;

// --- 2. CÁC HÀM ĐIỀU KHIỂN OVERLAY (ĐÃ GỘP CHUNG) ---
function toggleMenu(show) {
  toggleOverlay("menuOverlay", show);
}
function toggleMap(show) {
  toggleOverlay("mapOverlay", show);
}
function toggleContact(show) {
  toggleOverlay("contactOverlay", show);
}
function toggleFeedback(show) {
  toggleOverlay("feedbackOverlay", show);
}

function toggleSpace(show) {
  toggleOverlay("spaceOverlay", show);
  if (show) updateGallery();
}

// Hàm dùng chung để xử lý hiển thị/ẩn và chặn cuộn trang
function toggleOverlay(id, show) {
  const el = document.getElementById(id);
  if (show) {
    el.classList.remove("hidden");
    el.classList.add("flex"); // Đảm bảo dùng flex để căn giữa modal
    if (id === "menuOverlay") el.classList.add("active"); // Riêng menu dùng class active
    document.body.style.overflow = "hidden";
  } else {
    el.classList.add("hidden");
    el.classList.remove("flex", "active");
    document.body.style.overflow = "auto";
  }
}

// --- 3. XỬ LÝ SLIDER KHÔNG GIAN ---
function changeCategory(cat) {
  currentCat = cat;
  currentIndex = 0;
  updateGallery();
  // Cập nhật style nút tầng
  document.getElementById("btn-floor1").classList.remove("bg-[#7d4427]/10");
  document.getElementById("btn-floor2").classList.remove("bg-[#7d4427]/10");
  document.getElementById("btn-" + cat).classList.add("bg-[#7d4427]/10");
}

function nextImage() {
  currentIndex = (currentIndex + 1) % spaceData[currentCat].length;
  updateGallery();
}

function prevImage() {
  currentIndex =
    (currentIndex - 1 + spaceData[currentCat].length) %
    spaceData[currentCat].length;
  updateGallery();
}

function updateGallery() {
  const imgElement = document.getElementById("spaceMainImage");
  const counterElement = document.getElementById("imageCounter");
  if (!imgElement) return;

  imgElement.style.opacity = 0;
  setTimeout(() => {
    imgElement.src = spaceData[currentCat][currentIndex];
    counterElement.innerText = `${currentIndex + 1} / ${spaceData[currentCat].length}`;
    imgElement.style.opacity = 1;
  }, 200);
}

// --- 4. XỬ LÝ GỬI GÓP Ý (FORMSUBMIT) ---
async function handleSendFeedback(event) {
  event.preventDefault();
  const form = event.target;
  const btn = document.getElementById("submitBtn");
  const content = document.getElementById("feedbackContent").value;

  btn.disabled = true;
  btn.innerText = "ĐANG GỬI...";

  const formData = new FormData();
  formData.append("Nội dung nhận được", content);
  formData.append("_subject", "Góp ý mới từ website Đong Đưa");
  formData.append("_captcha", "false");

  try {
    const response = await fetch(
      "https://formsubmit.co/ajax/tranducmanh.dn@gmail.com",
      {
        method: "POST",
        body: formData,
      },
    );

    if (response.ok) {
      alert("Cảm ơn bạn! Góp ý đã được gửi thành công.");
      form.reset();
      toggleFeedback(false);
    } else {
      alert("Không thể gửi góp ý, vui lòng thử lại sau.");
    }
  } catch (error) {
    alert("Lỗi kết nối mạng.");
  } finally {
    btn.disabled = false;
    btn.innerText = "GỬI GÓP Ý";
  }
}

// --- 5. SỰ KIỆN PHÍM BẤM (DÙNG CHUNG) ---
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    toggleMenu(false);
    toggleMap(false);
    toggleSpace(false);
    toggleContact(false);
    toggleFeedback(false);
  }
});
