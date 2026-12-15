import gsap from 'gsap';

/**
 * One master timeline drives the flower and camera together.
 *
 * 0–15   the stem rises, leaves unfold and the rose blooms
 * 15–18  descend to a sentence on the lower leaf
 * 18–26  hold on English, glide to Hindi, then hold on Hindi
 * 26–34  pull back to the flower and mirror, then free orbit
 */
export const DURATION = 34;

export function createGrowthTimeline(u, cam, { onComplete } = {}) {
  const set = {
    uGrow: 0.06,
    uAssemble: 0,
    uBudScale: 0.16,
    uBloom: 0,
    uLeaf: 0,
    uLeafOpen: 0,
    uSway: 0,
    uDust: 0,
    uFocus: 0,
    uPan: 0,
  };
  for (const [k, v] of Object.entries(set)) u[k].value = v;
  Object.assign(cam, { radius: 4.2, az: 32, el: 13, follow: 1, ty: 1.2, close: 0 });

  const tl = gsap.timeline({ defaults: { lazy: false }, onComplete });
  // Retain the original relative timing of the growth and camera orbit.
  const growth = gsap.timeline({ defaults: { lazy: false } });
  growth.to(u.uDust, { value: 1, duration: 4, ease: 'sine.out' }, 0)
    .to(u.uAssemble, { value: 1, duration: 22, ease: 'none' }, 0.4)
    .to(u.uBudScale, { value: 1, duration: 10, ease: 'power1.inOut' }, 0.4)
    .to(u.uGrow, { value: 1, duration: 13.5, ease: 'sine.inOut' }, 1.0)
    .to(u.uLeaf, { value: 1, duration: 8.5, ease: 'sine.inOut' }, 4.5)
    .to(u.uLeafOpen, { value: 1, duration: 7.5, ease: 'sine.inOut' }, 8.5)
    .to(u.uBloom, { value: 1, duration: 13, ease: 'sine.inOut' }, 10)
    // camera: three-quarter on the bud, follow the growth, circle the bloom, then reveal
    .to(cam, { radius: 7.2, az: 68, el: 14, duration: 10, ease: 'sine.inOut' }, 0)
    .to(cam, { radius: 9.2, az: 112, el: 19, duration: 6, ease: 'sine.inOut' }, 10)
    .to(cam, { radius: 10.5, az: 162, el: 30, follow: 0.6, ty: 5.6, duration: 7, ease: 'sine.inOut' }, 16);

  tl.add(growth.duration(15), 0)
    .to(cam, { close: 1, duration: 3, ease: 'sine.inOut' }, 15)
    .to(u.uFocus, { value: 1, duration: 1.25, ease: 'sine.inOut' }, 16.5)
    .to(u.uPan, { value: 1, duration: 2, ease: 'sine.inOut' }, 21)
    .to(cam, { close: 0, duration: 3.5, ease: 'sine.inOut' }, 26)
    .to(u.uFocus, { value: 0, duration: 1.25, ease: 'sine.inOut' }, 26.25)
    .to(cam, { radius: 12, az: 194, el: 13, follow: 0, ty: 4.1, duration: 3.5, ease: 'sine.inOut' }, 26)
    .to(u.uSway, { value: 1, duration: 4, ease: 'sine.inOut' }, 28.5)
    .to(cam, { radius: 23, az: 206, el: 6, ty: 1.4, duration: 1.5, ease: 'sine.inOut' }, 29.5)
    .to(cam, { radius: 21, az: 236, el: 5, ty: 0.6, duration: 3, ease: 'sine.inOut' }, 31);
  return tl;
}
