/**
 * loads and decorates the hero block
 * @param {Element} block The hero element
 */
export default function decorate(block) {
  const contentWrapper = block.parentElement?.nextElementSibling;
  const heading = block.querySelector('h1');
  const heroContent = heading?.parentElement?.parentElement;

  if (!heroContent) return;

  const buttons = document.createElement('div');
  buttons.className = 'hero-buttons';

  const rows = [];
  let row = heroContent.nextElementSibling;
  while (row) {
    rows.push(row);
    row = row.nextElementSibling;
  }

  rows.forEach((buttonRow, index) => {
    const label = buttonRow.textContent.trim();
    if (label) {
      const link = buttonRow.querySelector('a') || document.createElement('a');
      if (!link.getAttribute('href')) link.href = '#';
      if (!link.textContent.trim()) link.textContent = label;
      link.className = `button ${index === 0 ? 'primary' : 'secondary'}`;
      buttons.append(link);
    }
    buttonRow.remove();
  });

  if (contentWrapper) {
    [...contentWrapper.children]
      .filter((child) => child.matches('p.button-wrapper'))
      .forEach((button) => buttons.append(button.querySelector('a') || button));
  }

  if (buttons.children.length) heroContent.append(buttons);
  heroContent.classList.add('hero-content');
}
