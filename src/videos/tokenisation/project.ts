/// <reference types="@canvas-commons/core/project" />
import {makeProject} from '@canvas-commons/core';

import intro from './scenes/intro?scene';
import metric from './scenes/metric?scene';
import character from './scenes/character?scene';
import byte from './scenes/byte?scene';
import word from './scenes/word?scene';
import bpe from './scenes/bpe?scene';
import summary from './scenes/summary?scene';

export default makeProject({
  name: 'tokenisation',
  scenes: [intro, metric, character, byte, word, bpe, summary],
});
