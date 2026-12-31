// The Instagram reel of this site. Made with tools/reel/render.mjs
export default {
  url: 'index.html?film', hook: 'Write it down\nand let it go', hookTop: 16, bg: '#0a1230', split: .66, ready: w => !!w.site,
  music: { root: 55, scale: 'major', chords: [0, 4, 5, 3], bpm: 66, lead: 'flute', seed: 91, pad: .9 }, siteSound: .55,
  async play(r) {
    const s = r.win.site; s.again(); s.send();
    r.code('lantern.js', `// hot air is lighter than what I carry\nconst lantern = new Lantern(words);\nlantern.light();\nlantern.y -= warmth * time;`, 3); await r.wait(2.7); r.hideHook(); await r.wait(.7); for (let i = 1; i < (r.short ? 3 : 5); i++) { await r.tap(r.W * .5, r.H * .86); if (i === 1) r.code('letgo.js', `hand.open();\nsky.take(lantern);`, 1.1); await r.wait(r.short ? 3 : 3.4); }
    r.code('everyone.js', `// you were never the only one\nfor (const person of shore)\n  person.letGo();`, 1.6); await r.wait(1.2);
    r.mark('finale'); s.release(); r.full(1.5); await r.wait(r.short ? 7.2 : 9);
    await r.note('Noor,', 'It got so light up there.<br>I wish you had seen it.', 'Yours, Sam', r.short ? 2.8 : 3.8, 66); await r.fade(.5);
  }
};
