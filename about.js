function openTab(evt, tabId) {
  const panels = document.querySelectorAll('.tab-panel');
  const buttons = document.querySelectorAll('.tab-btn');

  panels.forEach(p => {
    p.classList.remove('active');
    p.setAttribute('aria-hidden', 'true');
  });

  buttons.forEach(b => {
    b.classList.remove('active');
    b.setAttribute('aria-selected', 'false');
    b.setAttribute('tabindex', '-1');
  });

  const activePanel = document.getElementById(tabId);
  const activeBtn = evt.currentTarget;

  activePanel.classList.add('active');
  activePanel.setAttribute('aria-hidden', 'false');

  activeBtn.classList.add('active');
  activeBtn.setAttribute('aria-selected', 'true');
  activeBtn.setAttribute('tabindex', '0');
  activeBtn.focus();
}

// Arrow-key navigation between Vision / Mission / Core Values tabs
document.querySelectorAll('.tab-btn').forEach((btn, idx, list) => {
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      list[(idx + 1) % list.length].click();
    } else if (e.key === 'ArrowLeft') {
      list[(idx - 1 + list.length) % list.length].click();
    }
  });
});

function toggleAccordion(button) {
  const item = button.parentElement;
  const isOpen = item.classList.toggle('open');
  button.setAttribute('aria-expanded', String(isOpen));
}