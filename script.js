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

  document.getElementById('user').innerText = name + ' (' + age + ')';
  document.getElementById('tasbeh').innerText = count;
}

// vaqt
function updateTime() {
  const now = new Date();
  document.getElementById('time').innerText = now.toLocaleTimeString();
}
setInterval(updateTime, 1000);

// tasbeh bosish
const tasbeh = document.getElementById('tasbeh');
tasbeh.addEventListener('click', () => {
  count++;
  localStorage.setItem('count', count);
  tasbeh.innerText = count;

  // premium animatsiya
  tasbeh.style.transform = "scale(1.15)";
  setTimeout(() => tasbeh.style.transform = "scale(1)", 100);
});

// reset
function resetTasbeh() {
  if (confirm("Tasbehni nol qilamizmi?")) {
    count = 0;
    localStorage.setItem('count', count);
    document.getElementById('tasbeh').innerText = count;
  }
}

// edit user
function editUser() {
  const name = localStorage.getItem('name');
  const age = localStorage.getItem('age');

  document.getElementById('name').value = name;
  document.getElementById('age').value = age;

  document.getElementById('login').classList.remove('hidden');
  document.getElementById('app').classList.add('hidden');
}

// auto start
if (localStorage.getItem('name')) {
  startApp();
}