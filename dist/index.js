import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useHeroAnimationFrame, useHeroReady } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';
const W = { '100': '100', '200': '200', '300': '300', '400': '400', '500': '500', '600': '600', '700': '700', '800': '800', '900': '900' };
function easeInOut(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
function LetterMorphHero(props) {
    const { rootRef, reducedMotion, phrases = 'STORY\nSPACE\nSOUND\nSHAPE', holdDuration = 1500, morphDuration = 700, perLetterStagger = 60, blurAmount = 10, textColor = '#ffffff', fontSize = 180, headingFontFamily = 'Inter', headingFontWeight = '800', transparentBackground = false, bgColor = '#0a0c14', } = props;
    const weight = W[String(headingFontWeight)] ?? '800';
    useHeroReady(props);
    React.useEffect(() => { if (!headingFontFamily || headingFontFamily === 'Inherit')
        return; try {
        loadGoogleFont(headingFontFamily, { weights: ['400', '500', '600', '700', '800', '900'] });
    }
    catch { /* */ } }, [headingFontFamily]);
    const list = React.useMemo(() => String(phrases || '').split('\n').map((l) => l.trim()).filter(Boolean), [phrases]);
    const maxLen = React.useMemo(() => list.reduce((m, s) => Math.max(m, s.length), 0), [list]);
    const aRefs = React.useRef([]);
    const bRefs = React.useRef([]);
    const st = React.useRef({ idx: 0, phase: 'hold', acc: 0 });
    useHeroAnimationFrame(rootRef, ({ delta }) => {
        if (reducedMotion || list.length === 0)
            return;
        const s = st.current;
        s.acc += delta;
        const cur = list[s.idx % list.length] ?? '';
        const nxt = list[(s.idx + 1) % list.length] ?? '';
        const stag = Math.max(0, perLetterStagger) / 1000;
        const dur = Math.max(0.12, morphDuration / 1000);
        const totalMorph = dur + stag * Math.max(0, maxLen - 1);
        if (s.phase === 'hold') {
            for (let i = 0; i < maxLen; i++) {
                const a = aRefs.current[i], b = bRefs.current[i];
                if (a) {
                    a.textContent = cur.charAt(i) || '';
                    a.style.opacity = '1';
                    a.style.transform = 'translateY(0) scale(1)';
                    a.style.filter = 'blur(0px)';
                }
                if (b) {
                    b.textContent = '';
                    b.style.opacity = '0';
                    b.style.filter = 'blur(0px)';
                }
            }
            if (s.acc * 1000 >= holdDuration) {
                s.phase = 'morph';
                s.acc = 0;
            }
        }
        else {
            for (let i = 0; i < maxLen; i++) {
                const aCh = cur.charAt(i);
                const bCh = nxt.charAt(i);
                const tStart = i * stag;
                const t = Math.max(0, Math.min(1, (s.acc - tStart) / dur));
                const e = easeInOut(t);
                const same = aCh && bCh && aCh === bCh;
                const a = aRefs.current[i], b = bRefs.current[i];
                if (a) {
                    a.textContent = aCh || '';
                    if (same) {
                        a.style.opacity = '1';
                        a.style.transform = 'translateY(0) scale(1)';
                        a.style.filter = 'blur(0px)';
                    }
                    else {
                        a.style.opacity = `${1 - e}`;
                        a.style.transform = `translateY(${-e * 30}%) scale(${1 - e * 0.2})`;
                        a.style.filter = `blur(${e * blurAmount}px)`;
                    }
                }
                if (b) {
                    b.textContent = bCh || '';
                    if (same) {
                        b.style.opacity = '0';
                    }
                    else {
                        b.style.opacity = `${e}`;
                        b.style.transform = `translateY(${(1 - e) * 30}%) scale(${0.8 + e * 0.2})`;
                        b.style.filter = `blur(${(1 - e) * blurAmount}px)`;
                    }
                }
            }
            if (s.acc >= totalMorph) {
                s.idx = (s.idx + 1) % list.length;
                s.phase = 'hold';
                s.acc = 0;
            }
        }
    });
    const ff = headingFontFamily && headingFontFamily !== 'Inherit' ? `"${headingFontFamily}", system-ui` : 'system-ui';
    return (_jsxs(_Fragment, { children: [_jsx("crazygl-stage", { style: { background: transparentBackground ? 'transparent' : bgColor } }), _jsx("crazygl-content", { children: _jsx("crazygl-heading", { class: "crazygl-lm-h", role: "heading", "aria-level": 1, style: { fontFamily: ff, fontWeight: weight, fontSize: `${Math.max(28, fontSize)}px`, color: textColor }, children: Array.from({ length: maxLen }, (_, i) => (_jsxs("span", { className: "crazygl-lm-cell", children: [list.map((p, k) => {
                                const ch = p.charAt(i);
                                return ch ? _jsx("span", { className: "crazygl-lm-pad", "aria-hidden": "true", children: ch }, `pad-${k}`) : null;
                            }), _jsx("span", { ref: (el) => { aRefs.current[i] = el; }, className: "crazygl-lm-a", children: (list[0] ?? '').charAt(i) || '' }), _jsx("span", { ref: (el) => { bRefs.current[i] = el; }, className: "crazygl-lm-b" })] }, i))) }) })] }));
}
export default function LetterMorph(props) { return _jsx(CrazyGLWrapper, { hero: LetterMorphHero, metadata: metadata, ...props }); }
export { metadata };
