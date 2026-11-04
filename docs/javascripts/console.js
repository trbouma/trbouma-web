(() => {
  'use strict';
  const consolePanel = document.querySelector('.console');
  if (!consolePanel) return;
  const form = consolePanel.querySelector('form');
  const input = consolePanel.querySelector('input');
  const output = consolePanel.querySelector('.console-output');
  const history = [];
  let position = 0;
  let draft = '';

  const text = (parent, value) => {
    const paragraph = document.createElement('p');
    paragraph.textContent = value;
    parent.append(paragraph);
  };
  // Reuse the public page content so commands stay in sync with the site.
  const section = (parent, id) => {
    const heading = document.getElementById(id);
    for (let node = heading.nextElementSibling; node && node.tagName !== 'H2' && !node.classList.contains('console'); node = node.nextElementSibling) {
      parent.append(node.cloneNode(true));
    }
  };
  // Hidden commands are Easter eggs. Never put private information here.
  const commands = new Map([
    ['help', parent => text(parent, 'about — a short biography\nwork — projects and writing\ncv — career highlights\nlinks — find me elsewhere\nclear — clear the console\n\nUse ↑ and ↓ to recall commands. There may be a few surprises, too.')],
    ['about', parent => section(parent, 'about')],
    ['work', parent => section(parent, 'work-notes')],
    ['cv', parent => section(parent, 'experience')],
    ['links', parent => section(parent, 'elsewhere')],
    ['thomson', parent => {
      text(parent, 'You found the painter. I wrote Tom Thomson: Journal of My Last Spring, a work of historical fiction.');
      const link = document.createElement('a');
      link.href = 'https://burnstownpublishing.com/product/tom-thomson-journal-of-my-last-spring';
      link.textContent = 'Read about the book';
      parent.append(link);
    }],
    ['offhours', parent => text(parent, 'Away from the keyboard: chess, road cycling, mountain unicycling, and juggling. Yes, mountain unicycling.')],
    ['mocha', parent => text(parent, 'Meet Mocha, our black pug. You found the four-legged member of the family.')],
  ]);

  form.addEventListener('submit', event => {
    event.preventDefault();
    const raw = input.value.trim();
    if (!raw) return;
    history.push(raw);
    if (history.length > 50) history.shift();
    position = history.length;
    draft = '';
    input.value = '';
    const command = raw.toLowerCase();
    if (command === 'clear') {
      output.replaceChildren();
      text(output, 'Console cleared. Type help to begin again.');
    } else {
      const entry = document.createElement('div');
      entry.className = 'console-entry';
      text(entry, '> ' + raw);
      const handler = commands.get(command);
      if (handler) handler(entry);
      else text(entry, 'Unknown command. Type help for available commands.');
      output.append(entry);
      while (output.children.length > 30) output.firstElementChild.remove();
    }
    output.scrollTop = output.scrollHeight;
    input.focus();
  });
  input.addEventListener('keydown', event => {
    if (!['ArrowUp', 'ArrowDown'].includes(event.key) || !history.length) return;
    event.preventDefault();
    if (position === history.length) draft = input.value;
    position = Math.max(0, Math.min(history.length, position + (event.key === 'ArrowUp' ? -1 : 1)));
    input.value = position === history.length ? draft : history[position];
  });
  text(output, 'Welcome. Type help for a few ways to look around.');
  consolePanel.hidden = false;
})();
