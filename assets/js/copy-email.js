// Click the address in the sidebar to copy it; a pixel bubble like the cat's says so.
(function () {
  var mail = document.querySelector('header email');
  if (!mail) return;
  var address = mail.textContent.trim(), timer;
  var box = document.createElement('span'), tip = document.createElement('span');
  box.className = 'mail'; tip.className = 'cat-say mail-tip';
  tip.dataset.side = 'right'; tip.setAttribute('role', 'status');
  mail.parentNode.insertBefore(box, mail);
  box.appendChild(mail); box.appendChild(tip);
  mail.tabIndex = 0; mail.title = 'Click to copy';
  mail.setAttribute('role', 'button'); mail.setAttribute('aria-label', 'Copy email address ' + address);

  function say(text) {
    tip.textContent = text; tip.classList.add('on');
    clearTimeout(timer);
    timer = setTimeout(function () { tip.classList.remove('on'); }, 1600);
  }
  // For browsers without clipboard access: select the address and copy the selection.
  function byHand() {
    var range = document.createRange(), picked = getSelection(), ok = false;
    range.selectNodeContents(mail); picked.removeAllRanges(); picked.addRange(range);
    try { ok = document.execCommand('copy'); } catch (e) {}
    if (ok) picked.removeAllRanges();
    say(ok ? 'Copied!' : 'Selected!');         // left selected, ready to copy
  }
  function copy() {
    if (!navigator.clipboard) return byHand();
    navigator.clipboard.writeText(address).then(function () { say('Copied!'); }, byHand);
  }
  mail.addEventListener('click', function () {
    if (!String(getSelection())) copy();       // leave someone dragging over the address alone
  });
  mail.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); copy(); }
  });
})();
