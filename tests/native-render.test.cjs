// Run with node --test tests/native-render.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const html = fs.readFileSync(require('node:path').join(__dirname, '../index.html'), 'utf8');
const source = html.slice(html.indexOf('<script>') + 8, html.lastIndexOf('</script>'));

function code(start, end) {
  const i = source.indexOf(start), j = source.indexOf(end, i + 1);
  assert.ok(i >= 0 && j > i, start);
  return source.slice(i, j);
}

test('desktop script parses', () => { new Function(source); });

function engine(scale) {
  const prefs={scale,fps:0}, F={}, gov={refresh:16.67,every:1,cost:22}, close={on:true,mix:1};
  const setup=code('const nativeMode=()', 'const scales=');
  const governor=code('function govern(fps,busy)', 'if(!close.on||+prefs.scale)');
  const init = new Function('prefs','F','gov','close',
    'let t=0;const now=()=>t,stopwatch=true,tellHole=()=>{};' + setup + governor +
    '} setRenderScale();return {reset:setRenderScale,tick:()=>{t+=501;govern(60,0)}}');
  return {gov,F,prefs,close,...init(prefs,F,gov,close)};
}

test('pressure only reduces the gas grid in Native 60', () => {
  const {gov,F,tick,close}=engine('native60');
  assert.deepEqual([F.res,gov.sky,gov.gas],[1,.30,.44]);
  close.mix=.8;
  for(let i=0;i<12;i++)tick();
  assert.equal(gov.gas,.44);
  close.mix=1;
  for(let i=0;i<12;i++)tick();
  assert.deepEqual([F.res,gov.scale,gov.gas],[1,1,.40]);
  gov.cost=8;
  for(let i=0;i<40;i++)tick();
  assert.deepEqual([F.res,gov.gas],[1,.50]);
});

test('leaving Native 60 clears effect overrides', () => {
  const {gov,F,prefs,reset}=engine('native60');
  for(const scale of [1,0,.84,.68,.52]){
    prefs.scale=scale;reset();
    assert.deepEqual([F.res,gov.scale,gov.sky,gov.gas],[scale||1,scale||1,1,1]);
  }
});
