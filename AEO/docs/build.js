// Tạo HTML từ các file .md trong docs/. Chạy: node AEO/docs/build.js
const fs = require('fs'), path = require('path');
const read = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = s => esc(s)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, u) => `<a href="${u.replace(/\.md$/, '.html')}">${t}</a>`)
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/\*([^*]+)\*/g, '<em>$1</em>');
const plain = s => s.replace(/[*`]/g, '');
const cells = l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
const table = rows => {
  const [head, , ...body] = rows.map(cells);
  return `<div class="scroll" tabindex="0" role="region" aria-label="Bảng: ${esc(plain(head.join(', ')))}"><table><thead><tr>${head.map(c => `<th scope="col">${inline(c)}</th>`).join('')}</tr></thead><tbody>\n${body.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('\n')}\n</tbody></table></div>`;
};

function render(md) {
  const L = md.split('\n'), out = [], toc = [];
  const take = (i, re) => { const a = []; while (i < L.length && re.test(L[i])) a.push(L[i++]); return a; };
  for (let i = 0; i < L.length;) {
    const l = L[i]; let m, b;
    if (!l.trim()) { i++; continue; }
    if ((m = l.match(/^(#{2,3}) (.+)/))) {
      const id = `muc-${out.filter(x => /^<h[23]/.test(x)).length + 1}`, n = m[1].length;
      if (n === 2) toc.push([id, plain(m[2])]);
      out.push(`<h${n} id="${id}">${inline(m[2])}</h${n}>`); i++;
    } else if (/^\|/.test(l)) { b = take(i, /^\|/); out.push(table(b)); i += b.length; }
    else if (/^> /.test(l)) {
      b = take(i, /^> /); i += b.length;
      const t = b.map(x => x.slice(2)).join('\n');
      out.push(t.includes('→')
        ? `<ol class="flow">${t.split('→').map(x => `<li><span>${inline(plain(x).trim())}</span></li>`).join('')}</ol>`
        : `<blockquote><p>${inline(t).replace(/\n/g, '<br>')}</p></blockquote>`);
    } else if ((m = l.match(/^(- |\d+\. )/))) {
      const ol = /\d/.test(m[1]), re = ol ? /^\d+\. / : /^- /; b = take(i, re); i += b.length;
      out.push(`<${ol ? 'ol' : 'ul'}>${b.map(x => `<li>${inline(x.replace(re, ''))}</li>`).join('\n')}</${ol ? 'ol' : 'ul'}>`);
    } else {
      b = take(i, /^(?!#{1,3} |\||> |- |\d+\. )\s*\S/); if (!b.length) throw Error('Không đọc được dòng: ' + l);
      i += b.length;
      out.push(`<p>${inline(b.join(' ')).replace(/^<strong>(Ví dụ\.)<\/strong>/, '<strong><mark>$1</mark></strong>')}</p>`);
    }
  }
  return { html: out.join('\n'), toc };
}

const page = ({ title, desc, css, body }) => `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,400;0,500;0,700;0,800;1,400;1,700&display=swap">
<link rel="stylesheet" href="${css}">
</head>
<body>
<a class="skip" href="#noi-dung">Tới nội dung</a>
${body}
</body>
</html>
`;

// Mục lục .md là nguồn duy nhất cho tên khóa học và danh sách bài
const idx = read('AEO-tong-hop.md');
const course = idx.match(/^# (.+)$/m)[1];
const lessons = [...idx.matchAll(/^\| \[Bài (\d+)\. (.+?)\]\((.+?)\.md\) \| (.+?) \|$/gm)].map(m => ({ n: +m[1], title: m[2], slug: m[3], ask: m[4] }));

lessons.forEach((x, i) => {
  const src = read(x.slug + '.md');
  const h1 = src.match(/^# Bài \d+\. (.+)$/m)[1];
  const { html, toc } = render(src.replace(/^# .+\n/, '').replace(/^\[.*Mục lục\].*\n/m, ''));
  const link = (y, cls, label) => y ? `<a class="${cls}" href="${y.slug}.html" rel="${cls}"><small>${label}</small><b>Bài ${y.n}. ${esc(y.title)}</b></a>` : '';
  fs.writeFileSync(path.join(__dirname, x.slug + '.html'), page({
    title: `Bài ${x.n}. ${h1} | ${course}`, desc: x.ask, css: 'style.css',
    body: `<header class="hero"><div class="wrap">
<nav class="bar" aria-label="Điều hướng"><a href="../index.html">← Danh sách bài học</a><span>Bài ${x.n}/${lessons.length}</span></nav>
<div class="lesson-head"><span class="n" aria-hidden="true">${x.n}</span><h1>${inline(h1)}</h1></div>
</div></header>
<main class="wrap" id="noi-dung">
<div class="layout">
<nav class="toc" aria-label="Trong bài này"><details open><summary>Trong bài này</summary><ol>
${toc.map(([id, t]) => `<li><a href="#${id}">${esc(t)}</a></li>`).join('\n')}
</ol></details></nav>
<article>
${html}
</article>
</div>
<nav class="pager" aria-label="Chuyển bài">${link(lessons[i - 1], 'prev', '← Bài trước')}${link(lessons[i + 1], 'next', 'Bài tiếp theo →') || '<a class="next" href="../index.html"><small>Bài cuối</small><b>Về danh sách bài học</b></a>'}</nav>
</main>`
  }));
});

const intro = idx.split('## Danh sách bài học')[0].replace(/^# .+\n/, '').trim().split(/\n\n+/);
const bySlug = Object.fromEntries(lessons.map(x => [x.n, x.slug]));
const gloss = render(idx.split('## Từ hay gặp')[1]).html
  .replace(/<td>([\d, ]+)<\/td><\/tr>/g, (_, s) => `<td>${s.split(', ').map(n => `<a href="docs/${bySlug[n]}.html" aria-label="Bài ${n}">${n}</a>`).join(', ')}</td></tr>`);
fs.writeFileSync(path.join(__dirname, '..', 'index.html'), page({
  title: course, desc: 'Làm sao để thương hiệu được AI nhắc tên, nói đúng và trích dẫn.', css: 'docs/style.css',
  body: `<header class="hero"><div class="wrap intro">
<div><h1>${esc(course)}</h1>
<p>${inline(intro[0])}</p></div>
<div class="chat"><p class="q">AEO là gì?</p><p class="a">AEO là việc tối ưu để <mark>thương hiệu có mặt trong câu trả lời của AI</mark><span class="n" aria-hidden="true">1</span> như ChatGPT, Gemini hay Perplexity.</p></div>
</div></header>
<main class="wrap" id="noi-dung">
<section><h2>Danh sách bài học</h2>
${intro.slice(1).map(p => `<p>${inline(p)}</p>`).join('\n')}
<ol class="lessons">
${lessons.map(x => `<li><a href="docs/${x.slug}.html"><span class="n" aria-hidden="true">${x.n}</span><b>${esc(x.title)}</b><span class="ask">${esc(x.ask)}</span></a></li>`).join('\n')}
</ol></section>
<section class="gloss end"><h2>Từ hay gặp</h2>
${gloss}
</section>
</main>`
}));
console.log(`Đã tạo ${lessons.length} bài và index.html`);
