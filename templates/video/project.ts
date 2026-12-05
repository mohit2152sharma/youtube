/// <reference types="@canvas-commons/core/project" />
import {makeProject} from '@canvas-commons/core';

import intro from './scenes/intro?scene';

export default makeProject({
  name: '__NAME__',
  scenes: [intro],
});
