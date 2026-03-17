
const starEmojis = ['💙','✨','⭐','💫','🎂','🥺','💌','🌟'];
for (let i = 0; i < 16; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    s.textContent = starEmojis[Math.floor(Math.random() * starEmojis.length)];
    const sz = 12 + Math.random() * 14;
    s.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;font-size:${sz}px;animation-duration:${2.5+Math.random()*3}s;animation-delay:${Math.random()*4}s;`;
    document.body.appendChild(s);
}

const bubbleColors = ['rgba(191,219,254,0.6)','rgba(199,210,254,0.6)','rgba(187,247,208,0.5)','rgba(254,215,170,0.4)','rgba(221,214,254,0.5)'];
const bgEl = document.getElementById('bg-bubbles');
for (let i = 0; i < 14; i++) {
    const b = document.createElement('div');
    b.className = 'bubble';
    const sz = 24 + Math.random() * 55;
    b.style.cssText = `width:${sz}px;height:${sz}px;left:${Math.random()*100}%;background:${bubbleColors[Math.floor(Math.random()*bubbleColors.length)]};animation-duration:${13+Math.random()*13}s;animation-delay:${Math.random()*-24}s;`;
    bgEl.appendChild(b);
}

const daySelect = document.getElementById('sel-day');
for (let d = 1; d <= 31; d++) {
    const o = document.createElement('option');
    o.value = d; o.textContent = d;
    daySelect.appendChild(o);
}
const yearSelect = document.getElementById('sel-year');
for (let y = 1990; y <= 2010; y++) {
    const o = document.createElement('option');
    o.value = y; o.textContent = y;
    yearSelect.appendChild(o);
}

/* check date */
function checkDate() {
    const m = document.getElementById('sel-month').value;
    const d = document.getElementById('sel-day').value;
    const y = document.getElementById('sel-year').value;
    const err = document.getElementById('gate-error');
    const all = ['sel-month','sel-day','sel-year'].map(id => document.getElementById(id));
    all.forEach(el => el.classList.remove('error'));

    if (!m || !d || !y) {
        err.textContent = 'Please fill in all fields!';
        err.style.opacity = '1';
        all.forEach(el => { if (!el.value) el.classList.add('error'); });
        setTimeout(() => { err.style.opacity='0'; all.forEach(el => el.classList.remove('error')); }, 3000);
        return;
    }
    if (parseInt(m) === 3 && parseInt(d) === 17 && parseInt(y) === 2001) {
        const gate = document.getElementById('gate');
        gate.style.opacity = '0';
        setTimeout(() => {
            gate.style.display = 'none';
            document.getElementById('main-card').classList.add('revealed');
        }, 620);
    } else {
        err.textContent = "Oppss!. that doesn't seem right, try again!";
        err.style.opacity = '1';
        all.forEach(el => el.classList.add('error'));
        setTimeout(() => { err.style.opacity='0'; all.forEach(el => el.classList.remove('error')); }, 3000);
    }
}

function showOverlay(id) { document.getElementById(id).classList.add('visible'); }
function hideOverlay(id) { document.getElementById(id).classList.remove('visible'); }
function bgClose(e, id) { if (e.target === document.getElementById(id)) hideOverlay(id); }
function confirmYes() { hideOverlay('confirm-overlay'); showOverlay('gift-overlay'); }
function confirmNo()  { hideOverlay('confirm-overlay'); showOverlay('sad-overlay'); }
