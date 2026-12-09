// The /latest/ page: a status line, a list and a button for older comments. Reading and its rules
// are createFeed and readLatest in ../lib/read.js, drawing is ../lib/draw.js; who is shown is
// writers.js.
(function () {
'use strict';
const { RELAYS, createFeed, readLatest, canVerify } = window.NCRead;
const { drawThread } = window.NCDraw;

const $ = id => document.getElementById(id);
const status = msg => { $('status').textContent = msg; };
const feed = createFeed(window.NCWriters);

async function more() {
    if (!canVerify()) return status('This page needs https to check signatures, so it shows nothing without it.');
    $('more').hidden = true;
    status('Asking ' + RELAYS.length + ' relays…');
    await readLatest(feed, (view, done) => {
        drawThread($('thread'), view);
        if (!view.count) return status(done ? 'No comments found on these relays.' : 'Checking signatures…');
        const n = view.count + (view.count === 1 ? ' comment' : ' comments');
        const on = view.pages + (view.pages === 1 ? ' page' : ' pages');
        status(done ? `${n}, on ${on}` : n + ' so far — checking votes and names…');
        if (done) $('more').hidden = !view.older;
    }, (i, total) => status(`Checking signatures… ${i} of ${total}`));
}

$('more').onclick = more;
more();
})();
