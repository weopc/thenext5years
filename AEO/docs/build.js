// Tạo HTML từ các file .md trong docs/. Chạy: node AEO/docs/build.js
const fs = require('fs'), path = require('path');
const read = f => fs.readFileSync(path.join(__dirname, f), 'utf8').replace(/\r\n/g, '\n');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = s => esc(s)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, u) => `<a href="${u.replace(/\.md$/, '.html')}">${t}</a>`)
  .replace(/(^|\s)(https?:\/\/[^\s<]+)/g, '$1<a href="$2">$2</a>')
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
    if (l.trim() === '<details>') {
      b = take(i, /^(?!<\/details>)/); i += b.length + 1;
      const [, sum] = b.join('\n').match(/<summary>(.+?)<\/summary>/);
      out.push(`<details class="answer"><summary>${inline(sum)}</summary>\n${render(b.slice(1).filter(x => !x.startsWith('<summary>')).join('\n')).html}\n</details>`);
    } else if ((m = l.match(/^(#{2,3}) (.+)/))) {
      const id = `muc-${out.filter(x => /^<h[23]/.test(x)).length + 1}`, n = m[1].length;
      if (n === 2) toc.push([id, plain(m[2])]);
      out.push(`<h${n} id="${id}">${inline(m[2])}</h${n}>`); i++;
    } else if (/^\|/.test(l)) { b = take(i, /^\|/); out.push(table(b)); i += b.length; }
    else if (/^> /.test(l)) {
      b = take(i, /^>( |$)/); i += b.length;
      const t = b.map(x => x.slice(2)).join('\n');
      out.push(t.includes('→')
        ? `<ol class="flow">${t.split('→').map(x => `<li><span>${inline(plain(x).trim())}</span></li>`).join('')}</ol>`
        : `<blockquote><p>${inline(t).replace(/\n/g, '<br>')}</p></blockquote>`);
    } else if ((m = l.match(/^(- |\d+\. )/))) {
      const ol = /\d/.test(m[1]), re = ol ? /^\d+\. / : /^- /; b = take(i, re); i += b.length;
      const start = ol && parseInt(m[1]) > 1 ? ` start="${parseInt(m[1])}"` : '';
      out.push(`<${ol ? 'ol' : 'ul'}${start}>${b.map(x => `<li>${inline(x.replace(re, ''))}</li>`).join('\n')}</${ol ? 'ol' : 'ul'}>`);
    } else {
      b = take(i, /^(?!#{1,3} |\||>( |$)|- |\d+\. )\s*\S/); if (!b.length) throw Error('Không đọc được dòng: ' + l);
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
const modules = idx.split(/^### Module /m).slice(1).map(part => {
  const [, m, name] = part.match(/^(\d+)\. (.+)/);
  const slug = part.match(/^\[Giới thiệu module\]\((.+?)\.md\)$/m)[1];
  return { m, name, slug, lessons: [...part.matchAll(/^\| \[Bài (\d+)\. (.+?)\]\((.+?)\.md\) \| (.+?) \|$/gm)].map(x => ({ m, n: +x[1], title: x[2], slug: x[3], ask: x[4] })) };
});
const lessons = modules.flatMap(x => x.lessons);
// Thứ tự đọc: trang giới thiệu module, rồi các bài của module đó
const pages = modules.flatMap(x => [{ m: x.m, slug: x.slug, title: x.name, ask: `Module ${x.m} dùng để làm gì, gồm những bài nào?`, lessons: x.lessons }, ...x.lessons]);
const nameOf = x => x.n ? `Bài ${x.n}. ${x.title}` : `Module ${x.m}. ${x.title}`;

const lessonBody = ({ n, h1, count, home, html, toc, pager }) => `<header class="hero"><div class="wrap">
<nav class="bar" aria-label="Điều hướng"><a href="${home}">← Danh sách bài học</a><span>${count}</span></nav>
<div class="lesson-head">${n ? `<span class="n" aria-hidden="true">${n}</span>` : ''}<h1>${inline(h1)}</h1></div>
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
<nav class="pager" aria-label="Chuyển bài">${pager}</nav>
</main>`;

pages.forEach((x, i) => {
  const src = read(x.slug + '.md');
  const h1 = x.n ? src.match(/^# (?:Module \d+, bài|Bài) \d+\. (.+)$/m)[1] : nameOf(x);
  // Bỏ tiêu đề, dòng điều hướng và khối ghi chú nguồn ở đầu file .md
  const { html, toc } = render(src.replace(/^# .+\n\s*(> .*(Tài liệu|Khóa học|Bài học gốc|Module gốc).*\n)*/, '').replace(/^\[.*Mục lục\].*\n/m, '')
    .replace('{{danh-sach-bai}}', () => `| Bài | Học xong bạn trả lời được |\n|---|---|\n${x.lessons.map(y => `| [${nameOf(y)}](${y.slug}.md) | ${y.ask} |`).join('\n')}`));
  const to = f => path.posix.relative(path.posix.dirname(x.slug), f);
  const home = to('../index.html');
  const link = (y, cls, label) => y ? `<a class="${cls}" href="${to(y.slug + '.html')}" rel="${cls}"><small>${label}</small><b>${esc(nameOf(y))}</b></a>` : '';
  const pager = link(pages[i - 1], 'prev', '← Phần trước') + (link(pages[i + 1], 'next', 'Phần tiếp theo →') || `<a class="next" href="${home}"><small>Bài cuối</small><b>Về danh sách bài học</b></a>`);
  fs.writeFileSync(path.join(__dirname, x.slug + '.html'), page({
    title: `${x.n ? `Bài ${x.n}. ${h1}` : h1} | ${course}`, desc: x.ask, css: to('style.css'),
    body: lessonBody({ n: x.n, h1, count: x.n ? `Module ${x.m} · Bài ${x.n}/${lessons.length}` : `Giới thiệu module ${x.m}/${modules.length}`, home, html, toc, pager })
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
${modules.map(({ m, name, slug, lessons }) => `<h3>Module ${m}. ${esc(name)}</h3>
<ol class="lessons">
<li><a href="docs/${slug}.html"><span class="n i" aria-hidden="true">i</span><b>Giới thiệu module</b><span class="ask">Module này dùng để làm gì?</span></a></li>
${lessons.map(x => `<li><a href="docs/${x.slug}.html"><span class="n" aria-hidden="true">${x.n}</span><b>${esc(x.title)}</b><span class="ask">${esc(x.ask)}</span></a></li>`).join('\n')}
</ol>`).join('\n')}
</section>
<section class="gloss end"><h2>Từ hay gặp</h2>
${gloss}
</section>
</main>`
}));
console.log(`Đã tạo ${lessons.length} bài, ${modules.length} trang giới thiệu module và index.html`);
