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
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      imageObserver.unobserve(entry.target);
      const { src, alt, img } = entry.target.lazyImage;
      const optimizedPic = createOptimizedPicture(src, alt, false, [{ width: '750' }]);
      moveInstrumentation(img, optimizedPic.querySelector('img'));
      entry.target.replaceChildren(optimizedPic);
    });
  });
  ul.querySelectorAll('.cards-card-image').forEach((wrapper) => {
    const img = wrapper.querySelector('picture > img');
    if (!img) return;
    wrapper.lazyImage = { src: img.src, alt: img.alt, img };
    wrapper.replaceChildren();
    imageObserver.observe(wrapper);
  });
  const sectionHeading = [...block.parentElement.previousElementSibling?.querySelectorAll('h1, h2') || []].pop();
  const titleLevel = sectionHeading ? Number(sectionHeading.tagName[1]) + 1 : 3;
  ul.querySelectorAll('.cards-card-body').forEach((body) => {
    body.querySelectorAll('h3, h4, h5, h6').forEach((heading) => {
      const replacement = document.createElement(heading.tagName === 'H6' ? 'p' : `h${titleLevel}`);
      moveInstrumentation(heading, replacement);
      replacement.id = heading.id;
      replacement.append(...heading.childNodes);
      heading.replaceWith(replacement);
    });
  });
  block.replaceChildren(ul);
}
