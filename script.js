let count = localStorage.getItem('count') || 0;

function saveUser() {
  const name = document.getElementById('name').value;
  const age = document.getElementById('age').value;

  if (!name || !age) return;

  localStorage.setItem('name', name);
  localStorage.setItem('age', age);

  startApp();
}

function startApp() {
  document.getElementById('login').classList.add('hidden');
  document.getElementById('app').classList.remove('hidden');

  const name = localStorage.getItem('name');
  const age = localStorage.getItem('age');

  document.getElementById('info').innerText = name + " (" + age + ")";
  document.getElementById('tasbeh').innerText = count;
}

// vaqt
function updateTime() {
  const now = new Date();
  document.getElementById('time').innerText =
    now.toLocaleTimeString();
}
setInterval(updateTime, 1000);

// tasbeh bosish
const tasbeh = document.getElementById('tasbeh');
tasbeh.addEventListener('click', () => {
  count++;
  localStorage.setItem('count', count);
  tasbeh.innerText = count;
});

// reset
function resetTasbeh() {
  if (confirm("Tasbehni nol qilmoqchimisiz?")) {
    count = 0;
    localStorage.setItem('count', count);
    document.getElementById('tasbeh').innerText = count;
  }
}

// auto start
if (localStorage.getItem('name')) {
  startApp();
}