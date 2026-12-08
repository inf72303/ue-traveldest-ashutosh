export default function decorate(block) {
  const cols = [...block.firstElementChild.children];
  block.classList.add(`columns-${cols.length}-cols`);

  // setup image columns
  [...block.children].forEach((row) => {
    [...row.children].forEach((col) => {
      const eyebrow = [...col.children].find((child) => (
        child.tagName === 'P'
        && child.textContent.trim().toLowerCase() === 'must visit'
      ));

      if (eyebrow) {
        eyebrow.classList.add('columns-eyebrow');

        const heading = [...col.children].find((child) => (
          /^H[1-6]$/.test(child.tagName)
        ));
        if (heading) heading.before(eyebrow);
      }

      const pic = col.querySelector('picture');
      if (pic) {
        const picWrapper = pic.closest('div');
        if (picWrapper && picWrapper.children.length === 1) {
          // picture is only content in column
          picWrapper.classList.add('columns-img-col');
        }
      }
    });
  });
}
