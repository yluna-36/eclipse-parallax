import assert from 'node:assert/strict';
import { camera, eclipse, discCoverage, INITIAL, project, SUN, MOON } from './geometry.mjs';
import { MAP_POINTS, MISSING_STAR, isStarVisible, canCollectStar, blockedBySphere } from './constellation.mjs';

assert.equal(discCoverage(1, 1, 2), 0);
assert.equal(discCoverage(1, 2, 0), 1);
assert.equal(discCoverage(2, 1, 0), .25);
assert.ok(Math.abs(discCoverage(1, 1, 1) - (2 / 3 - Math.sqrt(3) / (2 * Math.PI))) < 1e-12);
const alignment = camera(0, 0);
assert.equal(eclipse(alignment), 1);
assert.equal(eclipse(camera(INITIAL.yaw, INITIAL.pitch)), 0);
for (const [width, height] of [[360, 640], [1280, 720]]) {
  for (const point of [SUN, MOON]) {
    const p = project(point, alignment, width, height);
    assert.equal(p.x, width / 2);
    assert.equal(p.y, height / 2);
  }
}
const missing = MAP_POINTS[MISSING_STAR];
assert.equal(isStarVisible(missing, alignment), false);
assert.equal(blockedBySphere([0,0,1],[0,0,2],[0,0,-1],.5),false);
const offset = camera(.4, 0);
assert.ok(isStarVisible(missing, offset));
assert.equal(canCollectStar('exploring', MISSING_STAR, offset),false);
assert.equal(canCollectStar('searching', MISSING_STAR, offset),true);
assert.equal(canCollectStar('searching', MISSING_STAR, alignment),false);
assert.equal(canCollectStar('searching', MISSING_STAR - 1, offset),false);
for (let x = -68; x <= 68; x++) {
  const a = eclipse(camera(x / 100, 0));
  assert.ok(a >= 0 && a <= 1);
  assert.ok(Math.abs(a - eclipse(camera(-x / 100, 0))) < 1e-10);
}
console.log('日食覆盖、投影、遮挡与拾取测试通过');
