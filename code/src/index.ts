import '@fontsource/archivo-black';
import {continueRender, delayRender, registerRoot} from 'remotion';
import {Root} from './Root';
// Hold the first frame until the caption font is ready.
const fontHandle = delayRender('caption font');
document.fonts.load('88px "Archivo Black"').then(() => continueRender(fontHandle), () => continueRender(fontHandle));
registerRoot(Root);
