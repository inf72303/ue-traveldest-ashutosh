/**
 * loads and decorates the hero block
 * @param {Element} block The hero element
 */
export default function decorate(block) {
  const heroImage = block.querySelector('picture img');
  if (heroImage) {
    heroImage.fetchPriority = 'high';
    heroImage.loading = 'eager';
  }

  const contentWrapper = block.parentElement?.nextElementSibling;
  const heading = block.querySelector('h1');
  const heroContent = heading?.parentElement?.parentElement;

  if (!heroContent) return;

  const eyebrowRow = heroContent.previousElementSibling;
  const eyebrowText = eyebrowRow?.textContent.trim();
  const isImageRow = eyebrowRow?.querySelector('picture, img');
  if (eyebrowText && !isImageRow) {
    const eyebrow = document.createElement('p');
    eyebrow.className = 'hero-eyebrow';
    eyebrow.textContent = eyebrowText;
    heroContent.prepend(eyebrow);
    eyebrowRow.remove();
  }

  const descriptionRow = heroContent.nextElementSibling;
  const descriptionContent = descriptionRow?.firstElementChild;
  const isButtonLinkRow = descriptionRow?.querySelector('a');
  if (descriptionContent?.textContent.trim() && !isButtonLinkRow) {
    descriptionContent.classList.add('hero-description');
    heroContent.append(descriptionContent);
    descriptionRow.remove();
  }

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
