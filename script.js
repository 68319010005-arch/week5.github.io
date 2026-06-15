function switchTab(tabId) {
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => content.classList.remove('active'));

    const menuItems = document.querySelectorAll('.sidebar ul li a');
    menuItems.forEach(item => item.classList.remove('active'));

    const activeContent = document.getElementById(tabId);
    if (activeContent) activeContent.classList.add('active');

    const activeMenu = document.getElementById('menu-' + tabId);
    if (activeMenu) activeMenu.classList.add('active');

    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (tabId === 'quiz') resetQuiz();
}

function checkAnswer(selectedButton, isCorrect) {
    const options = document.querySelectorAll('.option-btn');
    const feedback = document.getElementById('feedback');

    options.forEach(btn => btn.disabled = true);

    if (isCorrect) {
        selectedButton.classList.add('correct');
        feedback.innerHTML = "🎉 ถูกต้องแม่นยำ! SSD (Solid State Drive) ใช้ชิปความจำส่งผลให้การโหลดและเข้าถึงระบบปฏิบัติการทำได้ไวที่สุดครับ";
        feedback.style.color = "#166534";
    } else {
        selectedButton.classList.add('wrong');
        feedback.innerHTML = "❌ ยังไม่ถูกต้องครับ! ลองอ่านบทเรียนในแท็บ Storage อีกทีน้า";
        feedback.style.color = "#991b1b";

        options.forEach(btn => {
            if (btn.innerText.includes('ข.')) btn.classList.add('correct');
        });
    }
}

function resetQuiz() {
    const options = document.querySelectorAll('.option-btn');
    const feedback = document.getElementById('feedback');
    if (feedback) feedback.innerHTML = "";
    options.forEach(btn => {
        btn.disabled = false;
        btn.classList.remove('correct', 'wrong');
    });
}