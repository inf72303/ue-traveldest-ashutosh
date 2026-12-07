import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

export default function decorate(block) {
  /* change to ul, li */
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    moveInstrumentation(row, li);
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      if (div.children.length === 1 && div.querySelector('picture')) div.className = 'cards-card-image';
      else if (div.querySelector('a') && !div.querySelector('h1, h2, h3, h4, h5, h6')) {
        div.className = 'cards-card-link';
        div.querySelectorAll('p').forEach((p) => p.classList.remove('button-wrapper'));
        div.querySelectorAll('a').forEach((link) => {
          link.className = '';
          link.textContent = link.textContent.trim().replace(/\.+$/, '');
        });
      } else if (!div.querySelector('h1, h2, h3, h4, h5, h6, picture, a') && div.textContent.trim() && !div.querySelector('p + p')) {
        div.className = 'cards-card-eyebrow';
      } else div.className = 'cards-card-body';
      if (!div.children.length && !div.textContent.trim()) div.remove();
    });
    ul.append(li);
  });
  ul.querySelectorAll('picture > img').forEach((img) => {
    const optimizedPic = createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]);
    moveInstrumentation(img, optimizedPic.querySelector('img'));
    img.closest('picture').replaceWith(optimizedPic);
  });
  block.replaceChildren(ul);
}
