const showCorrectList = (target) => {
  const letter = target.textContent;
  const block = target.parentElement.parentElement; // block container
  const lists = block.querySelectorAll('.listItems');
  const activeLetter = block.querySelector('.activeLetter');

  activeLetter.innerText = letter;

  Array.from(lists).forEach((list) => {
    list.style.setProperty('display', list.dataset.key === letter ? 'flex' : 'none');
  });
};

const handleBlockClickEvents = (event) => {
  const target = event.target.closest('.navigation button');

  if (!target) {
    return;
  }

  if (target.getAttribute('disabled')) {
    return;
  }

  const buttons = target.parentElement.getElementsByTagName('button');
  Array.from(buttons).forEach((button) => {
    button.setAttribute('class', '');
  });

  target.setAttribute('class', 'is-active');
  showCorrectList(target);
};

export default function init() {
  const elements = document.querySelectorAll(
    '.wp-block-amnesty-core-term-list, .wp-block-amnesty-core-a-z',
  );

  if (!elements) {
    return;
  }

  Array.from(elements).forEach((item) => {
    item.addEventListener('click', handleBlockClickEvents);
  });
}
