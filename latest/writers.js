// Who appears on /latest/. Anybody can write a Nostr comment on a web page and tag it with any app
// name, and most of what the relays hold is bots and tests, so this page shows a selection: the
// comments of the keys below, asked for by key. A key is a hex public key; to add a writer, add
// a line. To leave out one comment, add its event id to hide.
window.NCWriters = {
    writers: [
        'cb8db3a901199d6b94029f784c934c71b4a36561870d108e7b6b6c4cb3b0ead1', // joey, who makes NostrComments
        'efc2b6e59480f0e55cc87c69af06b6d1a11fa25e4ea95a439878c41799c53c19',
        '46f3c7bb33cc3019049b76dc89dbb96e34c247bdda68b6ad8632682793ff8a1a', // Emre
    ],
    hide: [
        'e6bdd2fc6425a190e62f14c97f9a764e278fb01eb3822ba5eeb6921c2ad6dc4d', // "Test"
        'abd354ccc7d6919bb147d6e38972d6ab216ff0b8d77de2c79bfbb78b3e3221b0', // a first test, Aug 2026
        'f5b8d70f4b057abc12fe962e7695ef335319000929eeefbc174c207a218d85ed', // bbb.org: same text as on click2houston.com
    ],
};
