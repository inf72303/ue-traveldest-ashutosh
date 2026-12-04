/**
 * loads and decorates the hero block
 * @param {Element} block The hero element
 */
export default function decorate(block) {
  const contentWrapper = block.parentElement?.nextElementSibling;
  const heading = block.querySelector('h1');
  const heroContent = heading?.parentElement?.parentElement;

  if (!contentWrapper || !heroContent) return;

  [...contentWrapper.children]
    .filter((child) => child.matches('p.button-wrapper'))
    .forEach((button) => heroContent.append(button));

  heroContent.classList.add('hero-content');
}
