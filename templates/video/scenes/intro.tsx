import {makeScene2D} from '@canvas-commons/2d';
import {heading, setup} from '../../../shared/components';
import {C} from '../theme';

export default makeScene2D(function* (view) {
  const caption = setup(view);
  yield* heading(view, '__NAME__', C.accent);
  yield* caption('Replace this scene with your first one.', 2);
});
