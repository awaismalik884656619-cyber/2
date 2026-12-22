// Vertical 9:16 edition. The story is selected by the VIDEO env var (default 03_lantern_knocks).
import {Composition} from 'remotion';
import {Movie, TOTAL} from '@story/Movie';
export const Root = () => (<>
  <Composition id="Video" component={Movie} durationInFrames={TOTAL} fps={30} width={2160} height={3840} />
  <Composition id="Preview" component={Movie} durationInFrames={TOTAL} fps={30} width={540} height={960} />
</>);
