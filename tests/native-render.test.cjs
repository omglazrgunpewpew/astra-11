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

test('each native pixel is sampled exactly once per cycle', () => {
  const layout = new Function('w', 'h', 's', 'liveStep', 'reuse',
    code('const stepX=reuse?', 'const stage=reuse?') +
    'return {dx,dy,rw,rh,stepX,stepY}');
  for (const [w,h] of [[1920,1080],[1397,791],[2,2]]) {
    for (const ground of [0,1,2]) {
      const first = layout(w,h,{ground},0,true);
      const offsets = new Set();
      for (let i=0;i<first.stepX*first.stepY;i++) {
        const {dx,dy,rw,rh,stepX,stepY} = layout(w,h,{ground},i,true);
        assert.ok(dx>=0 && dx<stepX && dy>=0 && dy<stepY);
        assert.ok(rw*stepX>=w && rh*stepY>=h);
        offsets.add(dx+','+dy);
      }
      assert.equal(offsets.size,first.stepX*first.stepY);
      const reset = layout(w,h,{ground},0,false);
      assert.deepEqual([reset.rw,reset.rh],[w,h]);
    }
  }
});

test('a cut, size change or spin change invalidates the sky', () => {
  const reusable = new Function('pose','livePose',
    'const live=true,s={pitch:pose[2],yaw:pose[3]},view={angle:pose[4],ox:pose[5],oy:pose[6],r:pose[7]},h=pose[1];' +
    code('const prev=livePose;', 'const drift=reuse?')+'return !!reuse;');
  const a = [1920,1080,6,-28,0,960,540,172,.9,true,0];
  assert.equal(reusable(a,a),true);
  assert.equal(reusable(a,null),false);
  for(const [index,value] of [[0,1600],[1,720],[2,30],[5,0],[7,220],[8,.5],[9,false],[10,2]]) {
    const b = a.slice(); b[index] = value;
    assert.equal(reusable(a,b),false);
  }
});
