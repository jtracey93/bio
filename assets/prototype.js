// Throwaway: compare three reading orders using the same Hugo-rendered CV.
const url = new URL(location.href);
const variants = {
    A: ['Profile', 'profile', 'highlights', 'experience'],
    B: ['Orange', 'profile', 'highlights', 'experience'],
    C: ['Career', 'experience', 'highlights', 'profile']
};
const keys = Object.keys(variants);
const content = document.querySelector('.content');
content.id = 'top';
content.tabIndex = -1;
const header = document.querySelector('.mobileHeader');
const main = document.createElement('main');
const contact = document.querySelector('.contact');
header.append(contact);
header.insertAdjacentHTML('beforeend', `<nav aria-label="CV sections">
    <button type="button"><i class="fas fa-print" aria-hidden="true"></i> Print CV</button>
</nav>`);
const nav = header.querySelector('nav');
nav.querySelector('button').onclick = () => window.print();
main.append(...document.querySelectorAll('.section, .content__right > .sideSection:not(.avatar)'));
const languages = main.querySelector('.language')?.closest('.sideSection');
if (languages) main.append(languages);
content.replaceChildren(header, main);

function toggle(heading) {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-expanded', 'false');
    button.onclick = () => button.setAttribute('aria-expanded', button.getAttribute('aria-expanded') !== 'true');
    button.append(...heading.childNodes);
    heading.append(button);
}

const intro = document.querySelector('#profile p');
if (intro?.nextElementSibling) {
    const more = document.createElement('div');
    more.className = 'more';
    more.textContent = 'Full profile';
    intro.after(more);
    toggle(more);
}
for (const title of document.querySelectorAll('.highlights__title')) {
    const split = title.textContent.indexOf(' - ');
    if (split > 0) {
        const subtitle = document.createElement('small');
        subtitle.textContent = title.textContent.slice(split + 3);
        title.replaceChildren(title.textContent.slice(0, split), subtitle);
    }
    toggle(title);
}
for (const row of document.querySelectorAll('.experience__subheader')) {
    const heading = row.firstElementChild;
    const dates = document.createElement('span');
    dates.className = 'dates';
    dates.textContent = row.lastElementChild.textContent;
    heading.prepend(dates);
    row.replaceChildren(heading);
    toggle(heading);
}

document.body.insertAdjacentHTML('beforeend', `<div id="switcher" role="group" aria-label="Design prototype">
    <button aria-label="Previous design">&larr;</button>
    <output></output>
    <button aria-label="Next design">&rarr;</button>
</div>
<a id="back-to-top" href="#top" aria-label="Back to top" title="Back to top" hidden>&uarr;</a>`);
const backToTop = document.getElementById('back-to-top');
new IntersectionObserver(([entry]) => {
    backToTop.hidden = entry.isIntersecting;
}).observe(header);
const bar = document.getElementById('switcher');
let current = url.searchParams.get('variant');

function order(key) {
    const [, ...sections] = variants[key];
    main.prepend(...sections.map(id => document.getElementById(id)).filter(Boolean));
}

function show(key) {
    current = key;
    document.body.dataset.variant = key;
    order(key);
    nav.querySelectorAll('a').forEach(link => link.remove());
    for (const section of main.children) {
        const title = section.querySelector('h2').textContent;
        if (!section.id) section.id = title.toLowerCase().replace(/\s+/g, '-');
        const link = document.createElement('a');
        link.href = '#' + section.id;
        link.textContent = title;
        nav.lastElementChild.before(link);
    }
    bar.querySelector('output').value = `${key} / ${variants[key][0]}`;
}

function cycle(step) {
    const key = keys[(keys.indexOf(current) + step + keys.length) % keys.length];
    url.searchParams.set('variant', key);
    url.hash = '';
    history.replaceState(null, '', url);
    show(key);
    document.body.scrollTop = 0;
}
bar.firstElementChild.onclick = () => cycle(-1);
bar.lastElementChild.onclick = () => cycle(1);
document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
        event.target.isContentEditable || event.target.matches('input, textarea, select')) return;
    if (event.key === 'ArrowLeft') cycle(-1);
    if (event.key === 'ArrowRight') cycle(1);
});
window.addEventListener('beforeprint', () => order('A'));
window.addEventListener('afterprint', () => order(current));
show(current);
if (url.hash) {
    await document.fonts.ready;
    document.getElementById(url.hash.slice(1))?.scrollIntoView();
}
