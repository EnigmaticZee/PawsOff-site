// The app's card, drawn in HTML. One object, three states: rest, you, paw.
const PAW = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 11.6c-3 0-6.300 3.500-6.300 6.500 0 1.900 1.400 2.900 3 2.900 1.300 0 2.100-.7 3.300-.7s2 .7 3.300.7c1.600 0 3-1 3-2.900 0-3-3.300-6.500-6.300-6.500z"/><ellipse cx="4.900" cy="11" rx="2" ry="2.700" transform="rotate(-20 4.900 11)"/><ellipse cx="9.200" cy="6" rx="2.100" ry="3" transform="rotate(-6 9.200 6)"/><ellipse cx="14.800" cy="6" rx="2.100" ry="3" transform="rotate(6 14.800 6)"/><ellipse cx="19.100" cy="11" rx="2" ry="2.700" transform="rotate(20 19.100 11)"/></svg>';
const LINE = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const LOCK = LINE('<rect x="5" y="10.500" width="14" height="10.500" rx="2.500"/><path d="M8 10.500V7.500a4 4 0 0 1 8 0v3"/>');
const KEYB = LINE('<rect x="2" y="6" width="20" height="12.500" rx="2.500"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7.500 14.500h9"/>');
const TIMER = LINE('<circle cx="12" cy="13" r="8"/><path d="M12 13V9M10 2.500h4"/>');
const GEAR = LINE('<circle cx="12" cy="12" r="6.500"/><circle cx="12" cy="12" r="2.400"/><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M18.700 5.300l-2.100 2.100M7.400 16.600l-2.100 2.100"/>');
function Card(el, onPress) {
  el.className = 'app';
  el.innerHTML = `<div class="hd"><div><b></b><span class="st"></span></div><span class="gear">${GEAR}</span></div><div class="bx"><button class="cap"><small></small><span></span><i></i></button><p></p></div><div class="br"></div><div class="ft"></div>`;
  const $ = (s) => el.querySelector(s), me = { s: 'rest', n: 0, left: '' };
  $('.cap').onclick = () => onPress(me);
  me.set = (s, o = {}) => {
    Object.assign(me, { s, n: 0, left: '', ...o }); el.dataset.s = s;
    const paw = s === 'paw', on = s !== 'rest';
    $('.hd b').textContent = paw ? 'Caught a paw.' : on ? 'Paws off.' : 'Click to lock.';
    $('.st').innerHTML = on ? (paw ? PAW + 'Locked by a paw' : LOCK + 'Locked by you') : '<i></i>Watching for paws';
    $('.cap').setAttribute('aria-label', on ? 'Unlock the keyboard' : 'Lock the keyboard');
    $('.cap small').textContent = on ? 'UNLOCK' : 'LOCK'; $('.cap span').innerHTML = s === 'you' ? LOCK : PAW;
    $('.bx p').textContent = paw ? 'Something walked across your keyboard, so it’s locked now. Type “unlock” or click the button when you’re back.' : on ? `Nothing gets typed until ${me.left ? 'the timer runs out, or ' : ''}you type “unlock” or click the button.` : 'It locks by itself when a cat walks on the keys. Lock it yourself to clean or step away.';
    $('.br').innerHTML = on ? `${KEYB}<span>${me.n} key${me.n === 1 ? '' : 's'} caught</span><span>${me.left ? me.left + ' left' : ''}</span>` : `${TIMER}<span>Until I unlock</span><span>${LINE('<path d="M7 10l5 5 5-5"/>')}</span>`;
    $('.ft').textContent = on ? `Releases if your ${/Windows/.test(navigator.userAgent) ? 'PC' : 'Mac'} locks or sleeps` : '36 locks, zero typos';
  };
  me.set('rest'); return me;
}
