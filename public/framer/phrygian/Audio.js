var __dai_window=typeof window!=="undefined"?window:undefined;var __dai_navigator=typeof __dai_window!=="undefined"?navigator:undefined;

// http-url:https://framerusercontent.com/modules/NRKVbMFYrBaqL0rx532t/2NLwQRLJdaV5jyzPAzvG/Audio.js#Audio
import { jsx as _jsx2, jsxs as _jsxs2, Fragment as _Fragment } from "react/jsx-runtime";
import { useRef as useRef4, useState as useState4, useEffect as useEffect7, useCallback as useCallback3 } from "react";
import { addPropertyControls as addPropertyControls2, ControlType as ControlType5, RenderTarget as RenderTarget4, withCSS as withCSS2 } from "./_framer-runtime.js";
import { MotionValue as MotionValue2, motion as motion2, animate as animate3, useMotionValueEvent } from "framer-motion";

// http-url:https://framerusercontent.com/modules/VTUDdizacRHpwbkOamr7/AykinQJbgwl92LvMGZwu/constants.js
import { ControlType } from "./_framer-runtime.js";
var fontStack = `"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"`;
var containerStyles = {
  position: "relative",
  width: "100%",
  height: "100%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
};
var emptyStateStyle = {
  ...containerStyles,
  borderRadius: 6,
  background: "rgba(136, 85, 255, 0.3)",
  color: "#85F",
  border: "1px dashed #85F",
  flexDirection: "column"
};
var defaultEvents = {
  onClick: {
    type: ControlType.EventHandler
  },
  onMouseEnter: {
    type: ControlType.EventHandler
  },
  onMouseLeave: {
    type: ControlType.EventHandler
  }
};
var fontSizeOptions = {
  type: ControlType.Number,
  title: "Font Size",
  min: 2,
  max: 200,
  step: 1,
  displayStepper: true
};
var fontControls = {
  font: {
    type: ControlType.Boolean,
    title: "Font",
    defaultValue: false,
    disabledTitle: "Default",
    enabledTitle: "Custom"
  },
  fontFamily: {
    type: ControlType.String,
    title: "Family",
    placeholder: "Inter",
    hidden: ({ font }) => !font
  },
  fontWeight: {
    type: ControlType.Enum,
    title: "Weight",
    options: [
      100,
      200,
      300,
      400,
      500,
      600,
      700,
      800,
      900
    ],
    optionTitles: [
      "Thin",
      "Extra-light",
      "Light",
      "Regular",
      "Medium",
      "Semi-bold",
      "Bold",
      "Extra-bold",
      "Black"
    ],
    hidden: ({ font }) => !font
  }
};

// http-url:https://framerusercontent.com/modules/D4TWeLfcxT6Tysr2BlYg/iZjmqdxVx1EOiM3k1FaW/useOnNavigationTargetChange.js
import { useIsInCurrentNavigationTarget } from "./_framer-runtime.js";
import { useEffect } from "react";
function useOnEnter(onEnter, enabled) {
  return useOnSpecificTargetChange(true, onEnter, enabled);
}
function useOnExit(onExit, enabled) {
  return useOnSpecificTargetChange(false, onExit, enabled);
}
function useOnSpecificTargetChange(goal, callback, enabled = true) {
  const isInTarget = useIsInCurrentNavigationTarget();
  useEffect(() => {
    if (enabled && isInTarget === goal)
      callback();
  }, [
    isInTarget
  ]);
}

// http-url:https://framerusercontent.com/modules/ExNgrA7EJTKUPpH6vIlN/eiOrSJ2Ab5M9jPCvVwUz/useConstant.js
import { useRef } from "react";
function useConstant(init) {
  const ref = useRef(null);
  if (ref.current === null) {
    ref.current = init();
  }
  return ref.current;
}

// http-url:https://framerusercontent.com/modules/D2Lz5CmnNVPZFFiZXalt/QaCzPbriZBfXWZIIycFI/colorFromToken.js
import { Color } from "./_framer-runtime.js";

// http-url:https://framerusercontent.com/modules/3mKFSGQqKHV82uOV1eBc/5fbRLvOpxZC0JOXugvwm/isMotionValue.js
import { MotionValue } from "./_framer-runtime.js";
var isMotionValue = (v) => v instanceof MotionValue;

// http-url:https://framerusercontent.com/modules/xDiQsqBGXzmMsv7AlEVy/uhunpMiNsbXxzjlXsg1y/useUniqueClassName.js
import * as React from "react";

// http-url:https://framerusercontent.com/modules/ETACN5BJyFTSo0VVDJfu/NHRqowOiXkF9UwOzczF7/variantUtils.js
import { ControlType as ControlType2 } from "./_framer-runtime.js";

// http-url:https://framerusercontent.com/modules/eMBrwoqQK7h6mEeGQUH8/GuplvPJVjmxpk9zqOTcb/isBrowser.js
import { useMemo } from "react";

// http-url:https://framerusercontent.com/modules/v9AWX2URmiYsHf7GbctE/XxKAZ9KlhWqf5x1JMyyF/useOnChange.js
import { useEffect as useEffect3 } from "react";
function useOnChange(value, callback) {
  useEffect3(
    () => (
      // @ts-ignore this should be detected as a MV :shrug:
      isMotionValue(value) ? value.onChange(callback) : void 0
    )
  );
}

// http-url:https://framerusercontent.com/modules/4zHZnO5JojN1PrIbu2jm/revv9QCWpkh8lPzi2jje/time.js
function secondsToMinutes(seconds) {
  const minutes = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return minutes + ":" + (s < 10 ? "0" : "") + s;
}

// http-url:https://framerusercontent.com/modules/kNDwabfjDEb3vUxkQlZS/fSIr3AOAYbGlfSPgXpYu/useAutoMotionValue.js
import { useCallback, useEffect as useEffect4, useRef as useRef2 } from "react";
import { motionValue, animate, RenderTarget } from "./_framer-runtime.js";
function useAutoMotionValue(inputValue, options) {
  var ref;
  const optionsRef = useRef2(options);
  const animation = useRef2();
  const didInitialMount = useRef2(false);
  const isOnCanvas = RenderTarget.current() === RenderTarget.canvas;
  const onChangeDeps = (options === null || options === void 0 ? void 0 : options.onChangeDeps) ? options.onChangeDeps : [];
  const onChange = useCallback(options === null || options === void 0 ? void 0 : options.onChange, [
    ...onChangeDeps
  ]);
  const transformer = useCallback(
    (value2) => ((ref = optionsRef.current) === null || ref === void 0 ? void 0 : ref.transform) ? optionsRef.current.transform(value2) : value2,
    []
  );
  const value = useConstant(
    () => isMotionValue(inputValue) ? inputValue : motionValue(transformer(inputValue))
  );
  useEffect4(() => {
    if (!isMotionValue(inputValue) && didInitialMount.current) {
      var ref1, ref2;
      const newValue = transformer(inputValue);
      (ref1 = animation.current) === null || ref1 === void 0 ? void 0 : ref1.stop();
      if (onChange)
        onChange(newValue, value);
      if (((ref2 = optionsRef.current) === null || ref2 === void 0 ? void 0 : ref2.animate) && !isOnCanvas) {
        var ref3;
        animation.current = animate(value, newValue, (ref3 = optionsRef.current) === null || ref3 === void 0 ? void 0 : ref3.transition);
      } else {
        value.set(newValue);
      }
    }
    didInitialMount.current = true;
  }, [
    inputValue,
    ...onChangeDeps
  ]);
  return value;
}

// http-url:https://framerusercontent.com/modules/cuQH4dmpDnV8YK1mSgQX/KqRXqunFjE6ufhpc7ZRu/useFontControls.js
import { fontStore } from "./_framer-runtime.js";
import { useEffect as useEffect5 } from "react";
var fontWeights = { 100: "Thin", 200: "Extra-light", 300: "Light", 400: "Regular", 500: "Medium", 600: "Semi-bold", 700: "Bold", 800: "Extra-bold", 900: "Black" };
function useFontControls(props) {
  const { fontFamily = "Inter", fontSize = 16, fontWeight = 400, font = false } = props;
  const fontWeightName = fontWeights[fontWeight];
  const customFontStack = `"${fontFamily} ${fontWeightName}", "${fontFamily}", ${fontStack}`;
  const fontFamilyStyle = fontFamily ? { fontSize, fontWeight, fontFamily: customFontStack } : { fontSize, fontWeight };
  const fetchCustomFonts = async () => {
    await fontStore.loadWebFontsFromSelectors([`CUSTOM;${fontFamily}`, `CUSTOM;${fontFamily} ${fontWeightName}`, `GF;${fontFamily}-${fontWeightName.toLowerCase()}`]).catch((e) => console.error(e));
  };
  useEffect5(() => {
    if (font)
      fetchCustomFonts();
  }, [font, fontFamily, fontWeight]);
  return fontFamilyStyle;
}

// http-url:https://framerusercontent.com/modules/afBE9Yx1W6bY5q32qPxe/m3q7puE2tbo1S2C0s0CT/useRenderTarget.js
import { useMemo as useMemo2 } from "react";
import { RenderTarget as RenderTarget2 } from "./_framer-runtime.js";

// http-url:https://framerusercontent.com/modules/zGkoP8tPDCkoBzMdt5uq/0zFSjxIYliHxrQQnryFX/useControlledState.js
import * as React2 from "react";

// http-url:https://framerusercontent.com/modules/5SM58HxZHxjjv7aLMOgQ/WXz9i6mVki0bBCrKdqB3/propUtils.js
import { useMemo as useMemo3 } from "react";
import { ControlType as ControlType3 } from "./_framer-runtime.js";
function useRadius(props) {
  const { borderRadius, isMixedBorderRadius, topLeftRadius, topRightRadius, bottomRightRadius, bottomLeftRadius } = props;
  const radiusValue = useMemo3(
    () => isMixedBorderRadius ? `${topLeftRadius}px ${topRightRadius}px ${bottomRightRadius}px ${bottomLeftRadius}px` : `${borderRadius}px`,
    [
      borderRadius,
      isMixedBorderRadius,
      topLeftRadius,
      topRightRadius,
      bottomRightRadius,
      bottomLeftRadius
    ]
  );
  return radiusValue;
}
var borderRadiusControl = {
  borderRadius: {
    title: "Radius",
    type: ControlType3.FusedNumber,
    toggleKey: "isMixedBorderRadius",
    toggleTitles: [
      "Radius",
      "Radius per corner"
    ],
    valueKeys: [
      "topLeftRadius",
      "topRightRadius",
      "bottomRightRadius",
      "bottomLeftRadius"
    ],
    valueLabels: [
      "TL",
      "TR",
      "BR",
      "BL"
    ],
    min: 0
  }
};
function usePadding(props) {
  const { padding, paddingPerSide, paddingTop, paddingRight, paddingBottom, paddingLeft } = props;
  const paddingValue = useMemo3(
    () => paddingPerSide ? `${paddingTop}px ${paddingRight}px ${paddingBottom}px ${paddingLeft}px` : padding,
    [
      padding,
      paddingPerSide,
      paddingTop,
      paddingRight,
      paddingBottom,
      paddingLeft
    ]
  );
  return paddingValue;
}
var paddingControl = {
  padding: {
    type: ControlType3.FusedNumber,
    toggleKey: "paddingPerSide",
    toggleTitles: [
      "Padding",
      "Padding per side"
    ],
    valueKeys: [
      "paddingTop",
      "paddingRight",
      "paddingBottom",
      "paddingLeft"
    ],
    valueLabels: [
      "T",
      "R",
      "B",
      "L"
    ],
    min: 0,
    title: "Padding"
  }
};

// http-url:https://framerusercontent.com/modules/AHY1z1xp5QsxaZBkEL9H/7Qvf2RhlgA8L1UHMchaV/Slider.js
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { addPropertyControls, ControlType as ControlType4, RenderTarget as RenderTarget3, withCSS } from "./_framer-runtime.js";
import { animate as animate2, transform, motion, useTransform } from "framer-motion";
import { useRef as useRef3, useState as useState3, useCallback as useCallback2 } from "react";

// http-url:https://framerusercontent.com/modules/0tL3NK6Gdibfi84549mt/wxfj3uKBUiepHMkJD9XI/lodash.js
var FUNC_ERROR_TEXT = "Expected a function";
var nativeMax = Math.max;
var nativeMin = Math.min;
var NAN = 0 / 0;
var reTrim = /^\s+|\s+$/g;
var reIsBadHex = /^[-+]0x[0-9a-f]+$/i;
var reIsBinary = /^0b[01]+$/i;
var reIsOctal = /^0o[0-7]+$/i;
var freeParseInt = parseInt;
var now = function() {
  return Date.now();
};
function isObject(value) {
  var type = typeof value;
  return value != null && (type == "object" || type == "function");
}
function toNumber(value) {
  if (typeof value == "number") {
    return value;
  }
  if (typeof value == "symbol") {
    return NAN;
  }
  if (isObject(value)) {
    var other = typeof value.valueOf == "function" ? value.valueOf() : value;
    value = isObject(other) ? other + "" : other;
  }
  if (typeof value != "string") {
    return value === 0 ? value : +value;
  }
  value = value.replace(reTrim, "");
  var isBinary = reIsBinary.test(value);
  return isBinary || reIsOctal.test(value) ? freeParseInt(value.slice(2), isBinary ? 2 : 8) : reIsBadHex.test(value) ? NAN : +value;
}
function debounce(func, wait, options) {
  var lastArgs, lastThis, maxWait, result, timerId, lastCallTime, lastInvokeTime = 0, leading = false, maxing = false, trailing = true;
  if (typeof func != "function") {
    throw new TypeError(FUNC_ERROR_TEXT);
  }
  wait = toNumber(wait) || 0;
  if (isObject(options)) {
    leading = !!options.leading;
    maxing = "maxWait" in options;
    maxWait = maxing ? nativeMax(toNumber(options.maxWait) || 0, wait) : maxWait;
    trailing = "trailing" in options ? !!options.trailing : trailing;
  }
  function invokeFunc(time) {
    var args = lastArgs, thisArg = lastThis;
    lastArgs = lastThis = void 0;
    lastInvokeTime = time;
    result = func.apply(thisArg, args);
    return result;
  }
  function leadingEdge(time) {
    lastInvokeTime = time;
    timerId = setTimeout(timerExpired, wait);
    return leading ? invokeFunc(time) : result;
  }
  function remainingWait(time) {
    var timeSinceLastCall = time - lastCallTime, timeSinceLastInvoke = time - lastInvokeTime, timeWaiting = wait - timeSinceLastCall;
    return maxing ? nativeMin(timeWaiting, maxWait - timeSinceLastInvoke) : timeWaiting;
  }
  function shouldInvoke(time) {
    var timeSinceLastCall = time - lastCallTime, timeSinceLastInvoke = time - lastInvokeTime;
    return lastCallTime === void 0 || timeSinceLastCall >= wait || timeSinceLastCall < 0 || maxing && timeSinceLastInvoke >= maxWait;
  }
  function timerExpired() {
    var time = now();
    if (shouldInvoke(time)) {
      return trailingEdge(time);
    }
    timerId = setTimeout(timerExpired, remainingWait(time));
  }
  function trailingEdge(time) {
    timerId = void 0;
    if (trailing && lastArgs) {
      return invokeFunc(time);
    }
    lastArgs = lastThis = void 0;
    return result;
  }
  function cancel() {
    if (timerId !== void 0) {
      clearTimeout(timerId);
    }
    lastInvokeTime = 0;
    lastArgs = lastCallTime = lastThis = timerId = void 0;
  }
  function flush() {
    return timerId === void 0 ? result : trailingEdge(now());
  }
  function debounced() {
    var time = now(), isInvoking = shouldInvoke(time);
    lastArgs = arguments;
    lastThis = this;
    lastCallTime = time;
    if (isInvoking) {
      if (timerId === void 0) {
        return leadingEdge(lastCallTime);
      }
      if (maxing) {
        clearTimeout(timerId);
        timerId = setTimeout(timerExpired, wait);
        return invokeFunc(lastCallTime);
      }
    }
    if (timerId === void 0) {
      timerId = setTimeout(timerExpired, wait);
    }
    return result;
  }
  debounced.cancel = cancel;
  debounced.flush = flush;
  return debounced;
}
function throttle(func, wait, options) {
  var leading = true, trailing = true;
  if (typeof func != "function") {
    throw new TypeError(FUNC_ERROR_TEXT);
  }
  if (isObject(options)) {
    leading = "leading" in options ? !!options.leading : leading;
    trailing = "trailing" in options ? !!options.trailing : trailing;
  }
  return debounce(func, wait, {
    leading,
    maxWait: wait,
    trailing
  });
}

// http-url:https://framerusercontent.com/modules/AHY1z1xp5QsxaZBkEL9H/7Qvf2RhlgA8L1UHMchaV/Slider.js
var KnobOptions;
(function(KnobOptions2) {
  KnobOptions2["Hide"] = "Hide";
  KnobOptions2["Hover"] = "Hover";
  KnobOptions2["Show"] = "Show";
})(KnobOptions || (KnobOptions = {}));
var Slider = withCSS(function Slider2(props) {
  const { value: valueProp, trackHeight, fillColor, focusColor, min, max, onChange, onChangeLive, onMax, onMin, trackColor, trackRadius, knobSize, knobColor, constrainKnob, shadow, shouldAnimateChange, transition, overdrag, knobSetting, style } = props;
  const [hovered, setHovered] = useState3(false);
  const [focused, setFocused] = useState3(false);
  const onCanvas = RenderTarget3.current() === RenderTarget3.canvas;
  const shouldAnimate = shouldAnimateChange && !onCanvas;
  const isConstrained = constrainKnob && knobSetting === KnobOptions.Show;
  const showKnob = knobSetting !== KnobOptions.Hide;
  const input = useRef3();
  const knobPadding = 8;
  const updateValue = useCallback2((newVal, target) => {
    throttledInputUpdate(newVal);
    if (onChange)
      onChange(newVal);
    if (shouldAnimate)
      animate2(target, newVal, transition);
    else
      requestAnimationFrame(() => target.set(newVal));
  }, [transition, shouldAnimate, onChange]);
  const value = useAutoMotionValue(valueProp, { onChange: updateValue, transform: (value2) => transform(value2, [0, 100], [min, max]) });
  const knobX = useTransform(value, [min, max], ["0%", "100%"]);
  const normalizedValue = useTransform(value, [min, max], [0, 1]);
  const throttledInputUpdate = useCallback2(throttle((val) => {
    var ref;
    if ((ref = input.current) === null || ref === void 0 ? void 0 : ref.value)
      input.current.value = val;
  }, 100), [input]);
  useOnChange(value, (val) => {
    if (isMotionValue(valueProp))
      throttledInputUpdate(val);
    if (onMax && val >= max)
      onMax();
    if (onMin && val <= min)
      onMin();
    if (onChangeLive)
      onChangeLive(val);
  });
  const handleInputChange = (e) => {
    updateValue(parseFloat(e.target.value), value);
  };
  const handleMouseDown = (e) => {
    if (parseFloat(e.target.value) !== 0)
      updateValue(parseFloat(e.target.value), value);
  };
  const handleMouseUp = () => {
  };
  const totalKnobWidth = showKnob ? knobSize + knobPadding : knobPadding;
  const totalHeight = Math.max(knobSize + knobPadding, trackHeight);
  return /* @__PURE__ */ _jsxs("div", { className: "framer-default-slider", onMouseEnter: () => setHovered(true), onMouseLeave: () => setHovered(false), style: { position: "relative", ...style, alignItems: "center", justifyContent: "flex-start", border: `0px solid ${focusColor}`, "--framer-default-slider-height": totalHeight, "--framer-default-slider-width": totalKnobWidth }, children: [/* @__PURE__ */ _jsx("input", { ref: input, style: { flexShrink: 0, minHeight: totalHeight, opacity: 0, margin: 0, display: "flex", ...style, WebkitTapHighlightColor: "rgba(0, 0, 0, 0)", ...!isConstrained && { width: `calc(100% + ${totalKnobWidth}px)`, marginLeft: -totalKnobWidth / 2 } }, onFocus: () => setFocused(true), onBlur: () => setFocused(false), type: "range", min, max, defaultValue: -1, step: "any", onChange: handleInputChange, onMouseDown: handleMouseDown, onMouseUp: handleMouseUp }), /* @__PURE__ */ _jsx("div", { style: { background: trackColor, position: "absolute", top: `calc(50% - ${Math.ceil(trackHeight / 2)}px)`, borderRadius: trackRadius, display: "flex", height: trackHeight, width: "100%", transformOrigin: "left", pointerEvents: "none", overflow: "hidden" }, children: /* @__PURE__ */ _jsx(motion.div, { style: { height: trackHeight, width: "100%", background: fillColor, scaleX: normalizedValue, position: "absolute", top: `calc(50% - ${Math.ceil(trackHeight / 2)}px)`, transformOrigin: "left", pointerEvents: "none" } }) }), /* @__PURE__ */ _jsx(motion.div, { style: { x: knobX, position: "absolute", display: "flex", top: `calc(50% - ${Math.floor(knobSize / 2)}px)`, pointerEvents: "none", ...isConstrained ? { width: `calc(100% - ${knobSize}px`, left: 0 } : { width: `100%`, left: -knobSize / 2 } }, children: /* @__PURE__ */ _jsx(motion.div, { initial: false, animate: { scale: hovered && knobSetting === KnobOptions.Hover || knobSetting === KnobOptions.Show ? 1 : 0 }, transition: { type: "spring", stiffness: 900, damping: 40 }, style: { transformOrigin: "50% 50%", width: knobSize, height: knobSize, borderRadius: "50%", background: knobColor, pointerEvents: "none", boxShadow: `0px 1px 2px 0px ${shadow}, 
                                0px 2px 4px 0px ${shadow}, 
                                0px 4px 8px 0px ${shadow}` } }) })] });
}, [".framer-default-slider input[type=range] {  width: 100%; height: 100% background:transparent margin: 0;}", ".framer-default-slider input[type=range]:focus { outline: none; }", ".framer-default-slider input[type=range]::-ms-track { width: 100%; cursor: pointer; background: transparent; border-color: transparent; color: transparent; }", ".framer-default-slider input[type=range]::-webkit-slider-thumb { height: var(--framer-default-slider-height, 0px); width: var(--framer-default-slider-width, 0px); border-radius: 0;  background: none; }", ".framer-default-slider input[type=range]::-moz-range-thumb { height: var(--framer-default-slider-height, 0px); width: var(--framer-default-slider-width, 0px); border-radius: 0;  background: none; }", ".framer-default-slider input[type=range]::-ms-thumb  { height: var(--framer-default-slider-height, 0px); width: var(--framer-default-slider-width, 0px); border-radius: 0;  background: none; }"]);
Slider.displayName = "Slider";
Slider.defaultProps = { height: 20, width: 200, trackHeight: 4, fillColor: "#09F", trackColor: "#DDD", knobColor: "#FFF", focusColor: "rgba(0, 153, 255,0)", shadow: "rgba(0,0,0,0.1)", knobSize: 20, overdrag: true, min: 0, max: 100, value: 50, trackRadius: 5, knobSetting: KnobOptions.Show, constrainKnob: false, transition: { type: "spring", delay: 0, stiffness: 750, damping: 50 }, shouldAnimateChange: true };
addPropertyControls(Slider, {
  fillColor: { title: "Tint", type: ControlType4.Color },
  trackColor: { title: "Track", type: ControlType4.Color },
  knobColor: { title: "Knob", type: ControlType4.Color },
  shadow: { type: ControlType4.Color, title: "Shadow" },
  // focusColor: {
  //     title: "Focus",
  //     type: ControlType.Color,
  // },
  shouldAnimateChange: { type: ControlType4.Boolean, title: "Changes", enabledTitle: "Animate", disabledTitle: "Instant" },
  transition: { type: ControlType4.Transition, defaultValue: Slider.defaultProps.transition },
  knobSetting: { type: ControlType4.Enum, displaySegmentedControl: true, title: "Knob", options: ["Hide", "Hover", "Show"] },
  constrainKnob: { type: ControlType4.Boolean, title: "Constrain", enabledTitle: "Yes", disabledTitle: "No", hidden: ({ knobSetting }) => knobSetting !== KnobOptions.Show },
  knobSize: { type: ControlType4.Number, title: "Knob", min: 10, max: 100, hidden: ({ knobSetting }) => knobSetting === KnobOptions.Hide },
  value: { type: ControlType4.Number, title: "Value", min: 0, max: 100, unit: "%" },
  trackHeight: { title: "Height", type: ControlType4.Number, min: 0 },
  min: { title: "Min", type: ControlType4.Number, displayStepper: true },
  trackRadius: { type: ControlType4.Number, displayStepper: true, min: 0, max: 200, title: "Radius" },
  max: { title: "Max", type: ControlType4.Number, displayStepper: true },
  onChange: { type: ControlType4.EventHandler },
  onMax: { type: ControlType4.EventHandler },
  onMin: { type: ControlType4.EventHandler }
});

// http-url:https://framerusercontent.com/modules/NRKVbMFYrBaqL0rx532t/2NLwQRLJdaV5jyzPAzvG/Audio.js#Audio
var isMotionValue2 = (v) => v instanceof MotionValue2;
var SrcType;
(function(SrcType2) {
  SrcType2["Video"] = "Upload";
  SrcType2["Url"] = "URL";
})(SrcType || (SrcType = {}));
function PlayTime(props) {
  const { currentTime, startTime } = props;
  const [playTime, setPlayTime] = useState4("0:00");
  useEffect7(() => {
    setPlayTime(secondsToMinutes(startTime));
  }, [startTime]);
  useOnChange(currentTime, (latest) => {
    setPlayTime(secondsToMinutes(latest));
  });
  return /* @__PURE__ */ _jsx2(_Fragment, { children: playTime });
}
var checkIfPlaying = (player) => player.current && !player.current.paused && !player.current.ended && player.current.readyState > 2;
var Audio = withCSS2(function Audio2(props) {
  const { playing, background, progressColor, trackHeight, gap, trackColor, srcUrl, srcType, srcFile, loop, font, autoPlay, progress, volume, showTime, showTrack, playPauseCursor, showPlayPause, onTimeUpdate, onMetadata, onPlay, onPause, onEnd, pauseOnExit, onPlayGlobalPauseOption } = props;
  let iconCursor = "pointer";
  if (!!playPauseCursor) {
    iconCursor = playPauseCursor;
  } else if (props?.style?.cursor) {
    iconCursor = props.style.cursor;
  }
  const [isPlaying, setIsPlaying] = useState4(false);
  const [duration, setDuration] = useState4(0);
  const player = useRef4();
  const playerInfo = useRef4({ ready: false, animation: null });
  const trackProgress = useAutoMotionValue(progress, { transform: (value) => value * 0.01, onChange: (newValue, value) => {
    if (player.current.duration) {
      player.current.currentTime = newValue * player.current.duration;
      handlePlayStateUpdate("motionHook");
    }
  } });
  const padding = usePadding(props);
  const borderRadius = useRadius(props);
  const { fontSize } = useFontControls(props);
  const shouldPlay = RenderTarget4.current() === RenderTarget4.preview;
  const shouldPausePlayers = onPlayGlobalPauseOption === "pause";
  const url = srcType === "URL" ? srcUrl : srcFile;
  const shouldAutoPlay = shouldPlay && playing;
  const handlePlayStateUpdate = useCallback3((_) => {
    const currentDuration = player.current.duration;
    const currentTime = player.current.currentTime;
    playerInfo.current?.animation?.stop();
    if (Math.abs(currentTime - trackProgress.get()) > 0.5) {
      trackProgress.set(currentTime);
    }
    if (!shouldPlay)
      return;
    const isNowPlaying = checkIfPlaying(player);
    if (isPlaying !== isNowPlaying)
      setIsPlaying(isNowPlaying);
    if (isNowPlaying && shouldPlay) {
      playerInfo.current.animation = animate3(trackProgress, currentDuration, { type: "tween", ease: "linear", duration: currentDuration - currentTime });
    }
  }, [shouldPlay, isPlaying]);
  const pauseAllAudioPlayers = () => {
    const audioPlayerElements = document.querySelectorAll(".framer-audio");
    audioPlayerElements.forEach((el) => {
      el.pause();
    });
  };
  const playAudio = () => {
    if (shouldPlay)
      player.current.play().catch((e) => {
      });
  };
  const pauseAudio = () => {
    player.current.pause();
    playerInfo.current?.animation?.stop();
  };
  const handleMetadata = () => {
    if (onMetadata)
      onMetadata({ duration: player.current.duration });
    setDuration(player.current.duration);
  };
  const initProgress = () => {
    if (!isMotionValue2(progress)) {
      player.current.currentTime = progress * 0.01 * player.current.duration;
    }
  };
  const handleReady = () => {
    if (!playerInfo.current.ready) {
      if (shouldAutoPlay)
        playAudio();
      playerInfo.current.ready = true;
      initProgress();
    }
  };
  const handleSeek = (val) => {
    if (player.current.currentTime) {
      player.current.currentTime = val;
      handlePlayStateUpdate("handleSeek");
    }
  };
  const handleEnd = () => {
    if (onEnd)
      onEnd();
  };
  const handlePlayClick = () => {
    if (shouldPausePlayers)
      pauseAllAudioPlayers();
    playAudio();
  };
  useEffect7(() => {
    if (shouldPlay) {
      if (playing === true)
        playAudio();
      else
        pauseAudio();
    } else {
      if (playing === true)
        setIsPlaying(true);
      else
        setIsPlaying(false);
    }
  }, [playing]);
  useEffect7(() => {
    if (player.current?.duration)
      setDuration(player.current.duration);
  }, []);
  useEffect7(() => {
    if (playerInfo.current.ready && isPlaying && onPlay)
      onPlay();
    else if (playerInfo.current.ready && onPause)
      onPause();
  }, [isPlaying]);
  useEffect7(() => {
    player.current.volume = volume / 100;
  }, [volume]);
  useEffect7(() => {
    playerInfo.current.ready = false;
  }, [srcFile, srcType, srcUrl]);
  useOnEnter(() => {
    if (shouldAutoPlay)
      playAudio();
  });
  useOnExit(() => {
    if (pauseOnExit)
      player.current.pause();
  });
  useMotionValueEvent(trackProgress, "change", (val) => {
    const progressPercent = player.current?.duration ? val / player.current.duration * 100 : null;
    if (onTimeUpdate) {
      onTimeUpdate(val, progressPercent, secondsToMinutes(val));
    }
  });
  const iconStyles = { marginRight: showTime || showTrack ? gap : 0, flexShrink: 0, cursor: iconCursor };
  return /* @__PURE__ */ _jsxs2("div", { style: { ...containerStyles, position: "relative", overflow: "hidden", background, padding, borderRadius }, children: [/* @__PURE__ */ _jsx2("audio", {
    src: url,
    loop,
    className: "framer-audio",
    ref: player,
    // For why preload=none (and not metadata or auto or intersection observer),
    // see https://framer-team.slack.com/archives/C07D1C7KQQ3/p1761760078523569?thread_ts=1761728391.430019&cid=C07D1C7KQQ3
    preload: "none",
    autoPlay: shouldAutoPlay,
    onLoadedMetadata: handleMetadata,
    onCanPlayThrough: handleReady,
    // Listen to all events for status changes
    onPlaying: () => handlePlayStateUpdate("playingEvent"),
    onPlay: () => handlePlayStateUpdate("playEvent"),
    onSeeked: () => handlePlayStateUpdate("seekEvent"),
    onPause: () => handlePlayStateUpdate("pauseEvent"),
    onEnded: () => handleEnd()
  }), showPlayPause && /* @__PURE__ */ _jsx2(_Fragment, { children: isPlaying ? /* @__PURE__ */ _jsx2(PauseIcon, { width: 16, whileTap: { scale: 0.9 }, onClick: () => pauseAudio(), style: iconStyles, "aria-label": "pause audio" }) : /* @__PURE__ */ _jsx2(PlayIcon, { width: 16, whileTap: { scale: 0.9 }, onClick: handlePlayClick, style: iconStyles, "aria-label": "play audio" }) }), showTime && /* @__PURE__ */ _jsxs2("p", { style: { userSelect: "none", color: "#333", fontWeight: 500, letterSpacing: -0.25, margin: 0, flexShrink: 0, fontFamily: fontStack, fontVariantNumeric: "tabular-nums", marginRight: showTrack ? gap : 0, ...font }, children: [/* @__PURE__ */ _jsx2(PlayTime, { startTime: duration * (isMotionValue2(progress) ? progress.get() : progress * 0.01), currentTime: trackProgress }), /* @__PURE__ */ _jsx2("span", { style: { padding: "0 2px" }, children: "/" }), duration > 0 ? secondsToMinutes(duration) : "1:34"] }), showTrack && /* @__PURE__ */ _jsx2(Slider, { style: { width: "100%" }, value: trackProgress, fillColor: progressColor, knobSetting: "Hover", shadow: `rgba(0,0,0,0)`, knobSize: 10, knobColor: progressColor, onChange: handleSeek, shouldAnimateChange: false, min: 0, max: duration, trackColor })] });
}, [".framer-audio-icon { outline: none; }", ".framer-audio-icons:focus-visible { outline: auto; }"]);
Audio.defaultProps = { background: "#EBEBEB", trackColor: "#FFFFFF", font: { fontSize: 12 }, progressColor: "#333333", srcUrl: "https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3", srcType: "URL", pauseOnExit: true, borderRadius: 8, padding: 15, progress: 0, volume: 25, loop: false, playing: true, autoPlay: true, showTime: true, showTrack: true, showPlayPause: true, onPlayGlobalPauseOption: "continue", trackHeight: 4, gap: 15, height: 50, width: 240 };
addPropertyControls2(Audio, {
  srcType: { type: ControlType5.Enum, displaySegmentedControl: true, title: "Source", options: ["URL", "Upload"] },
  srcUrl: { type: ControlType5.String, title: " ", placeholder: ".../example.mp4", hidden(props) {
    return props.srcType === "Upload";
  } },
  srcFile: { type: ControlType5.File, title: " ", allowedFileTypes: ["mp4", "mp3", "wav", "m4a"], hidden(props) {
    return props.srcType === "URL";
  } },
  playing: { title: "Playing", type: ControlType5.Boolean, enabledTitle: "Yes", disabledTitle: "No" },
  loop: { title: "Loop", type: ControlType5.Boolean, enabledTitle: "Yes", disabledTitle: "No" },
  // autoPlay: {
  //     type: ControlType.Boolean,
  //     title: "Autoplay",
  //     enabledTitle: "Yes",
  //     disabledTitle: "No",
  // },
  progress: { title: "Progress", type: ControlType5.Number, max: 100, min: 0, unit: "%" },
  volume: { type: ControlType5.Number, max: 100, min: 0, unit: "%" },
  progressColor: { title: "Progress", type: ControlType5.Color, defaultValue: Audio.defaultProps.progressColor },
  trackColor: { title: "Track", type: ControlType5.Color, defaultValue: Audio.defaultProps.trackColor },
  background: { title: "Player", type: ControlType5.Color, defaultValue: Audio.defaultProps.background },
  font: {
    title: "Font",
    // @ts-ignore – Internal
    type: ControlType5.Font,
    displayFontSize: true
  },
  ...paddingControl,
  ...borderRadiusControl,
  gap: { type: ControlType5.Number, min: 0, max: 100, displayStepper: true },
  showPlayPause: { type: ControlType5.Boolean, title: "Play/Pause", enabledTitle: "Show", disabledTitle: "Hide" },
  showTrack: { type: ControlType5.Boolean, title: "Track", enabledTitle: "Show", disabledTitle: "Hide" },
  showTime: { type: ControlType5.Boolean, title: "Time", enabledTitle: "Show", disabledTitle: "Hide" },
  pauseOnExit: { type: ControlType5.Boolean, title: "On Leave", enabledTitle: "Pause", disabledTitle: "Continue" },
  onPlayGlobalPauseOption: { type: ControlType5.Enum, title: "On Play", options: ["continue", "pause"], optionTitles: ["Continue All", "Pause All"] },
  onPlay: { type: ControlType5.EventHandler },
  onPause: { type: ControlType5.EventHandler },
  onEnd: { type: ControlType5.EventHandler },
  onTimeUpdate: { type: ControlType5.EventHandler }
});
function PlayIcon(props) {
  return /* @__PURE__ */ _jsx2(motion2.svg, { ...props, className: "framer-audio-icon", xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 16 16", children: /* @__PURE__ */ _jsx2("path", { d: "M 5.379 1.292 C 4.968 1.033 4.449 1.017 4.023 1.251 C 3.598 1.486 3.334 1.933 3.333 2.419 L 3.333 13.581 C 3.334 14.067 3.598 14.514 4.023 14.749 C 4.449 14.983 4.968 14.967 5.379 14.708 L 14.215 9.127 C 14.602 8.883 14.836 8.457 14.836 8 C 14.836 7.543 14.602 7.117 14.215 6.873 Z", fill: "#333" }) });
}
function PauseIcon(props) {
  return /* @__PURE__ */ _jsxs2(motion2.svg, { ...props, className: "framer-audio-icon", xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 16 16", children: [/* @__PURE__ */ _jsx2("path", { d: "M 3 3 C 3 2.448 3.448 2 4 2 L 6 2 C 6.552 2 7 2.448 7 3 L 7 13 C 7 13.552 6.552 14 6 14 L 4 14 C 3.448 14 3 13.552 3 13 Z", fill: "#343434" }), /* @__PURE__ */ _jsx2("path", { d: "M 9 3 C 9 2.448 9.448 2 10 2 L 12 2 C 12.552 2 13 2.448 13 3 L 13 13 C 13 13.552 12.552 14 12 14 L 10 14 C 9.448 14 9 13.552 9 13 Z", fill: "#343434" })] });
}
var __FramerMetadata__ = { "exports": { "Props": { "type": "tsType", "annotations": { "framerContractVersion": "1" } }, "Audio": { "type": "reactComponent", "name": "Audio", "slots": [], "annotations": { "framerIntrinsicWidth": "240", "framerSupportedLayoutHeight": "fixed", "framerContractVersion": "1", "framerIntrinsicHeight": "50", "framerSupportedLayoutWidth": "fixed" } }, "__FramerMetadata__": { "type": "variable" } } };
export {
  Audio,
  __FramerMetadata__
};
