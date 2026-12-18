import React from 'react';
import {Composition} from 'remotion';
import {Video} from './Video';
import tl from '../public/timeline.json';
import tl2 from '../public/timeline2.json';
import {M2Video} from './M2';
import {StoryVideo} from './Story';
import {StoryVideo as StoryVideo11} from './Story11';
import {StoryVideo as StoryVideo12} from './Story12';
import tl5 from '../public/timeline5.json';
import {RaceVideo} from './MinuteTwo';
import tl6 from '../public/timeline6.json';
import tl4 from '../public/timeline4.json';
import tl3 from '../public/timeline3.json';
export const FPS = 30;
export const Root: React.FC = () => (<>
  <Composition id="M1" component={Video} width={1920} height={1080} fps={FPS}
    durationInFrames={Math.ceil(tl.total * FPS)} defaultProps={{placeholders: true}} />

  <Composition id="M2" component={M2Video} width={1920} height={1080} fps={FPS} durationInFrames={Math.ceil(tl2.total * FPS)} />
  <Composition id="M3" component={StoryVideo} width={1920} height={1080} fps={FPS} durationInFrames={Math.ceil(tl3.total * FPS)} />
  <Composition id="M4" component={StoryVideo11} width={1920} height={1080} fps={FPS} durationInFrames={Math.ceil(tl4.total * FPS)} />
  <Composition id="M5" component={StoryVideo12} width={1920} height={1080} fps={FPS} durationInFrames={Math.ceil(tl5.total * FPS)} />
  <Composition id="R1" component={RaceVideo} width={1920} height={1080} fps={FPS} durationInFrames={Math.ceil(tl6.total * FPS)} />
</>);
