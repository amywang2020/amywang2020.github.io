const settings = new URLSearchParams(window.location.search);
if (settings.get('crt') === '0') {
  document.body.classList.add('flat');
}
if (settings.get('color') === 'amber' || settings.get('color') === 'white') {
  document.body.classList.add(settings.get('color'));
}

function findEdits() {
  const found = [];
  for (let i = 0; i < steps.length; i++) {
    const item = steps[i];
    if (item.newParagraph) {
      const start = story.indexOf(item.after);
      if (start === -1) {
        console.log('Could not find this text in the story: ' + item.after);
      } else {
        found.push({ step: i + 1, end: start + item.after.length, text: item.newParagraph });
      }
    }
  }
  found.sort(function (a, b) { return a.end - b.end; });
  return found;
}

const edits = findEdits();

function addStoryText(box, text) {
  const parts = text.split('_');
  for (let i = 0; i < parts.length; i++) {
    if (i % 2 === 1) {
      const italic = document.createElement('em');
      italic.textContent = parts[i];
      box.append(italic);
    } else {
      box.append(parts[i]);
    }
  }
}

function makeCursor() {
  const cursor = document.createElement('span');
  cursor.classList.add('cursor');
  cursor.textContent = '█';
  return cursor;
}

document.getElementById('title').textContent = title;

for (const button of document.querySelectorAll('button')) {
  button.addEventListener('mouseup', function () {
    button.blur();
  });
}
