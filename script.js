let currentCat = 'Все';
function getInitialApplies() {
    return [
        { id: 1, name: "Преподаватель классов", comp: "Школа №2", status: "Приглашение на собеседование" },
        { id: 2, name: "Повар (холодный цех)", comp: "Mining Co", status: "Отказ" }
    ];
}
let myApplies = JSON.parse(localStorage.getItem('saved_applies')) || getInitialApplies();
const allJobs = [
    { id: 1, name: "Преподаватель классов", pay: "260 000 ₸", comp: "Школа №2", cat: "Образование", sch: "5/2" },
    { id: 2, name: "Повар (холодный цех)", pay: "480 000 ₸", comp: "Mining Co", cat: "Вахта", sch: "Вахта 15/15" },
    { id: 3, name: "Python Разработчик", pay: "650 000 ₸", comp: "IT Tech", cat: "Айти", sch: "5/2 (удаленно)" },
    { id: 4, name: "Бариста", pay: "130 000 ₸", comp: "Aroma Coffee", cat: "Подработка", sch: "Сменный 2/2" }
];
function login() {
    document.getElementById('auth-page').classList.add('hidden');
    document.getElementById('main-content').classList.remove('hidden');
    document.getElementById('main-content').classList.add('d-flex');
    showJobs();
}
function logout() {
    if(confirm("Вы уверены, что хотите выйти?")) {
        localStorage.removeItem('saved_applies');
        myApplies = getInitialApplies(); 
        document.getElementById('main-content').classList.add('hidden');
        document.getElementById('auth-page').classList.remove('hidden');
    }
}
function showJobs() {
    const query = document.getElementById('search').value.toLowerCase();
    const cont = document.getElementById('job-cont');
    cont.innerHTML = '';
    const filtered = allJobs.filter(j => (currentCat === 'Все' || j.cat === currentCat) && (j.name.toLowerCase().includes(query) || j.comp.toLowerCase().includes(query)));
    filtered.forEach(j => {
        const div = document.createElement('div');
        div.className = 'job-card p-3';
        div.innerHTML = `<b>${j.name}</b><br><span style="color:var(--main-bordo)">${j.pay}</span><br>
                         <small class="text-secondary">${j.comp} | ${j.sch}</small>
                         <button class="btn btn-sm btn-danger d-block mt-2" onclick="sendApply(${j.id})">Откликнуться</button>`;
        cont.appendChild(div);
    });
}
function sendApply(id) {
    const job = allJobs.find(j => j.id === id);
    if(!myApplies.find(a => a.id === id)) {
        const possibleStatuses = ["На рассмотрении", "Приглашение на собеседование", "Отказ"];
        const randomStatus = possibleStatuses[Math.floor(Math.random() * possibleStatuses.length)];
        myApplies.push({ id: job.id, name: job.name, comp: job.comp, status: randomStatus });
        localStorage.setItem('saved_applies', JSON.stringify(myApplies));
        alert('Отклик отправлен!');
    } else { alert('Вы уже откликались!'); }
}
function renderApplies() {
    const cont = document.getElementById('my-applies-list');
    cont.innerHTML = myApplies.map(a => {
        let sc = a.status === 'Отказ' ? 'status-rejected' : (a.status === 'На рассмотрении' ? 'status-pending' : 'status-accepted');
        return `<div class="job-card p-3"><b>${a.name}</b><br><small class="text-muted">${a.comp}</small><br><span class="${sc}">Статус: ${a.status}</span></div>`;
    }).join('') + '<div class="spacer"></div>';
}
function switchTab(t) {
    ['app-main', 'applies-page', 'account-page'].forEach(p => document.getElementById(p).classList.add('hidden'));
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    if(t === 'main') { document.getElementById('app-main').classList.remove('hidden'); showJobs(); }
    else if(t === 'applies') { document.getElementById('applies-page').classList.remove('hidden'); renderApplies(); }
    else { document.getElementById('account-page').classList.remove('hidden'); }
}
function filterCat(c, el) { currentCat = c; document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active')); el.classList.add('active'); showJobs(); }
function toggleBot() { const w = document.getElementById('bot-win'); w.style.display = w.style.display === 'flex' ? 'none' : 'flex'; }
function botSend() {
    const q = document.getElementById('bot-q').value.trim().toLowerCase();
    if(!q) return;
    const msg = document.getElementById('bot-msg');
    msg.innerHTML += `<div class="text-end mb-2"><b>Вы:</b> ${q}</div>`;
    
    let ans = "Извините, я пока учусь. Могу подсказать про вакансии: 'айти', 'вахта', 'образование' или 'подработка'.";
    
    // Логика ответов по вакансиям
    if (q.includes("привет") || q.includes("здравствуй")) {
        ans = "Привет! Я помогу найти работу. О какой сфере рассказать подробнее?";
    } else if (q.includes("спасибо") || q.includes("благодарю")) {
        ans = "Пожалуйста! Рад быть полезным. Удачи в поиске!";
    } else if (q.includes("айти") || q.includes("python") || q.includes("программист")) {
        ans = "В IT сейчас открыта позиция Python Разработчика в IT Tech. Зарплата: 650 000 ₸, график 5/2 (удаленно).";
    } else if (q.includes("вахт") || q.includes("повар") || q.includes("mining")) {
        ans = "На вахту (15/15) ищем повара в Mining Co. Оплата высокая — 480 000 ₸, питание и проживание включены.";
    } else if (q.includes("учитель") || q.includes("школ") || q.includes("образование")) {
        ans = "Для учителей есть вакансия 'Преподаватель классов' в Школе №2. Зарплата 260 000 ₸, график 5/2.";
    } else if (q.includes("подработ") || q.includes("барист") || q.includes("кофе")) {
        ans = "Для подработки идеально подходит позиция Бариста в Aroma Coffee. Сменный график 2/2, оплата 130 000 ₸.";
    } else if (q.includes("зарплат") || q.includes("деньги") || q.includes("оплат")) {
        ans = "Самые высокие зарплаты: в IT (650к) и на вахте (480к). В образовании платят 260к, бариста — 130к.";
    } else if (q.includes("график") || q.includes("режим") || q.includes("смен")) {
        ans = "У нас есть 5/2 (учителя, IT), вахта 15/15 и сменный график 2/2 для бариста. Что вам удобнее?";
    }

    setTimeout(() => {
        msg.innerHTML += `<div class="mb-2"><b>Бот:</b> ${ans}</div>`;
        msg.scrollTop = msg.scrollHeight;
    }, 300);

    document.getElementById('bot-q').value = '';
    msg.scrollTop = msg.scrollHeight;
}
function saveProfile() { alert('Сохранено!'); } 