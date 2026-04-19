// --- DỮ LIỆU CÂU HỎI ---
// Bạn có thể thêm, sửa, xóa câu hỏi tại đây.
const myQuestions = [
    {
        question: "1. Đoàn TNCS Hồ Chí Minh được thành lập vào ngày, tháng, năm nào?",
        answers: {
            a: "26/03/1930",
            b: "26/03/1931",
            c: "30/04/1975",
            d: "19/05/1941"
        },
        correctAnswer: "b"
    },
    {
        question: "2. Ai là người đầu tiên làm Bí thư thứ nhất Trung ương Đoàn?",
        answers: {
            a: "Nguyễn Chí Thanh",
            b: "Nguyễn Lam",
            c: "Vũ Quang",
            d: "Đặng Quốc Bảo"
        },
        correctAnswer: "a"
    },
    {
        question: "3. Tác giả của bài hát 'Thanh niên làm theo lời Bác' là ai?",
        answers: {
            a: "Lưu Hữu Phước",
            b: "Hoàng Hòa",
            c: "Diệp Minh Tuyền",
            d: "Trần Long Ẩn"
        },
        correctAnswer: "b"
    }
    // Thêm câu hỏi theo mẫu trên
];

// --- CÁC BIẾN QUẢN LÝ ĐỐI TƯỢNG ---
const loginScreen = document.getElementById('login-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const quizContainer = document.getElementById('quiz-container');

// --- HÀM 1: BẮT ĐẦU LÀM BÀI ---
function startQuiz() {
    const name = document.getElementById('username').value;
    const userClass = document.getElementById('userclass').value;

    // Kiểm tra xem đã nhập thông tin chưa
    if (name.trim() === "" || userClass.trim() === "") {
        alert("Vui lòng nhập đầy đủ Họ tên và Đơn vị!");
        return;
    }

    // Hiển thị thông tin thí sinh
    document.getElementById('display-name').innerText = name;

    // Chuyển màn hình
    loginScreen.classList.add('hide');
    quizScreen.classList.remove('hide');

    // Hiển thị câu hỏi
    buildQuiz();
}

// --- HÀM 2: XÂY DỰNG GIAO DIỆN CÂU HỎI ---
function buildQuiz() {
    const output = [];

    myQuestions.forEach((currentQuestion, questionNumber) => {
        const answers = [];

        // Duyệt qua các đáp án (a, b, c, d)
        for(letter in currentQuestion.answers){
            // Tạo HTML cho mỗi đáp án
            answers.push(
                `<label>
                    <input type="radio" name="question${questionNumber}" value="${letter}">
                    ${letter.toUpperCase()}: ${currentQuestion.answers[letter]}
                </label>`
            );
        }

        // Tạo HTML cho toàn bộ câu hỏi và đáp án
        output.push(
            `<div class="question-block">
                <div class="question-text">${currentQuestion.question}</div>
                <div class="answers-list">${answers.join('')}</div>
            </div>`
        );
    });

    // Chèn HTML vào container
    quizContainer.innerHTML = output.join('');
}

// --- HÀM 3: NỘP BÀI VÀ TÍNH ĐIỂM ---
function submitQuiz() {
    // Thu thập các container đáp án từ quiz
    const answerContainers = quizContainer.querySelectorAll('.answers-list');

    // Theo dõi số câu trả lời đúng
    let numCorrect = 0;

    // Duyệt qua từng câu hỏi
    myQuestions.forEach((currentQuestion, questionNumber) => {
        // Tìm câu trả lời đã chọn
        const answerContainer = answerContainers[questionNumber];
        const selector = `input[name=question${questionNumber}]:checked`;
        const userAnswer = (answerContainer.querySelector(selector) || {}).value;

        // Nếu câu trả lời đúng
        if(userAnswer === currentQuestion.correctAnswer){
            numCorrect++;
        }
    });

    // Hiển thị kết quả
    showResults(numCorrect);


}

// --- HÀM 4: HIỂN THỊ MÀN HÌNH KẾT QUẢ VÀ BẮN PHÁO HOA ---
function showResults(numCorrect) {
    // 1. Chuyển màn hình (Mã cũ)
    quizScreen.classList.add('hide');
    resultScreen.classList.remove('hide');

    // 2. Điền thông tin kết quả (Mã cũ)
     const name = document.getElementById('username').value;
    document.getElementById('username-test').innerText = name;
    
    const total = myQuestions.length;
    const numWrong = total - numCorrect;
    const percent = Math.round((numCorrect / total) * 100);

    document.getElementById('correct-count').innerText = numCorrect;
    document.getElementById('wrong-count').innerText = numWrong;
    
    const totalElements = document.querySelectorAll('.total-questions');
    totalElements.forEach(el => el.innerText = total);

    document.getElementById('score-percent').innerText = percent;

    // =========================================
    // 3. THÊM HIỆU ỨNG BẮN PHÁO HOA TỪ 2 BÊN
    // =========================================
    
    // Thiết lập thời gian bắn (ví dụ: bắn trong 3 giây)
    var duration = 3 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    // Tạo vòng lặp bắn liên tục trong khoảng thời gian duration
    var interval = setInterval(function() {
      var timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval); // Dừng bắn khi hết thời gian
      }

      var particleCount = 50 * (timeLeft / duration);
      
      // Bắn từ bên TRÁI (góc 60 độ, hướng lên và sang phải)
      confetti(Object.assign({}, defaults, { 
        particleCount, 
        origin: { x: 0, y: 0.7 }, // Gốc bắn: sát cạnh trái, hơi thấp xuống
        angle: 60, // Góc bắn
        spread: 55, // Độ rộng vòi phun
        colors: ['#28a745', '#ffc107', '#007bff'] // Màu sắc tùy chọn (Xanh lá, Vàng, Xanh dương)
      }));
      
      // Bắn từ bên PHẢI (góc 120 độ, hướng lên và sang trái)
      confetti(Object.assign({}, defaults, { 
        particleCount, 
        origin: { x: 1, y: 0.7 }, // Gốc bắn: sát cạnh phải, hơi thấp xuống
        angle: 120, // Góc bắn
        spread: 55, // Độ rộng vòi phun
        colors: ['#dc3545', '#fd7e14', '#0056b3'] // Màu sắc tùy chọn (Đỏ, Cam, Xanh đậm)
      }));
    }, 250); // Lặp lại mỗi 250ms (0.25 giây)
}
// --- HÀM 5: LÀM LẠI BÀI ---
function resetQuiz() {
    resultScreen.classList.add('hide');
    loginScreen.classList.remove('hide');
    // Xóa dữ liệu input cũ
    document.getElementById('username').value = "";
    document.getElementById('userclass').value = "";
}

