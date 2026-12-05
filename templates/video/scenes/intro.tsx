import {Background, Caption, Heading} from '../../../shared/components';
import {C} from '../theme';

export function Intro() {
  return (
    <Background>
      <Heading text="__NAME__" color={C.accent} />
      <Caption text="Replace this scene with your first one." delay={20} />
    </Background>
  );
}
