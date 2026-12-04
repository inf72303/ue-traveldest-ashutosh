import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

function decorateContactIcons(groups) {
  [...groups.querySelectorAll('.footer-group')]
    .filter((group) => /contact/i.test(group.querySelector('h2')?.textContent || ''))
    .forEach((group) => {
      group.querySelectorAll('li').forEach((item) => {
        const icon = item.querySelector(':scope > .icon');
        if (!icon) return;
        const label = document.createElement('span');
        label.className = 'footer-contact-text';
        label.append(...[...item.childNodes].filter((node) => node !== icon));
        item.classList.add('footer-contact');
        item.append(label);
      });
    });
}

function decorateFooterContent(footer) {
  const content = footer.querySelector('.default-content-wrapper');
  if (!content) return;

  const brand = document.createElement('div');
  brand.className = 'footer-brand';

  const groups = document.createElement('div');
  groups.className = 'footer-groups';

  const bottom = document.createElement('div');
  bottom.className = 'footer-bottom';

  let groupTitle = '';
  [...content.children].forEach((item) => {
    if (item.tagName === 'P' && item.querySelector('img')) {
      item.classList.add('footer-logo');
      brand.append(item);
    } else if (item.tagName === 'P' && /^copyright\b/i.test(item.textContent.trim())) {
      bottom.append(item);
    } else if (item.tagName === 'P' && item.nextElementSibling?.tagName === 'UL') {
      const lines = [];
      let line = '';
      [...item.childNodes].forEach((node) => {
        if (node.nodeName === 'BR') {
          if (line.trim()) lines.push(line.trim());
          line = '';
        } else {
          line += node.textContent;
        }
      });
      if (line.trim()) lines.push(line.trim());

      if (item.querySelector('br') && lines.length > 1) {
        groupTitle = lines.pop();
        item.textContent = lines.join(' ');
        item.classList.add('footer-description');
        brand.append(item);
      } else {
        groupTitle = item.textContent.trim();
      }
    } else if (item.tagName === 'UL') {
      const group = document.createElement('div');
      group.className = 'footer-group';
      if (groupTitle) {
        const heading = document.createElement('h2');
        heading.textContent = groupTitle;
        group.append(heading);
      }
      group.append(item);
      groups.append(group);
      groupTitle = '';
    } else {
      brand.append(item);
    }
  });

  decorateContactIcons(groups);

  const layout = document.createElement('div');
  layout.className = 'footer-layout';
  layout.append(brand, groups, bottom);
  content.replaceChildren(layout);
}

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  // load footer as fragment
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);

  // decorate footer DOM
  block.textContent = '';
  const footer = document.createElement('div');
  while (fragment.firstElementChild) footer.append(fragment.firstElementChild);

  decorateFooterContent(footer);

  block.append(footer);
}
