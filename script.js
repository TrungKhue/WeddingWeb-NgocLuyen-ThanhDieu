/**
 * ======================================================================
 * DỰ ÁN: THIỆP CƯỚI ONLINE NGỌC LUYẾN & THANH DIỆU
 * MỤC LỤC CÁC CHỨC NĂNG CHÍNH TRONG FILE JAVASCRIPT:
 * 1. CONFIG & DUMMY DATA   : Khởi tạo mốc ngày cưới và dữ liệu mẫu lưu bút (Dòng 20-35)
 * 2. SPLASH SCREEN & MUSIC : Xử lý hoạt ảnh mở hai cánh cửa và phát nhạc nền (Dòng 37-80)
 * 3. SCROLL REVEAL OBSERVER: Intersection Observer làm hiệu ứng xuất hiện khi cuộn (Dòng 82-120)
 * 4. CALENDAR & COUNTDOWN  : Thay đổi mốc đếm ngược động và hiển thị chọn ngày lịch (Dòng 122-210)
 * 5. LIGHTBOX ALBUM SLIDER : Trình thu phóng xem album ảnh cưới và chuyển ảnh kế tiếp (Dòng 212-265)
 * 6. VIDEO MODAL POPUP     : Bật phát video cưới trực tiếp dạng modal (Dòng 267-295)
 * 7. GIFT BANK COPY        : Sao chép nhanh số tài khoản ngân hàng và hiện thông báo toast (Dòng 297-345)
 * 8. RSVP FORM SUBMIT      : Xác thực thông tin biểu mẫu tham dự tiệc và lưu localStorage (Dòng 347-395)
 * 9. GUESTBOOK BOARD       : Nhập, render động danh sách lời chúc lưu bút từ localStorage (Dòng 397-455)
 * 10. CANVAS BLOSSOM EFFECT: Hiệu ứng rơi rụng của tuyết & cánh hoa đào hồng bằng Canvas (Dòng 457-530)
 * 11. CUSTOM POPUP ALERT   : Hộp thoại popup thông báo chung thay thế SweetAlert (Dòng 532-570)
 * ======================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
    // ----------------------------------------------------
    // 1. CONFIGURATION & CONSTANTS
    // ----------------------------------------------------
    // Mốc thời gian tổ chức tiệc cưới nhà trai (24/10) và nhà gái (25/10)
    const GROOM_DATE = new Date("2026-08-08T10:30:00").getTime();
    const BRIDE_DATE = new Date("2026-08-07T17:00:00").getTime();
    let currentWeddingDate = GROOM_DATE; // Mặc định đích đếm ngược ban đầu là nhà trai

    // Dữ liệu mẫu khởi tạo sổ lưu bút nếu chưa có thông tin
    const DUMMY_WISHES = [
        { name: "Anh Tuấn & Minh Hạnh", content: "Chúc hai bạn trăm năm hạnh phúc, đầu bạc răng long! Đám cưới quá đẹp luôn.", time: "09/07/2026 09:15" },
        { name: "Bạn thân đại học", content: "Mừng ngày vui của hai bạn! Chúc hai đứa luôn giữ được ngọn lửa tình yêu nồng cháy như ngày đầu nhé.", time: "08/07/2026 21:30" },
        { name: "Chị Thảo (Đồng nghiệp)", content: "Chúc mừng hạnh phúc hai em! Chúc tổ ấm mới luôn ngập tràn tiếng cười và niềm vui.", time: "08/07/2026 14:02" }
    ];

    // ----------------------------------------------------
    // 2. DOM ELEMENTS
    // ----------------------------------------------------
    // Cửa intro chào khách
    const splashScreen = document.getElementById("splash-screen");
    const btnOpen = document.querySelector(".btn-open");

    // Trình phát nhạc nền
    const audioControl = document.getElementById("audio-control");
    const btnAudio = document.getElementById("btn-audio");
    const bgAudio = document.getElementById("bg-audio");

    // Đồng hồ đếm ngược
    const countDays = document.getElementById("days");
    const countHours = document.getElementById("hours");
    const countMins = document.getElementById("mins");
    const countSecs = document.getElementById("secs");

    // Thu phóng ảnh album
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = lightbox.querySelector("img");
    const lightboxClose = lightbox.querySelector(".lightbox-close");
    const lightboxPrev = lightbox.querySelector(".lightbox-prev");
    const lightboxNext = lightbox.querySelector(".lightbox-next");
    const galleryItems = document.querySelectorAll(".gallery-item");
    let currentGalleryIndex = 0;

    // Video Modal phát clip
    const videoModal = document.getElementById("video-modal");
    const videoIframe = document.getElementById("video-iframe");
    const videoModalClose = videoModal.querySelector(".video-modal-close");
    const videoCards = document.querySelectorAll(".video-card");

    // Modal hộp quà & tài khoản
    const giftModal = document.getElementById("gift-modal");
    const giftModalClose = giftModal.querySelector(".gift-modal-close");
    const btnShowGifts = document.querySelectorAll(".btn-show-gift, .event-btn-gift");
    const btnCopies = document.querySelectorAll(".btn-copy");
    const toastMsg = document.getElementById("toast-message");

    // Biểu mẫu RSVP
    const rsvpForm = document.getElementById("rsvp-form");

    // Biểu mẫu lưu bút
    const guestbookForm = document.getElementById("guestbook-form");
    const guestNameInput = document.getElementById("guest-name");
    const guestWishInput = document.getElementById("guest-wish");
    const wishesListContainer = document.getElementById("wishes-list");

    // Hộp thoại popup thông báo chung
    const modalAlert = document.getElementById("modal-alert");
    const btnAlertClose = document.getElementById("btn-alert-close");
    const alertTitle = document.getElementById("alert-title");
    const alertText = document.getElementById("alert-text");
    const alertIcon = document.getElementById("alert-icon");

    // ----------------------------------------------------
    // 3. SPLASH SCREEN & MUSIC PLAYBACK
    // ----------------------------------------------------

    /**
     * Kích hoạt mở hai cánh cửa màu đỏ chào mừng, đồng thời khởi chạy nhạc nền
     * Liên quan tới: .btn-open (HTML), #splash-screen (HTML/CSS), #bg-audio (HTML)
     */
    if (btnOpen && splashScreen) {
        btnOpen.addEventListener("click", () => {
            // Phát nhạc nền (khắc phục chính sách ngăn chặn tự động phát của trình duyệt)
            if (bgAudio) {
                bgAudio.play()
                    .then(() => {
                        btnAudio.classList.add("playing");
                        btnAudio.querySelector("i").className = "fas fa-music";
                    })
                    .catch(err => console.log("Yêu cầu autoplay nhạc nền bị từ chối:", err));
            }

            // Thêm class để trượt cánh cửa trái/phải ra hai bên mép màn hình
            splashScreen.classList.add("opened");

            // Hiển thị nút điều khiển âm thanh ở góc trang
            if (audioControl) {
                audioControl.style.display = "block";
            }

            // Xóa phần tử cửa intro khỏi dòng chảy hiển thị để có thể cuộn trang sau 1.5s
            setTimeout(() => {
                splashScreen.style.display = "none";
                document.body.style.overflowY = "auto";

                // Kiểm tra hiển thị ngay các phần tử lọt vào màn hình đầu tiên
                checkReveal();
            }, 1500);
        });
    }

    // Khóa cuộn trang khi cửa đang đóng
    if (splashScreen && splashScreen.style.display !== "none") {
        document.body.style.overflowY = "hidden";
    }

    /**
     * Bật hoặc tắt phát nhạc nền khi click vào nút trôi nổi ở góc dưới
     * Liên quan tới: #btn-audio (HTML), #bg-audio (HTML)
     */
    if (btnAudio && bgAudio) {
        btnAudio.addEventListener("click", () => {
            if (bgAudio.paused) {
                bgAudio.play();
                btnAudio.classList.add("playing");
                btnAudio.querySelector("i").className = "fas fa-music";
            } else {
                bgAudio.pause();
                btnAudio.classList.remove("playing");
                btnAudio.querySelector("i").className = "fas fa-volume-mute";
            }
        });
    }

    // ----------------------------------------------------
    // 4. SCROLL REVEAL ANIMATION (Intersection Observer)
    // ----------------------------------------------------
    const revealElements = document.querySelectorAll(".reveal");

    /**
     * Kiểm tra vị trí của các khối có class '.reveal' để thêm lớp '.is-visible' làm hoạt ảnh xuất hiện
     * Liên quan tới: .reveal (HTML/CSS), .is-visible (CSS)
     */
    function checkReveal() {
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const viewHeight = window.innerHeight;
            if (rect.top <= viewHeight * 0.85 && rect.bottom >= 0) {
                el.classList.add("is-visible");
            }
        });
    }

    // Ưu tiên sử dụng IntersectionObserver API để tối ưu hiệu năng render khi cuộn trang
    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    revealObserver.unobserve(entry.target); // Bỏ theo dõi khi đã hiển thị xong
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px"
        });

        revealElements.forEach(el => {
            revealObserver.observe(el);
        });
    } else {
        // Dự phòng cho trình duyệt cũ không hỗ trợ Intersection Observer
        window.addEventListener("scroll", checkReveal);
        checkReveal();
    }

    // ----------------------------------------------------
    // 5. COUNTDOWN TIMER & WEDDING SIDE SWITCHER
    // ----------------------------------------------------
    const countdownTitle = document.getElementById("countdown-title");
    const tabBtns = document.querySelectorAll(".countdown-toggle-tabs .tab-btn");
    const btnSelectGroom = document.querySelector(".btn-select-groom");
    const btnSelectBride = document.querySelector(".btn-select-bride");
    const calDay24 = document.getElementById("cal-day-24");
    const calDay25 = document.getElementById("cal-day-25");
    const calDescSolar = document.getElementById("calendar-desc-solar");
    const calDescLunar = document.getElementById("calendar-desc-lunar");

    /**
     * Chuyển đổi trạng thái hiển thị lịch cưới và đích đếm ngược giữa Nhà Trai (24/10) và Nhà Gái (25/10)
     * @param {string} side - Chọn nhà tổ chức tiệc: 'groom' hoặc 'bride'
     * Liên quan tới: .countdown-toggle-tabs (HTML), .calendar-table (HTML), #countdown-title (HTML)
     */
    function switchWeddingSide(side) {
        if (side === "groom") {
            currentWeddingDate = GROOM_DATE;
            // Kích hoạt tab Nhà Trai tương ứng
            tabBtns.forEach(btn => {
                if (btn.getAttribute("data-side") === "groom") btn.classList.add("active");
                else btn.classList.remove("active");
            });
            // Đánh dấu vòng tròn đỏ ngày 24 trên bảng lịch
            if (calDay24) calDay24.classList.add("wedding-day");
            if (calDay25) calDay25.classList.remove("wedding-day");
            // Cập nhật thông tin ngày cưới dương lịch và âm lịch nhà trai
            if (calDescSolar) calDescSolar.innerText = "Thứ Bảy, ngày 08 tháng 08 năm 2026";
            if (calDescLunar) calDescLunar.innerText = "(Nhằm ngày 26 tháng 06 năm Bính Ngọ âm lịch)";
            // Đổi nhãn tiêu đề đồng hồ
            if (countdownTitle) countdownTitle.innerText = "ĐẾM NGƯỢC LỄ THÀNH HÔN (NHÀ TRAI)";
        } else {
            currentWeddingDate = BRIDE_DATE;
            // Kích hoạt tab Nhà Gái tương ứng
            tabBtns.forEach(btn => {
                if (btn.getAttribute("data-side") === "bride") btn.classList.add("active");
                else btn.classList.remove("active");
            });
            // Đánh dấu vòng tròn đỏ ngày 25 trên bảng lịch
            if (calDay24) calDay24.classList.remove("wedding-day");
            if (calDay25) calDay25.classList.add("wedding-day");
            // Cập nhật thông tin ngày cưới dương lịch và âm lịch nhà gái
            if (calDescSolar) calDescSolar.innerText = "Thứ Sáu, ngày 07 tháng 08 năm 2026";
            if (calDescLunar) calDescLunar.innerText = "(Nhằm ngày 25 tháng 06 năm Bính Ngọ âm lịch)";
            // Đổi nhãn tiêu đề đồng hồ
            if (countdownTitle) countdownTitle.innerText = "ĐẾM NGƯỢC LỄ VU QUY (NHÀ GÁI)";
        }
        updateCountdown(); // Cập nhật lại ngay lập tức giao diện
    }

    // Đăng ký sự kiện click trực tiếp trên các nút tab chuyển đổi nhà trai/nhà gái
    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const side = btn.getAttribute("data-side");
            switchWeddingSide(side);
        });
    });

    // Cho phép click chọn ngày trực tiếp trên các ô số 24 và 25 của tấm lịch
    if (calDay24) {
        calDay24.addEventListener("click", () => switchWeddingSide("groom"));
    }
    if (calDay25) {
        calDay25.addEventListener("click", () => switchWeddingSide("bride"));
    }

    // Đăng ký sự kiện chuyển trạng thái khi click hai nút xem lịch nhanh ở phần Video cưới
    if (btnSelectGroom) {
        btnSelectGroom.addEventListener("click", () => switchWeddingSide("groom"));
    }
    if (btnSelectBride) {
        btnSelectBride.addEventListener("click", () => switchWeddingSide("bride"));
    }

    /**
     * Tính toán khoảng cách thời gian còn lại đến đám cưới và cập nhật số hiển thị đồng hồ đếm ngược
     * Liên quan tới: #days, #hours, #mins, #secs (HTML)
     */
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = currentWeddingDate - now;

        if (distance < 0) {
            if (countDays) countDays.innerText = "00";
            if (countHours) countHours.innerText = "00";
            if (countMins) countMins.innerText = "00";
            if (countSecs) countSecs.innerText = "00";
            if (countdownTitle) countdownTitle.innerText = "LỄ THÀNH HÔN ĐÃ DIỄN RA";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        if (countDays) countDays.innerText = String(days).padStart(2, "0");
        if (countHours) countHours.innerText = String(hours).padStart(2, "0");
        if (countMins) countMins.innerText = String(minutes).padStart(2, "0");
        if (countSecs) countSecs.innerText = String(seconds).padStart(2, "0");
    }

    setInterval(updateCountdown, 1000);
    updateCountdown(); // Chạy khởi tạo ban đầu ngay lập tức

    // ----------------------------------------------------
    // 6. LIGHTBOX IMAGE GALLERY
    // ----------------------------------------------------
    if (galleryItems.length > 0 && lightbox) {
        // Thu thập toàn bộ danh sách đường dẫn ảnh cưới trong album
        const imagesList = Array.from(galleryItems).map(item => item.getAttribute("data-src") || item.querySelector("img").src);

        // Đăng ký click cho từng ảnh để mở popup thu phóng
        galleryItems.forEach((item, index) => {
            item.addEventListener("click", () => {
                currentGalleryIndex = index;
                showLightbox(imagesList[currentGalleryIndex]);
            });
        });

        /**
         * Mở hiển thị khung ảnh phóng to tràn màn hình
         * @param {string} src - Đường dẫn hình ảnh được chọn
         * Liên quan tới: #lightbox (HTML/CSS)
         */
        function showLightbox(src) {
            lightboxImg.src = src;
            lightbox.style.display = "flex";
            document.body.style.overflow = "hidden"; // Khóa cuộn trang nền
        }

        /**
         * Đóng khung xem ảnh lớn phóng to
         * Liên quan tới: #lightbox (HTML/CSS)
         */
        function closeLightbox() {
            lightbox.style.display = "none";
            document.body.style.overflow = "";
        }

        /**
         * Xem ảnh cưới kế tiếp trong album danh sách
         * Liên quan tới: .lightbox-next (HTML)
         */
        function nextImage() {
            currentGalleryIndex = (currentGalleryIndex + 1) % imagesList.length;
            lightboxImg.src = imagesList[currentGalleryIndex];
        }

        /**
         * Xem ảnh cưới phía trước trong album danh sách
         * Liên quan tới: .lightbox-prev (HTML)
         */
        function prevImage() {
            currentGalleryIndex = (currentGalleryIndex - 1 + imagesList.length) % imagesList.length;
            lightboxImg.src = imagesList[currentGalleryIndex];
        }

        // Bắt sự kiện các nút điều khiển của Lightbox
        lightboxClose.addEventListener("click", closeLightbox);
        lightboxNext.addEventListener("click", nextImage);
        lightboxPrev.addEventListener("click", prevImage);

        // Đóng khi click vào khoảng trống nền tối bên ngoài ảnh
        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        // Bắt sự kiện bàn phím (Mũi tên sang trái/phải để chuyển ảnh, phím Esc để đóng)
        document.addEventListener("keydown", (e) => {
            if (lightbox.style.display === "flex") {
                if (e.key === "ArrowRight") nextImage();
                if (e.key === "ArrowLeft") prevImage();
                if (e.key === "Escape") closeLightbox();
            }
        });
    }

    // ----------------------------------------------------
    // 7. VIDEO MODAL POPUP
    // ----------------------------------------------------
    if (videoCards.length > 0 && videoModal) {
        // Đăng ký sự kiện mở modal khi click vào các video card thumbnail
        videoCards.forEach(card => {
            card.addEventListener("click", () => {
                const videoUrl = card.getAttribute("data-video-url");
                if (videoUrl) {
                    videoIframe.src = videoUrl;
                    videoModal.style.display = "flex";
                    document.body.style.overflow = "hidden"; // Khóa cuộn trang
                }
            });
        });

        /**
         * Đóng Modal trình phát video cưới
         * Liên quan tới: #video-modal (HTML), #video-iframe (HTML)
         */
        function closeVideoModal() {
            videoModal.style.display = "none";
            videoIframe.src = ""; // Làm sạch src để ngừng phát âm thanh video ẩn
            document.body.style.overflow = "";
        }

        videoModalClose.addEventListener("click", closeVideoModal);

        // Đóng khi click ngoài khoảng trống của Modal phát video
        videoModal.addEventListener("click", (e) => {
            if (e.target === videoModal) {
                closeVideoModal();
            }
        });
    }

    // ----------------------------------------------------
    // 8. GIFT BANK DETAILS MODAL & COPY FUNCTION
    // ----------------------------------------------------
    if (giftModal) {
        // Mở popup thông tin số tài khoản của cô dâu chú rể
        btnShowGifts.forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.preventDefault();
                giftModal.style.display = "flex";
                document.body.style.overflow = "hidden";
            });
        });

        /**
         * Đóng popup hiển thị tài khoản mừng cưới
         * Liên quan tới: #gift-modal (HTML/CSS)
         */
        function closeGiftModal() {
            giftModal.style.display = "none";
            document.body.style.overflow = "";
        }

        giftModalClose.addEventListener("click", closeGiftModal);

        giftModal.addEventListener("click", (e) => {
            if (e.target === giftModal) {
                closeGiftModal();
            }
        });

        // Bắt sự kiện sao chép tài khoản ngân hàng khi click nút "Sao chép số TK"
        btnCopies.forEach(btn => {
            btn.addEventListener("click", () => {
                const textToCopy = btn.getAttribute("data-copy");
                navigator.clipboard.writeText(textToCopy)
                    .then(() => {
                        showToast("Đã sao chép số tài khoản!");
                    })
                    .catch(err => {
                        console.error("Không thể copy bằng navigator.clipboard: ", err);
                        // Cách dự phòng cho trình duyệt cũ
                        const tempEl = document.createElement("textarea");
                        tempEl.value = textToCopy;
                        document.body.appendChild(tempEl);
                        tempEl.select();
                        document.execCommand("copy");
                        document.body.removeChild(tempEl);
                        showToast("Đã sao chép số tài khoản!");
                    });
            });
        });

        /**
         * Hiển thị thông báo nổi (toast message) nhỏ biến mất sau 2 giây
         * @param {string} message - Nội dung thông báo hiển thị
         * Liên quan tới: #toast-message (HTML/CSS)
         */
        function showToast(message) {
            if (toastMsg) {
                toastMsg.innerText = message;
                toastMsg.classList.add("show");
                setTimeout(() => {
                    toastMsg.classList.remove("show");
                }, 2000);
            }
        }
    }

    // ----------------------------------------------------
    // 9. RSVP FORM SUBMISSION
    // ----------------------------------------------------
    if (rsvpForm) {
        rsvpForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            const guestName = document.getElementById("rsvp-name").value.trim();
            const attendance = document.querySelector('input[name="rsvp-attendance"]:checked');
            const guestCount = document.getElementById("rsvp-count").value;
            const relationship = document.getElementById("rsvp-relation").value;
            const message = document.getElementById("rsvp-message").value.trim();

            // Kiểm tra dữ liệu
            if (!guestName) {
                showAlert("error", "Thiếu thông tin", "Vui lòng nhập Họ và tên của bạn.");
                return;
            }

            if (!attendance) {
                showAlert("error", "Thiếu thông tin", "Vui lòng chọn trạng thái tham dự.");
                return;
            }

            // ==========================
            // TELEGRAM BOT
            // ==========================
            const BOT_TOKEN = "8846070621:AAFj3zhYAcrK3EAOuUVd-2hJz0rdbzVJB_w";
            const CHAT_ID = "-5323426755";

            const status =
                attendance.value === "yes"
                    ? "✅ Có tham dự"
                    : "❌ Không tham dự";

            const text = `
🎉 <b>KHÁCH XÁC NHẬN THAM DỰ</b>

👤 <b>Họ và tên:</b> ${guestName}

💒 <b>Trạng thái:</b> ${status}

👥 <b>Số lượng khách:</b> ${guestCount}

🤝 <b>Mối quan hệ:</b> ${relationship || "Không nhập"}

💌 <b>Lời nhắn:</b>
${message || "Không có"}

🕒 <b>Thời gian:</b>
${new Date().toLocaleString("vi-VN")}
`;

            try {
                const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        chat_id: CHAT_ID,
                        text: text,
                        parse_mode: "HTML"
                    })
                });

                const result = await res.json();

                if (!result.ok) {
                    throw new Error(result.description);
                }

                rsvpForm.reset();

                showAlert(
                    "success",
                    "Xác nhận thành công",
                    attendance.value === "yes"
                        ? "Cảm ơn bạn đã xác nhận tham dự. Hẹn gặp bạn trong ngày vui của chúng mình ❤️"
                        : "Cảm ơn bạn đã gửi lời chúc đến cô dâu chú rể ❤️"
                );

            } catch (error) {
                console.error(error);

                showAlert(
                    "error",
                    "Gửi thất bại",
                    "Không thể gửi xác nhận. Vui lòng thử lại sau."
                );
            }
        });
    }

    // ----------------------------------------------------
    // 10. GUESTBOOK BOARD (PERSISTENT VIA LOCALSTORAGE)
    // ----------------------------------------------------

    /**
     * Đọc danh sách lời chúc từ LocalStorage của trình duyệt
     * @returns {Array} Danh sách các lời chúc đã lưu trữ
     */
    function getWishes() {
        let wishes = localStorage.getItem("wedding_wishes");
        if (!wishes) {
            // Khởi tạo các lời chúc mặc định ban đầu nếu bộ nhớ trống rỗng
            localStorage.setItem("wedding_wishes", JSON.stringify(DUMMY_WISHES));
            return DUMMY_WISHES;
        }
        return JSON.parse(wishes);
    }

    /**
     * Dựng và vẽ danh sách lời lưu bút chúc phúc ra giao diện
     * Liên quan tới: #wishes-list (HTML), .wish-item (CSS)
     */
    function renderWishes() {
        if (!wishesListContainer) return;
        const wishes = getWishes();
        wishesListContainer.innerHTML = "";

        // Đảo chiều mảng để hiển thị lời chúc mới gửi lên đầu tiên
        [...wishes].reverse().forEach(wish => {
            const item = document.createElement("div");
            item.className = "wish-item";
            item.innerHTML = `
                <div class="wish-header">
                    <span class="wish-name">${escapeHTML(wish.name)}</span>
                    <span class="wish-time">${wish.time}</span>
                </div>
                <div class="wish-content">${escapeHTML(wish.content)}</div>
            `;
            wishesListContainer.appendChild(item);
        });
    }

    /**
     * Chuẩn hóa loại bỏ mã độc HTML đầu vào để chống lỗ hổng bảo mật XSS
     * @param {string} str - Chuỗi nhập vào cần chuẩn hóa
     * @returns {string} Chuỗi an toàn sau chuẩn hóa
     */
    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g,
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag] || tag)
        );
    }

    // Gửi lưu bút mới lên hệ thống bảng tin
    if (guestbookForm) {
        guestbookForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = guestNameInput.value.trim();
            const content = guestWishInput.value.trim();

            if (!name || !content) {
                showAlert("error", "Thiếu thông tin", "Vui lòng nhập Tên và Lời chúc của bạn nhé!");
                return;
            }

            // Thiết lập chuỗi thời gian gửi định dạng dd/mm/yyyy hh:mm
            const now = new Date();
            const dateStr = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

            const newWish = { name, content, time: dateStr };

            const wishes = getWishes();
            wishes.push(newWish);
            localStorage.setItem("wedding_wishes", JSON.stringify(wishes));

            // Reset các ô nhập của biểu mẫu lưu bút
            guestNameInput.value = "";
            guestWishInput.value = "";

            // Vẽ lại danh sách cập nhật lời chúc
            renderWishes();

            // Hiển thị hộp popup cảm ơn khách
            showAlert("success", "Đã gửi lời chúc", "Cảm ơn bạn rất nhiều vì lời chúc ngọt ngào dành cho hai vợ chồng!");
        });
    }

    // Khởi chạy vẽ danh sách lời chúc lưu bút ban đầu
    renderWishes();

    // ----------------------------------------------------
    // 11. CUSTOM POPUP ALERT SYSTEM
    // ----------------------------------------------------

    /**
     * Hiển thị hộp thoại Modal thông báo thay thế thư viện SweetAlert
     * @param {string} type - Loại thông báo: 'success' hoặc 'error'
     * @param {string} title - Tiêu đề in đậm của popup
     * @param {string} text - Chi tiết nội dung thông báo
     * Liên quan tới: #modal-alert (HTML/CSS)
     */
    function showAlert(type, title, text) {
        if (!modalAlert) return;

        // Gán biểu tượng tương ứng
        if (type === "success") {
            alertIcon.className = "fas fa-heart modal-alert-icon";
            alertIcon.style.color = "var(--color-pink-dark)";
        } else {
            alertIcon.className = "fas fa-exclamation-circle modal-alert-icon";
            alertIcon.style.color = "#E07A5F";
        }

        alertTitle.innerText = title;
        alertText.innerText = text;

        modalAlert.style.display = "flex";

        // Hoạt ảnh zoom phóng to nhẹ khung modal thông báo sau 10ms
        setTimeout(() => {
            modalAlert.querySelector(".modal-alert-content").style.transform = "scale(1)";
        }, 10);
    }

    /**
     * Đóng và ẩn hộp thoại thông báo popup
     * Liên quan tới: #modal-alert (HTML/CSS)
     */
    function closeAlert() {
        if (modalAlert) {
            modalAlert.querySelector(".modal-alert-content").style.transform = "scale(0.9)";
            setTimeout(() => {
                modalAlert.style.display = "none";
            }, 150);
        }
    }

    if (btnAlertClose) {
        btnAlertClose.addEventListener("click", closeAlert);
    }

    // Đóng popup khi click vào vùng trống bên ngoài
    if (modalAlert) {
        modalAlert.addEventListener("click", (e) => {
            if (e.target === modalAlert) {
                closeAlert();
            }
        });
    }

    // ----------------------------------------------------
    // 12. CANVAS BLOSSOM/SNOW EFFECT
    // ----------------------------------------------------
    const canvas = document.getElementById("snow-canvas");
    if (canvas) {
        const ctx = canvas.getContext("2d");
        let particles = [];
        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        // Lắng nghe thay đổi kích cỡ trình duyệt để cập nhật size canvas tương ứng
        window.addEventListener("resize", () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        /**
         * Lớp cấu trúc định dạng một hạt rơi (hạt tuyết trắng hoặc cánh hoa anh đào hồng)
         */
        class Particle {
            constructor() {
                this.reset();
            }

            /**
             * Đặt lại trạng thái ngẫu nhiên của hạt khi rơi hết màn hình
             */
            reset() {
                this.x = Math.random() * width;
                this.y = Math.random() * -height - 10;
                this.r = Math.random() * 3 + 2; // Bán kính hạt từ 2px đến 5px

                this.d = Math.random() * 50 + 20;    // Trọng lượng riêng biệt
                this.vy = Math.random() * 1.5 + 0.8; // Tốc độ rơi thẳng đứng
                this.vx = Math.random() * 0.6 - 0.3; // Tốc độ trôi dạt do gió nhẹ

                // Trộn lẫn ngẫu nhiên giữa cánh đào hồng phấn và bông tuyết trắng mờ
                const isPink = Math.random() > 0.55;
                if (isPink) {
                    this.color = `rgba(253, 226, 228, ${Math.random() * 0.4 + 0.4})`; // Cánh hoa hồng pastel
                } else {
                    this.color = `rgba(255, 255, 255, ${Math.random() * 0.5 + 0.4})`; // Bông tuyết trắng
                }

                this.swing = Math.random() * 0.05 + 0.01; // Tốc độ đung đưa qua lại
                this.swingAngle = Math.random() * Math.PI * 2;
            }

            /**
             * Cập nhật vị trí hạt mỗi frame hình
             */
            update() {
                this.y += this.vy;
                this.swingAngle += this.swing;
                this.x += this.vx + Math.sin(this.swingAngle) * 0.4;

                // Tự động khởi tạo lại hạt khi đã rơi thoát khỏi vùng nhìn thấy
                if (this.y > height + 10 || this.x > width + 10 || this.x < -10) {
                    this.reset();
                }
            }

            /**
             * Vẽ hạt lên khung hình canvas
             */
            draw() {
                ctx.beginPath();
                ctx.fillStyle = this.color;
                ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2, true);
                ctx.fill();
            }
        }

        // Tạo ra tối đa 40 hạt rơi lững lờ để bảo đảm tính thẩm mỹ, tránh rối mắt
        const totalParticles = 40;
        for (let i = 0; i < totalParticles; i++) {
            particles.push(new Particle());
        }

        /**
         * Vòng lặp vẽ vô tận bằng requestAnimationFrame để hiển thị hạt rơi mượt mà
         */
        function animate() {
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.update();
                p.draw();
            }

            requestAnimationFrame(animate);
        }

        animate();
    }
});
