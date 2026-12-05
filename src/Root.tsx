import {videos} from './videos.generated';

/** Registers every video's compositions; the list is generated from src/videos/. */
export function Root() {
  return (
    <>
      {videos.map(({slug, Compositions}) => (
        <Compositions key={slug} />
      ))}
    </>
  );
}
