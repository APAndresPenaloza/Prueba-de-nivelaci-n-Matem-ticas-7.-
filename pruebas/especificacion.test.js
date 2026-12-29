// node --test pruebas/especificacion.test.js   ·   Que la prueba de nivelación cumpla su especificación (specs/). No necesita instalar nada.
const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs'), path = require('node:path');
const RAIZ = path.join(__dirname, '..'), leer = (f) => fs.readFileSync(path.join(RAIZ, f), 'utf8'), hay = (f) => fs.existsSync(path.join(RAIZ, f));
const SPECS = fs.readdirSync(path.join(RAIZ, 'specs')).sort(), DOCS = SPECS.flatMap((d) => ['spec', 'plan', 'tasks'].map((x) => `specs/${d}/${x}.md`));
const PRUEBAS = fs.readdirSync(__dirname).filter((f) => f.includes('.test.')).map((f) => path.relative(RAIZ, path.join(__dirname, f)));

test('cada requisito tiene una prueba que lo nombra', () => {
  const ids = SPECS.flatMap((d) => [...leer(`specs/${d}/spec.md`).matchAll(/^- \*\*(FR-\d{3})\*\*/gm)].map((m) => m[1]));
  const citados = new Set(PRUEBAS.flatMap((f) => [...leer(f).matchAll(/\btest\(\s*(['"`])(.*?)\1/g)]).flatMap((m) => m[2].match(/FR-\d{3}/g) || []));
  assert.ok(ids.length, 'no hay requisitos'); assert.equal(new Set(ids).size, ids.length, 'hay números repetidos');
  assert.deepEqual(ids.filter((id) => !citados.has(id)), [], 'requisitos sin prueba'); assert.deepEqual([...citados].filter((id) => !ids.includes(id)), [], 'pruebas de requisitos que no existen');
});
test('la constitución, las especificaciones, los planes y las tareas están completos', () => {
  for (const f of ['.specify/memory/constitution.md', ...DOCS]) assert.doesNotMatch(leer(f), /\[[A-Z][A-Z0-9_ #]{3,}\]|NEEDS CLARIFICATION|ACTION REQUIRED/, f);
});
test('los archivos que nombran los documentos existen', () => {
  for (const f of ['CLAUDE.md', '.specify/memory/constitution.md', ...DOCS]) for (const [, x] of leer(f).matchAll(/`((?:\.?[A-Za-z_][\w-]*\/)+[\w.-]*|[\w-]+\.(?:js|mjs|html|json|md|css|py))`/g)) assert.ok(hay(x), `${f} nombra ${x}, que no existe`);
});

// ---------------------------------------------------------------- La página, con un navegador de mentira
const html = leer('index.html'), codigo = html.match(/<script>([\s\S]*?)<\/script>/)[1];
/** Abre la prueba. memoria es lo guardado en el navegador; cambios, lo que un docente cambiaría en CONFIG; hora, el reloj. */
function abrir({ memoria = new Map(), cambios = [], hora = Date.parse('2027-02-01T08:00:00-05:00') } = {}) {
  let ahora = hora, tic = null; const bajados = [], impresas = [], ids = new Map();
  const nuevo = (clases = '') => {
    const c = new Set(clases.split(/\s+/).filter(Boolean)); let dentro = '';
    const e = { textContent: '', value: '', style: {}, children: [], classList: { add: (x) => c.add(x), remove: (x) => c.delete(x), contains: (x) => c.has(x), toggle: (x, si) => (si ? c.add(x) : c.delete(x)) }, appendChild: (h) => e.children.push(h), click: () => e.onclick && e.onclick({ preventDefault() {} }) };
    Object.defineProperty(e, 'innerHTML', { get: () => dentro, set: (x) => { dentro = x; e.children = []; } }); return e;
  };
  for (const [marca, id] of html.matchAll(/<\w+[^>]*\bid="([^"]+)"[^>]*>/g)) ids.set(id, nuevo((marca.match(/class="([^"]*)"/) || [])[1]));
  class Reloj extends Date { constructor(...a) { if (a.length) super(...a); else super(ahora); } static now() { return ahora; } }
  const mundo = {
    document: { getElementById: (id) => { assert.ok(ids.has(id), `no existe #${id}`); return ids.get(id); }, createElement: () => nuevo() }, window: { scrollTo() {}, print: () => impresas.push(1) }, location: { reload() {} },
    localStorage: { getItem: (k) => memoria.get(k) ?? null, setItem: (k, v) => memoria.set(k, v), removeItem: (k) => memoria.delete(k) }, Date: Reloj, setInterval: (g) => { tic = g; return 1; }, clearInterval: () => { tic = null; },
    Blob: class { constructor(p) { bajados.push(p.join('')); } }, URL: { createObjectURL: () => 'blob:prueba' },
  };
  require('node:vm').runInNewContext(cambios.reduce((s, [a, b]) => { assert.ok(s.includes(a), a); return s.replace(a, b); }, codigo) + '\n;globalThis.dentro = { PREGUNTAS, TEMAS, CONFIG, estado: () => st, calcular };', mundo);
  const $ = (id) => ids.get(id), v = (id) => !$(id).classList.contains('hidden');
  return {
    ...mundo.dentro, $, ve: v, memoria, bajados, impresas, hora: () => ahora,
    empezar() { $('nombre').value = 'Laura Gómez'; $('curso').value = '702'; $('btnComenzar').click(); return this; },
    /** Responde como un estudiante: busca la opción en pantalla y la toca. */
    responder(pos, bien = true) { const s = mundo.dentro.estado(), q = mundo.dentro.PREGUNTAS[s.orden[pos]]; $('grid').children[pos].click(); $('qopts').children[s.perms[s.orden[pos]].indexOf(bien ? q.c : (q.c + 1) % 4)].click(); },
    entregar() { $('btnEntregar').click(); $('mSi').click(); }, pasar(min) { ahora += min * 60000; if (tic) tic(); },
  };
}

// ---------------------------------------------------------------- Las preguntas
const plano = (s) => s.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ');
const numero = (s) => Number(s.replace(/[$\s]|cm|días|m/g, '').replace(/\./g, '').replace(',', '.').replace('−', '-'));
/** Cuánto vale una opción: una fracción, una potencia de una fracción o un número con su unidad. */
const valor = (o) => {
  let m = o.match(/^(−?)<span class="fr"><span>(\d+)<\/span><span>(\d+)<\/span><\/span>$/); if (m) return ((m[1] ? -1 : 1) * m[2]) / m[3];
  m = o.match(/<span class="fr"><span>(\d+)<\/span><span>(\d+)<\/span><\/span><span class="paren">\)<\/span><sup>(\d+)<\/sup>$/); return m ? (m[1] / m[2]) ** m[3] : numero(o);
};
/** La cuenta de cada pregunta, con los números de su propio enunciado. null: no se responde con un número. */
const CUENTA = [
  ([a, b, c, d]) => a / b + c / d, ([a, b, c, d]) => a / b / (c / d), ([a, b, c, d, e, g]) => a / b + (c / d) * (e / g), ([a, b, c, d]) => 1 - (a / b + c / d),
  ([a, b, c, d, e, g]) => (a / b) ** c * (d / e) ** g, ([a, b, c, d]) => ((a / b) ** c) ** d, ([a, b, c]) => (a / b) ** c, ([a, b, c, d, e, g]) => (a / b) ** c + (d / e) ** g,
  ([a, b]) => Math.hypot(a, b), ([a, b]) => Math.sqrt(a * a - b * b), null, ([a, b]) => Math.hypot(a, b),
  ([a, b, c, d, e]) => (d / e - b / c) * a, ([a, b, c, d, e]) => ((d / e + c) * b) / a, ([a, b, c, d, e]) => e / (a / b + c / d), null,
  ([a, b, c]) => (b / a) * c, ([a, b, c]) => (a * b) / c, ([a, b, c, d, e]) => (b / a / c) * d * e, ([a, b, c, d, e]) => (a * b * c) / (d * e),
];
const igual = (a, b) => Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(b));

test('FR-001: 20 preguntas, cuatro por tema, con cuatro opciones distintas', () => {
  const { PREGUNTAS, TEMAS } = abrir(); assert.equal(PREGUNTAS.length, 20); assert.equal(TEMAS.length, 5);
  TEMAS.forEach((t, i) => assert.equal(PREGUNTAS.filter((q) => q.t === i).length, 4, t)); for (const q of PREGUNTAS) { assert.equal(new Set(q.o).size, 4, plano(q.s)); assert.ok(q.c >= 0 && q.c < 4); }
});
test('FR-002: la respuesta marcada es la que da la cuenta, y ninguna otra opción vale lo mismo', () => {
  const { PREGUNTAS } = abrir();
  PREGUNTAS.forEach((q, i) => {
    if (!CUENTA[i]) return; const datos = (plano(q.s).replace(/(\d)\.(\d{3})/g, '$1$2').match(/−?\d+/g) || []).map((x) => Number(x.replace('−', '-'))), r = CUENTA[i](datos);
    assert.ok(igual(valor(q.o[q.c]), r), `${i + 1}. ${plano(q.s)}: la cuenta da ${r} y está marcada ${plano(q.o[q.c])}`); q.o.forEach((o, k) => assert.ok(k === q.c || !igual(valor(o), r), `${i + 1}: ${plano(o)} también es correcta`));
  });
  // 11: una sola terna cumple Pitágoras. 16: la corrección de la ecuación lleva a la solución verdadera, y la de Juan no.
  const rect = (o) => { const [a, b, c] = o.match(/\d+/g).map(Number); return a * a + b * b === c * c; }; assert.deepEqual(PREGUNTAS[10].o.map(rect), PREGUNTAS[10].o.map((_, k) => k === PREGUNTAS[10].c));
  const [, k, d] = PREGUNTAS[15].o[PREGUNTAS[15].c].match(/x − (\d+) = (\d+)/), cumple = (x) => x / 4 - 2 === 1 / 2; assert.ok(cumple(Number(k) + Number(d)) && !cumple(4));
});
test('FR-003: cada pregunta explica su procedimiento', () => { for (const q of abrir().PREGUNTAS) assert.ok(plano(q.e).trim().length > 40, plano(q.s)); });

// ---------------------------------------------------------------- Presentarla
test('FR-004: no empieza sin nombre y curso', () => { const p = abrir(); p.$('nombre').value = 'Laura'; p.$('btnComenzar').click(); assert.ok(p.ve('inicio') && p.ve('errInicio') && !p.ve('prueba')); p.empezar(); assert.ok(p.ve('prueba') && !p.ve('inicio')); });
test('FR-005: las opciones cambian de orden sin cambiar cuál es la correcta', () => {
  const orden = new Set(); for (let i = 0; i < 12; i++) { const p = abrir().empezar(); orden.add(JSON.stringify(p.estado().perms)); for (let k = 0; k < 20; k++) p.responder(k); assert.equal(p.calcular().ok, 20); } assert.ok(orden.size > 10);
});
test('FR-006: dura dos horas y se entrega sola al acabarse', () => { const p = abrir().empezar(); assert.equal(p.$('timer').textContent, '2:00:00'); p.responder(0); p.pasar(119); assert.ok(p.ve('prueba')); assert.equal(p.$('timer').textContent, '0:01:00'); p.pasar(1); assert.ok(p.ve('resultados') && !p.ve('prueba')); assert.equal(p.$('resAciertos').textContent, '1 / 20'); });
test('FR-007: al recargar siguen las respuestas y el tiempo que quedaba', () => {
  const p = abrir().empezar(); p.responder(0); p.responder(5, false); const antes = JSON.stringify(p.estado().resp), q = abrir({ memoria: p.memoria, hora: p.hora() + 10 * 60000 });
  assert.ok(q.ve('prueba')); assert.equal(JSON.stringify(q.estado().resp), antes); assert.equal(q.$('timer').textContent, '1:50:00'); const tarde = abrir({ memoria: p.memoria, hora: p.hora() + 3 * 3600000 }); assert.ok(tarde.ve('resultados'), 'si el tiempo se acabó con la página cerrada, se entrega');
});
test('FR-008: la nota va de 1,0 a 5,0 según los aciertos, y se aprueba con 3,0', () => { for (const n of [0, 1, 9, 10, 15, 20]) { const p = abrir().empezar(); for (let k = 0; k < 20; k++) if (k < n) p.responder(k); else if (k % 2) p.responder(k, false); const r = p.calcular(); assert.equal(r.nota, Math.round((1 + n / 5) * 10) / 10, String(n)); assert.equal(r.aprueba, n >= 10); } });
test('FR-009: al entregar se ve la nota, cada tema, lo que hay que reforzar y la revisión', () => {
  const p = abrir().empezar(); for (let k = 4; k < 20; k++) p.responder(k); p.$('btnEntregar').click(); assert.match(p.$('modalTxt').textContent, /Te faltan 4/); p.$('mSi').click();
  assert.equal(p.$('resNota').textContent, '4.2'); assert.equal(p.$('resEstado').textContent, 'Aprobó'); assert.equal((p.$('resTemas').innerHTML.match(/<tr>/g) || []).length, 5); assert.match(p.$('resRefuerzo').textContent, /reforzar: Operaciones con fracciones\.$/);
  assert.equal((p.$('revision').innerHTML.match(/Procedimiento:/g) || []).length, 20); assert.equal((p.$('revision').innerHTML.match(/Sin responder/g) || []).length, 4);
});
test('FR-010: los resultados se descargan para Excel y se imprimen', () => {
  const p = abrir().empezar(); p.responder(0); p.responder(1, false); p.entregar(); p.$('btnDescargar').click(); p.$('btnImprimir').click(); assert.equal(p.impresas.length, 1);
  const [cab, fila] = p.bajados[0].replace(/^\uFEFF/, '').split('\n').map((l) => l.split(';')); assert.ok(p.bajados[0].startsWith('\uFEFF'), 'sin esta marca Excel daña las tildes'); assert.equal(cab.length, 7 + 5 + 20); assert.equal(fila.length, cab.length); assert.equal(fila[0], '"Laura Gómez"'); assert.match(fila[12], /✔/); assert.match(fila[13], /✘/); assert.equal(fila[14], '"-"');
});
test('FR-011: abre sin conexión y no envía nada', () => { assert.doesNotMatch(html, /<(?:script|link|img|iframe)\b[^>]*\b(?:src|href)=/i); assert.doesNotMatch(html, /url\(\s*['"]?https?:|@import/i); assert.doesNotMatch(codigo, /\bfetch\s*\(|XMLHttpRequest|sendBeacon|WebSocket|document\.cookie/); });
test('FR-012: lo que cambia el docente vale para la prueba y para las instrucciones', () => {
  const p = abrir({ cambios: [['minutos: 120', 'minutos: 45'], ['notaAprobacion: 3.0', 'notaAprobacion: 3.5'], ['institucion: "Institución Educativa"', 'institucion: "Colegio de prueba"']] });
  assert.equal(p.$('instName').textContent, 'Colegio de prueba'); assert.equal(p.$('insTiempo').textContent, '45 minutos'); assert.equal(p.$('insNota').textContent, '3.5'); p.empezar(); assert.equal(p.$('timer').textContent, '0:45:00'); for (let k = 0; k < 10; k++) p.responder(k); assert.equal(p.calcular().aprueba, false);
  const n = abrir(); assert.equal(n.$('insTiempo').textContent, '2 horas'); assert.equal(n.$('insTotal').textContent, '20 preguntas'); assert.equal(n.$('insNota').textContent, '3.0');
});
