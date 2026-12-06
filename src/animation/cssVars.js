// מעביר את ההגדרות מקובץ animations.js לעיצוב (CSS),
// כדי שגם האנימציות שכתובות ב CSS ישתמשו באותם מספרים
import { boom, loader, tiles, pageTransition } from '../data/animations.js';

const ms = (v) => `${v}ms`;

export function applyAnimationVars() {
  const vars = {
    '--boom-fade': ms(boom.fadeDuration),
    '--boom-scale-duration': ms(boom.scaleDuration),
    '--boom-scale': boom.startScale,
    '--boom-ease': boom.ease,

    '--tile-rise': `${tiles.rise}px`,
    '--tile-scale': tiles.startScale,
    '--tile-rise-duration': ms(tiles.riseDuration),
    '--tile-fade-duration': ms(tiles.fadeDuration),
    '--tile-ease': tiles.ease,
    '--tile-logo-scale': tiles.logoStartScale,
    '--tile-logo-duration': ms(tiles.logoDuration),
    '--tile-logo-delay': ms(tiles.logoDelay),

    '--loader-bg': loader.background,
    '--loader-scale': loader.frameScale,
    '--loader-top': loader.frameTop,
    '--loader-radius': `${loader.frameRadius}px`,
    '--loader-desk-fade': ms(loader.deskFade),
    '--loader-layer-pop': ms(loader.layerPop),
    '--loader-layer-fade': ms(loader.layerFade),
    '--loader-layer-ease': loader.layerEase,
    '--loader-screen-pop': ms(loader.screenPop),
    '--loader-screen-ease': loader.screenEase,
    '--loader-color-spread': ms(loader.colorSpread),
    '--loader-color-ease': loader.colorEase,
    '--loader-dive': ms(loader.diveDuration),
    '--loader-dive-ease': loader.diveEase,
    '--loader-x': loader.xColor,
    '--loader-bar-bg': loader.barBackground,
    '--loader-bar-border': loader.barBorder,
    '--loader-bar-fill': loader.barFill,
    '--loader-bar-color': loader.barFillColor,
    '--loader-bar-x': loader.barX,
    '--loader-number': loader.numberColor,
    '--loader-number-color': loader.numberColorPurple,

    '--intro-text-duration': ms(pageTransition.textDuration),
    '--intro-text-move': ms(pageTransition.textMoveDuration),
    '--intro-text-gap': ms(pageTransition.textGap),
    '--intro-text-ease': pageTransition.textEase,
  };
  const root = document.documentElement.style;
  Object.entries(vars).forEach(([k, v]) => root.setProperty(k, String(v)));
}
