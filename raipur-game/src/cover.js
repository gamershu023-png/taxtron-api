// Runs before the first picture of the page: on the way from one map to the next the last view of the old map stays
// on the screen until the new one is ready. main.js (travel) leaves the picture here.
try { const p = sessionStorage.pic; if (p) { sessionStorage.removeItem('pic'); const l = document.getElementById('load'); l.classList.add('pic'); l.style.backgroundImage = `url(${p})`; l.querySelector('p').textContent = sessionStorage.say || ''; sessionStorage.removeItem('say'); } } catch { /* no storage */ }
