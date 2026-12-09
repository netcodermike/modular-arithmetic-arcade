import {test} from 'node:test';
import {app} from './app.mjs';

test(app.title, () => app.check());

import assert from 'node:assert/strict';
import { arcadePuzzle } from './app.mjs';

test('clock starts and answers always occupy labeled residues, including wrap at zero', () => {
  for (let modulus = 3; modulus <= 30; modulus++) {
    for (let round = 0; round < 80; round++) {
      const {start,result} = arcadePuzzle('clock',modulus,round);
      assert.ok(start >= 0 && start < modulus);
      assert.ok(result >= 0 && result < modulus);
    }
  }
  assert.equal(arcadePuzzle('clock',3,0).start,0);
  assert.equal(arcadePuzzle('inverse',6,1).result,null);
});
