document.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('hbd-audio');
    const entryBtn = document.getElementById('entry-btn');
    const welcomeScreen = document.getElementById('welcome-screen');
    const flame = document.getElementById('main-flame');
    const cakeClick = document.getElementById('cake-click');

    // 1. نظام الدخول والموسيقى
    entryBtn.addEventListener('click', () => {
        welcomeScreen.style.display = 'none';
        audio.play().catch(e => console.log("Audio play blocked"));
        startTypewriter();
    });

    // 2. العداد التنازلي التلقائي لـ 26 يونيو
    function updateTimer() {
        const now = new Date();
        let targetYear = now.getFullYear();
        let birthday = new Date(`${targetYear}-06-26T00:00:00`);

        if (now > birthday) {
            targetYear++;
            birthday = new Date(`${targetYear}-06-26T00:00:00`);
        }

        const diff = birthday - now;
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById('days').innerText = d;
        document.getElementById('hours').innerText = h;
        document.getElementById('minutes').innerText = m;
        document.getElementById('seconds').innerText = s;
        document.getElementById('year-label').innerText = `العد التنازلي لعيد ميلادك (26/6/${targetYear})`;
    }
    setInterval(updateTimer, 1000);

    // 3. إطفاء الشمعة والكونفيتي
    cakeClick.addEventListener('click', () => {
        flame.style.display = 'none';
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#ff8fa3', '#d4af37', '#ffffff']
        });
    });

    // 4. رسالة يوسف محمود
    const message = `إيمان.. سنتان مرتا في الكلية كنتِ فيهما خير رفيق. اليوم أتمَّ القمر عامه الـ 20، وأشرقت الدنيا بجمال روحك. أتمنى لكِ عاماً مليئاً بالضحك والنجاح، وأن تحققي كل ما يطمح له قلبك الكبير. كل عام وأنتِ بخير يا إيمان.`;
    let charIndex = 0;

    function startTypewriter() {
        const textElement = document.getElementById('message-text');
        if (charIndex < message.length) {
            textElement.innerHTML += message.charAt(charIndex);
            charIndex++;
            setTimeout(startTypewriter, 60);
        }
    }
});