// Works both as a Chrome extension (chrome.storage) and as a plain web page
// (localStorage) so the GitHub Pages demo behaves the same as the installed extension.
const store = {
  get(key, cb) {
    if (window.chrome && chrome.storage && chrome.storage.local) {
      chrome.storage.local.get(key, cb);
    } else {
      const val = localStorage.getItem(key);
      cb({ [key]: val === null ? undefined : val });
    }
  },
  set(obj, cb) {
    if (window.chrome && chrome.storage && chrome.storage.local) {
      chrome.storage.local.set(obj, cb);
    } else {
      Object.entries(obj).forEach(([k, v]) => localStorage.setItem(k, v));
      if (cb) cb();
    }
  }
};

const MS_PER_YEAR = 365.25 * 24 * 60 * 60 * 1000;
const ageEl = document.getElementById("age");
const setupEl = document.getElementById("setup");
const changeEl = document.getElementById("change");
let timer = null;

function tick(birth) {
  const years = (Date.now() - birth) / MS_PER_YEAR;
  ageEl.textContent = years.toFixed(8);
}

function start(dobString) {
  if (timer) clearInterval(timer);
  const birth = new Date(dobString).getTime();
  setupEl.classList.add("hidden");
  ageEl.classList.remove("hidden");
  changeEl.classList.remove("hidden");
  tick(birth);
  timer = setInterval(() => tick(birth), 40);
}

function showSetup() {
  if (timer) clearInterval(timer);
  ageEl.classList.add("hidden");
  changeEl.classList.add("hidden");
  setupEl.classList.remove("hidden");
}

store.get("dob", (data) => {
  if (data.dob) start(data.dob);
  else showSetup();
});

document.getElementById("save").addEventListener("click", () => {
  const val = document.getElementById("dob").value;
  if (!val) return;
  store.set({ dob: val }, () => start(val));
});

changeEl.addEventListener("click", showSetup);
