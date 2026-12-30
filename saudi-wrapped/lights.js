// Imported only when the visitor approaches #birth.


  // An abusive entry gives the ordinary card, with the month in place of the name. Decided on this device; nothing is sent or kept.
  const FOLD = { 'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ٱ': 'ا', 'ؤ': 'و', 'ئ': 'ي', 'ى': 'ي', 'ی': 'ي', 'ة': 'ه', 'ک': 'ك', 'گ': 'ك', 'ڤ': 'ف', 'پ': 'ب', 'چ': 'ج', 'ء': '',
    'а': 'a', 'с': 'c', 'е': 'e', 'і': 'i', 'о': 'o', 'р': 'p', 'ѕ': 's', 'х': 'x', 'у': 'y', 'к': 'k', 'ı': 'i' };
  const LATIN = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', 8: 'b', '@': 'a', $: 's', '!': 'i', '|': 'i' };
  const ARABIC = { 1: 'ا', 2: 'ا', 3: 'ع', 5: 'خ', 6: 'ط', 7: 'ح', 9: 'ص', '|': 'ا', '!': 'ا' };
  const BAD = new Set('10rt6p1 10vjgni 111akmt 119c1wk 11ax4x0 12apl1u 12bcrvo 12dvdtj 12m9aqm 12matid 12occc1 12p7h5s 12rfsyf 12t62tj 1323475 13gcf4v 13j77rf 13m73y 14182ua 1494hxa 14vmvlc 156xwyy 15g8gu7 15h39mr 15mb4qd 15n92f9 15s6pd5 15yz8tr 162u1le 16akgql 16calqj 16h9t6t 16muxur 16sfx5w 16y4puf 170s6f5 171i4v0 17fswjz 17odyya 17vb4r2 180yyml 186j3um 18b2yg0 18ouxhw 18ova3j 18rp1i5 18v0br2 19cjp5p 1a5l7xv 1a5lbi9 1a61xqr 1ac94p1 1aefxee 1agrl7z 1aiept1 1ayko02 1azk4l6 1b8mbw5 1bl1coi 1bt46cr 1bx7dsm 1cdat30 1cvyvr 1difrwn 1diznqf 1djyhkb 1dy6fws 1e7rla6 1e938pe 1el5bzl 1emq3pt 1epmue0 1esqnx5 1eykvuu 1eypo2x 1fjlb05 1g28d67 1gin9r7 1gpo3cj 1h2dof1 1hedqqy 1hkugs3 1hnq35b 1horf1p 1i4dt9e 1i8n00a 1iq96um 1iqy38o 1irxh74 1isv8pn 1j7bi1k 1js0u7k 1jw96u4 1jzsh01 1k15177 1kb8gx5 1keu38m 1kpvn98 1kuoybt 1l0fbck 1l9twfv 1lfygde 1lwhe3o 1ml1arz 1ml7kos 1mnixmt 1mr3ap6 1mujvbl 1mzbimw 1n0flo9 1n9mvz7 1nlom6u 1o90kc3 1oj5bbd 1olg5hm 1olgcrh 1oulv20 1owdy8b 1oy01ui 1p0zkyi 1p1lbn 1p4gzq5 1pljuj8 1pv4yf3 1q8s244 1qoom00 1qpbxv2 1qyxfxc 1r0wl9t 1r4bh0r 1r5tkyj 1rgpzk 1rjx1ki 1rql8jo 1rqqe77 1s5t79h 1so4raw 1t2xt0s 1t73ssq 1t8e79x 1tg6n1v 1tnshmh 1to5mu4 1uf36xm 1ujtzv 1uk6xc0 1uvcgwl 1v20qgv 1v23naz 1vxzmdd 1w36s2 1w72vyi 1wny59r 1wocp35 1ws8wdb 1wscy61 1wys8qe 1x19k6w 1xph8ax 1xpv86a 1xu2i54 1xu6fxs 1y2idl4 1y8aqzz 1ybd1p0 1ydjvfz 1ye7ke9 1yhhiuh 1yld6bc 1ypwc4q 29q0gg 2a0u6p 2dtx2w 2j2kz4 2s7x96 3f9avp 3iov24 3yn1lm 44dtp6 4d63yo 4ebizh 4k55d1 4ku42x 4usrgk 581cik 5coy6l 5hh9l3 5jtywm 6d81ra 6i7u9a 6sye9i 70jeq 77e0od 7imb52 7k1a47 7qh4wz 81w1mk 8eqx7 8pjfap 8qc78k 8sc3wx 8vqbho 8y8aez 8yhv4c 9f61cy 9intwl 9rv1o0 9zlubu ajxa3q apri8o asiggt avtrte az1t88 bdsdm7 bproln braivl bvnh0q bytofq ccqfom cljbux clszau czhyp9 d1pjjg d6t67y d7d25w dn0vim dqpznt e7awgo ec6yfl ecyko5 edh6bx ei29o6 es8zpf ev35jr f0hsls f3nzui fegg6a ffc88h fjmtuq fjq658 fryjvz ftkq50 g65k3i gzentg h327n2 hdnnx3 hnpexz hp4wk6 hq0j66 hxiyke hy3b2b i6h4v5 iitjj2 j74j6d j7tu5i jdpw1j jj2s62 k2vzyw kiwl5n l5cyu5 m1dsey mj5cif mz0xxf n004q3 nfrq66 nnaxbu nskbay oicr39 p9y8h8 pcemr3 pfj82o pxl9tw q03971 ql012l qlwdv3 rfh4cm rmbfz6 rquouo rst8g3 rwzhzw s0c1vn sfdh0n so9asw sqtnvq szhkvm t3g8q0 t7041i tfb3xr u0mzdl u5iopy uarx3t uizzae us82td uwy1dn uz5w1c v7q8eo va4hpo vfwubg vp3fra vsfvrz vwung1 w11yqw w7oquv wnu0k5 wq8m03 wsyf54 wytj5p wz6h7q x0q8dk x4x3bi x65p8h xavaji xbafex xd05pn xerm9c xn3df2 xpsvdi xy2tmk y9fow7 yp3cn6 yw3jm4 z216l7 z6aq0g zkrk05 ztm2yh zwib2g'.split(' ').filter(Boolean));
  const NAMES = new Set('111355 14dmegb 177pv40 1fbkpio 1rcizqk 1u0fnwi 1x2v66t 22p9e5 di9d01 tpncp4 u67zpm vwyhmd xi8yea yt0kzk'.split(' ').filter(Boolean));
  const mark = s => { let h = 2166136261; for (const c of 'zq' + s) h = Math.imul(h ^ c.codePointAt(0), 16777619); return (h >>> 0).toString(36); };
  function abusive(entry) {
    const flat = [...entry.normalize('NFKD').replace(/[\p{M}\p{Cf}ـ]/gu, '').toLowerCase()].map(c => FOLD[c] ?? c).join('')
      .replace(/٥/g, 'ه').replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632);
    const forms = s => {
      const map = /[؀-ۿ]/.test(s) ? ARABIC : LATIN, plain = s.replace(/[^\p{L}\p{N}]/gu, '');
      return [plain, plain.replace(/\d/g, ''), [...s].map(c => map[c] ?? c).join('').replace(/[^\p{L}]/gu, '')];
    };
    const hit = s => forms(s).some(w => {
      const all = [w, w.replace(/(.)\1{2,}/gu, '$1$1'), w.replace(/(.)\1{2,}/gu, '$1')];
      for (const x of [...all]) for (const p of ['ال', 'يا', 'وال', 'بال', 'يال']) if (x.startsWith(p) && x.length > p.length + 1) all.push(x.slice(p.length));
      return all.some(x => x.length > 1 && (BAD.has(mark(x)) || BAD.has(mark('~' + x.replace(/(.)\1+/gu, '$1')))));
    });
    const words = flat.split(/\s+/).filter(Boolean), bare = w => w.replace(/[^\p{L}\p{N}@$!|]/gu, '');
    // Whole words; words cut into single letters; words with marks between them; and the whole entry run together.
    const spelled = words.map(bare).map(w => w.length > 1 ? ' ' : w).join('').split(' ').filter(w => w.length > 2);
    const phrases = words.flatMap((_, i) => [2, 3].map(n => words.slice(i, i + n).map(bare).join('')));
    if (phrases.some(p => forms(p).some(f => BAD.has(mark('+' + f))))) return true;
    // Words side by side, run together: "f uck". Allowed only for a few real names: "Chin K".
    const bares = words.map(bare).filter(Boolean);
    for (let i = 0; i < bares.length; i++) for (let n = 2; n < 5 && i + n <= bares.length; n++) {
      const piece = bares.slice(i, i + n);
      if (hit(piece.join('')) && !NAMES.has(mark('^' + piece.join(' ')))) return true;
    }
    return [...words, ...words.flatMap(w => w.split(/[^\p{L}\p{N}@$!|]+/u)).filter(w => w.length > 1), ...spelled].some(hit);
  }
export async function mount(root, lang, send) {
  const base = new URL('./card/', import.meta.url).href;
  const get = async path => {
    const res = await fetch(base + path);
    if (!res.ok) throw new Error();
    return res.json();
  };
  const [cfg, words, { drawBirthCard }] = await Promise.all([
    get('months.json?v=19e20b460f'), get('WORDS.json?v=23445d8c7a'), import('./card/birth-card.js?v=9de8acbf41')
  ]);
  const field = root.querySelector('input'), month = root.querySelector('select');
  const view = root.querySelector('.lights-view'), note = root.querySelector('[role=status]');
  const share = root.querySelector('[data-share]'), save = root.querySelector('[data-save]');
  const part = 'birth_month';
  let revision = 0, frame, timer, file, announced = false;

  const typed = () => { const name = field.value.trim(); return name && abusive(name) ? '' : name; };

  function update() {
    const token = ++revision;
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    file = null;
    save.disabled = share.disabled = true;
    root.querySelector('[data-retry]').hidden = true;
    note.textContent = '';
    view.setAttribute('aria-busy', 'true');
    frame = requestAnimationFrame(async () => {
      const key = month.value, name = typed();
      try {
        const { canvas } = await drawBirthCard({ name, month: key, lang, size: 'chat' }, { base, cfg, words });
        if (token !== revision) return;
        const t = words[key][lang];
        canvas.setAttribute('role', 'img');
        canvas.setAttribute('aria-label', [name ? t.born : t.none_top + ' ' + t.month,
          name ? t.title : t.title_none, t.answer_kicker, t.answer, t.fact, t.source].join(' '));
        view.replaceChildren(canvas);
        view.setAttribute('aria-busy', 'false');
        // Paint first. Prepare the file during idle typing time so share retains tap activation.
        timer = setTimeout(() => canvas.toBlob(blob => {
          if (token !== revision) return;
          if (!blob) { note.textContent = root.dataset.fail; return; }
          file = new File([blob], 'saudi-wrapped-2026.png', { type: 'image/png' });
          save.disabled = false;
          let supported = false;
          try { supported = !!navigator.share && !!navigator.canShare?.({ files: [file] }); } catch {}
          share.hidden = !supported;
          share.disabled = !supported;
        }, 'image/png'), 100);
      } catch {
        if (token !== revision) return;
        view.replaceChildren();
        view.setAttribute('aria-busy', 'false');
        note.textContent = root.dataset.fail;
        root.querySelector('[data-retry]').hidden = false;
      }
    });
  }

  function record(channel) {
    if (!announced) { send('birth_month_card'); announced = true; }
    send('share_click', { channel, part });
  }
  function download(picture) {
    const link = document.createElement('a');
    link.download = picture.name;
    link.href = URL.createObjectURL(picture);
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    send('share_card', { part });
  }
  share.onclick = async () => {
    const picture = file;
    if (!picture) return;
    record('native');
    try {
      await navigator.share({ files: [picture] });
      send('share_card', { part });
    } catch (error) {
      if (error.name === 'AbortError' || picture !== file) return;
      download(picture);
      note.textContent = root.dataset.hint;
    }
  };
  // The page shows the chat size, which Send shares. Save draws the Story size only when it is asked for.
  save.onclick = async () => {
    if (!file) return;
    const token = revision;
    save.disabled = true;
    try {
      const { canvas } = await drawBirthCard({ name: typed(), month: month.value, lang, size: 'story' }, { base, cfg, words });
      const blob = await new Promise(done => canvas.toBlob(done, 'image/png'));
      if (token !== revision) return;
      if (!blob) throw new Error();
      record('download');
      download(new File([blob], 'saudi-wrapped-2026-story.png', { type: 'image/png' }));
    } catch { if (token === revision) note.textContent = root.dataset.fail; }
    if (token === revision) save.disabled = false;
  };
  field.oninput = update;
  month.onchange = () => { view.replaceChildren(); update(); };
  update();
}
