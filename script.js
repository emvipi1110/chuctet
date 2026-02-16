document.addEventListener('DOMContentLoaded', () => {
    /* --- Dữ liệu lời chúc --- */
    const wishes = [
        "Năm mới Tết đến - Rước hên vào nhà - Quà cáp bao la - Mọi nhà no đủ - Vàng bạc đầy hũ - Gia chủ phát tài!",
        "Chúc mừng năm mới! Chúc bạn 12 tháng phú quý, 365 ngày phát tài, 8760 giờ sung túc, 525600 phút thành công.",
        "Năm mới chúc nhau sức khỏe nhiều - Bạc tiền rủng rỉnh thoải mái tiêu - Gia đình hạnh phúc bè bạn quý - Thanh thản vui chơi mọi buổi chiều.",
        "Tiền chi rủng rỉnh - Vàng vô ào ào - Sức khỏe dồi dào - Vạn sự như ý - Cung hỷ phát tài!",
        "Tống cựu nghênh tân - Vạn sự cát tường - Toàn gia hạnh phúc.",
        "Cung chúc tân xuân phước vĩnh cửu - Chúc trong gia quyến được an khương - Tân niên lai đáo đa phú quý - Xuân đến an khương vạn thọ tường.",
        "Chào năm mới! Chúc bạn luôn hoan hỉ, sức khỏe bền bỉ, công danh hết ý, tiền vào bạc tỉ, tiền ra ri rỉ.",
        "Năm mới chúc bạn: Đau đầu vì nhà giàu - Mệt mỏi vì học giỏi - Buồn phiền vì nhiều tiền - Ngang trái vì xinh gái!",
        "Chúc mọi người năm mới hay ăn chóng béo, tiền nhiều như kẹo, tình chặt như keo, dẻo dai như mèo, mịn màng trắng trẻo!",
        "Chúc bạn: 1 bầu trời sức khỏe, 1 biển cả tình thương, 1 đại dương tình cảm, 1 điệp khúc tình yêu, 1 người yêu chung thủy, 1 tình bạn mênh mông."
    ];

    /* --- Âm thanh Background --- */
    const audio = document.getElementById('bg-music');
    // const startBtn = document.getElementById('start-btn'); // Không cần nút này nữa

    /* --- Xử lý Màn hình Chào (Splash Screen) --- */
    const splashScreen = document.getElementById('splash-screen');
    const mainContainer = document.getElementById('main-container');
    const agreeBtn = document.getElementById('agree-btn');
    const refuseBtn = document.getElementById('refuse-btn');

    // Nút "Hái Lộc Ngay" -> Vào ứng dụng
    if (agreeBtn) {
        agreeBtn.addEventListener('click', () => {
            // 1. Phát nhạc
            audio.play().catch(err => console.log("Audio play failed:", err));

            // 2. Ẩn màn hình chào
            splashScreen.classList.add('fade-out');

            // 3. Hiện màn hình chính sau khi hiệu ứng mờ kết thúc
            setTimeout(() => {
                mainContainer.classList.remove('hidden');
                triggerFireworks(); // Bắn pháo hoa chào mừng
            }, 500);
        });
    }

    // Nút "Thôi bận lắm" -> Chạy trốn!
    const runAway = () => {
        // Tính toán vị trí ngẫu nhiên trong màn hình
        // Trừ đi kích thước nút để không bị tràn ra ngoài
        const x = Math.random() * (window.innerWidth - refuseBtn.offsetWidth);
        const y = Math.random() * (window.innerHeight - refuseBtn.offsetHeight);

        // Gán vị trí mới (phải dùng fixed để chạy khắp màn hình)
        refuseBtn.style.position = "fixed";
        refuseBtn.style.left = `${x}px`;
        refuseBtn.style.top = `${y}px`;
    };

    if (refuseBtn) {
        refuseBtn.addEventListener('mouseover', runAway); // Cho máy tính (vừa chạm vào là chạy)
        // refuseBtn.addEventListener('touchstart', runAway); // (Tự chọn: bỏ dòng này nếu muốn người dùng mobile có cơ hội bấm trúng)

        refuseBtn.addEventListener('click', (e) => {
            e.preventDefault();
            // Thông báo "dằn mặt" yêu thương
            alert("không còn lựa chọn nào đâu hái lộc đi mấy cục cưng a9 của anh");
            // Sau đó nút biến mất luôn
            refuseBtn.style.display = 'none';
        });
    }

    /* --- Xử lý Lì Xì & Modal --- */
    const envelopes = document.querySelectorAll('.envelope');
    const modal = document.getElementById('wish-modal');
    const wishText = document.getElementById('wish-text');
    const closeBtn = document.querySelector('.close-btn');

    envelopes.forEach(env => {
        env.addEventListener('click', function () {
            if (this.classList.contains('opened')) return; // Nếu đã mở thì bỏ qua

            // 1. Đánh dấu đã mở
            this.classList.add('opened');
            this.querySelector('.lucky-symbol').textContent = "Đã nhận";

            // 2. Chọn lời chúc ngẫu nhiên
            const randomWish = wishes[Math.floor(Math.random() * wishes.length)];
            wishText.textContent = randomWish;

            // 3. Hiển thị Modal
            modal.classList.remove('hidden');

            // 4. Bắn pháo hoa
            triggerFireworks();
        });
    });

    // Đóng Modal
    closeBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    // Click ra ngoài để đóng modal
    window.addEventListener('click', (e) => {
        if (e.target == modal) {
            modal.classList.add('hidden');
        }
    });

    /* --- Hiệu ứng Pháo Hoa (Canvas) --- */
    const canvas = document.getElementById('fireworks');
    const ctx = canvas.getContext('2d');
    let particles = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor(x, y, color) {
            this.x = x;
            this.y = y;
            this.color = color;
            // Vận tốc ngẫu nhiên bung ra mọi hướng
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 5 + 2;
            this.vx = Math.cos(angle) * speed;
            this.vy = Math.sin(angle) * speed;
            this.alpha = 1; // Độ trong suốt
            this.decay = Math.random() * 0.02 + 0.01; // Tốc độ mờ
            this.gravity = 0.05; // Trọng lực nhẹ
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;
            this.vy += this.gravity;
            this.alpha -= this.decay;
        }

        draw() {
            ctx.globalAlpha = this.alpha;
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function triggerFireworks() {
        // Tạo nhiều đợt pháo hoa
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                createExplosion(
                    Math.random() * canvas.width,
                    Math.random() * canvas.height * 0.7 // Nổ ở phần trên màn hình
                );
            }, i * 300);
        }

        if (!isAnimating) {
            animate();
        }
    }

    function createExplosion(x, y) {
        const colors = ['#ff0000', '#ffd700', '#00ff00', '#00ffff', '#ff00ff'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        for (let i = 0; i < 50; i++) { // 50 hạt mỗi vụ nổ
            particles.push(new Particle(x, y, color));
        }
    }

    let isAnimating = false;
    function animate() {
        if (particles.length === 0) {
            isAnimating = false;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            return;
        }

        isAnimating = true;
        requestAnimationFrame(animate);

        // Tạo hiệu ứng vệt mờ (trail effect)
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.globalCompositeOperation = 'source-over';

        for (let i = particles.length - 1; i >= 0; i--) {
            particles[i].update();
            particles[i].draw();
            if (particles[i].alpha <= 0) {
                particles.splice(i, 1);
            }
        }
    }
});
