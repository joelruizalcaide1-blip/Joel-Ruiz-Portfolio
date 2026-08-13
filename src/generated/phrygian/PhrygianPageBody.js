var __dai_window=typeof window!=="undefined"?window:undefined;var __dai_navigator=typeof __dai_window!=="undefined"?navigator:undefined;

// http-url:https://framerusercontent.com/modules/ZFZ36zrJDQmzaFeK7jBf/jc6DkwhjhazsPicu1Mi0/KpxkTot0f.js
import { jsx as _jsx8, jsxs as _jsxs4 } from "react/jsx-runtime";
import { addFonts as addFonts2, addPropertyControls as addPropertyControls8, ComponentViewportProvider, ControlType as ControlType11, cx as cx4, forwardLoader, getFonts, getFontsFromSharedStyle as getFontsFromSharedStyle2, getLoadingLazyAtYPosition, Image as Image1, Link, RichText as RichText2, SmartComponentScopedContainer, useComponentViewport as useComponentViewport2, useLocaleInfo as useLocaleInfo2, useVariantState as useVariantState2, withCSS as withCSS7, withFX } from "./_framer-runtime.js";
import { LayoutGroup as LayoutGroup2, motion as motion6, MotionConfigContext as MotionConfigContext2 } from "framer-motion";
import * as React6 from "react";
import { useRef as useRef8 } from "react";

// http-url:https://framerusercontent.com/modules/2QGlX864pmL5cxqknTvK/sudwzLB4XBD5Atme8MXS/UvPxI2Cnv.js
import { jsx as _jsx } from "react/jsx-runtime";
import { addPropertyControls, ControlType, cx, motion, useSVGTemplate, withCSS } from "./_framer-runtime.js";
import * as React from "react";
import { forwardRef as forwardRef2 } from "react";
var mask = "var(--framer-icon-mask)";
var Base = /* @__PURE__ */ forwardRef2(function(props, ref) {
  return /* @__PURE__ */ _jsx("svg", { ...props, ref, children: props.children });
});
var MotionSVG = motion.create(Base);
var SVG = /* @__PURE__ */ forwardRef2((props, ref) => {
  const { animated, layoutId, children, ...rest } = props;
  return animated ? /* @__PURE__ */ _jsx(MotionSVG, { ...rest, layoutId, ref, children }) : /* @__PURE__ */ _jsx("svg", { ...rest, ref, children });
});
var svg = '<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 6 C 0 2.686 2.686 0 6 0 C 9.314 0 12 2.686 12 6 C 12 9.314 9.314 12 6 12 C 2.686 12 0 9.314 0 6 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="12px" id="cPTa10O2f" transform="translate(6 3)" width="12px"/><path d="M 0 6 C 0 2.686 2.686 0 6 0 C 9.314 0 12 2.686 12 6 C 12 9.314 9.314 12 6 12 C 2.686 12 0 9.314 0 6 Z" fill="transparent" height="12px" id="K1KJBDfjt" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(6 3)" width="12px"/><path d="M 0 5.25 C 1.816 2.112 5.114 0 9 0 C 12.886 0 16.184 2.112 18 5.25" fill="transparent" height="5.25px" id="nuzXpJw0A" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(3 15)" width="18px"/></svg>';
var getProps = ({ alpha, color, height, id, width, width1, ...props }) => {
  return { ...props, ezTt3ayMo: color ?? props.ezTt3ayMo ?? "rgb(0, 0, 0)", lschgej4H: width1 ?? props.lschgej4H ?? 1.5, qxTvv_EBh: alpha ?? props.qxTvv_EBh };
};
var Component = /* @__PURE__ */ React.forwardRef(function(props, ref) {
  const { style, className: className3, layoutId, variant, ezTt3ayMo, lschgej4H, qxTvv_EBh, ...restProps } = getProps(props);
  const href = useSVGTemplate("1327812126", svg);
  return /* @__PURE__ */ _jsx(SVG, { ...restProps, className: cx("framer-vWtJe", className3), layoutId, ref, role: "presentation", style: { "--1m6trwb": qxTvv_EBh, "--21h8s6": ezTt3ayMo, "--pgex8v": lschgej4H, ...style }, viewBox: "0 0 24 24", children: /* @__PURE__ */ _jsx("use", { href }) });
});
var css = [`.framer-vWtJe { -webkit-mask: ${mask}; aspect-ratio: 1; display: block; mask: ${mask}; width: 24px; }`];
var Icon = withCSS(Component, css, "framer-vWtJe");
Icon.displayName = "User";
var UvPxI2Cnv_default = Icon;
addPropertyControls(Icon, { ezTt3ayMo: { defaultValue: "rgb(0, 0, 0)", hidden: false, title: "Color", type: ControlType.Color }, lschgej4H: { defaultValue: 1.5, displayStepper: true, hidden: false, max: 6, min: 0, step: 0.5, title: "Width", type: ControlType.Number }, qxTvv_EBh: { defaultValue: 0, displayStepper: true, hidden: false, max: 1, min: 0, step: 0.1, title: "Alpha", type: ControlType.Number } });

// http-url:https://framerusercontent.com/modules/NRKVbMFYrBaqL0rx532t/2NLwQRLJdaV5jyzPAzvG/Audio.js
import { jsx as _jsx3, jsxs as _jsxs2, Fragment as _Fragment } from "react/jsx-runtime";
import { useRef as useRef4, useState as useState4, useEffect as useEffect7, useCallback as useCallback3 } from "react";
import { addPropertyControls as addPropertyControls3, ControlType as ControlType6, RenderTarget as RenderTarget4, withCSS as withCSS3 } from "./_framer-runtime.js";
import { MotionValue as MotionValue2, motion as motion3, animate as animate3, useMotionValueEvent } from "framer-motion";

// http-url:https://framerusercontent.com/modules/VTUDdizacRHpwbkOamr7/AykinQJbgwl92LvMGZwu/constants.js
import { ControlType as ControlType2 } from "./_framer-runtime.js";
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
    type: ControlType2.EventHandler
  },
  onMouseEnter: {
    type: ControlType2.EventHandler
  },
  onMouseLeave: {
    type: ControlType2.EventHandler
  }
};
var fontSizeOptions = {
  type: ControlType2.Number,
  title: "Font Size",
  min: 2,
  max: 200,
  step: 1,
  displayStepper: true
};
var fontControls = {
  font: {
    type: ControlType2.Boolean,
    title: "Font",
    defaultValue: false,
    disabledTitle: "Default",
    enabledTitle: "Custom"
  },
  fontFamily: {
    type: ControlType2.String,
    title: "Family",
    placeholder: "Inter",
    hidden: ({ font }) => !font
  },
  fontWeight: {
    type: ControlType2.Enum,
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
import * as React2 from "react";

// http-url:https://framerusercontent.com/modules/ETACN5BJyFTSo0VVDJfu/NHRqowOiXkF9UwOzczF7/variantUtils.js
import { ControlType as ControlType3 } from "./_framer-runtime.js";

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
  const animation2 = useRef2();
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
      (ref1 = animation2.current) === null || ref1 === void 0 ? void 0 : ref1.stop();
      if (onChange)
        onChange(newValue, value);
      if (((ref2 = optionsRef.current) === null || ref2 === void 0 ? void 0 : ref2.animate) && !isOnCanvas) {
        var ref3;
        animation2.current = animate(value, newValue, (ref3 = optionsRef.current) === null || ref3 === void 0 ? void 0 : ref3.transition);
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
import * as React3 from "react";

// http-url:https://framerusercontent.com/modules/5SM58HxZHxjjv7aLMOgQ/WXz9i6mVki0bBCrKdqB3/propUtils.js
import { useMemo as useMemo3 } from "react";
import { ControlType as ControlType4 } from "./_framer-runtime.js";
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
    type: ControlType4.FusedNumber,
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
    type: ControlType4.FusedNumber,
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
import { jsx as _jsx2, jsxs as _jsxs } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls2, ControlType as ControlType5, RenderTarget as RenderTarget3, withCSS as withCSS2 } from "./_framer-runtime.js";
import { animate as animate2, transform, motion as motion2, useTransform } from "framer-motion";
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
var Slider = withCSS2(function Slider2(props) {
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
  return /* @__PURE__ */ _jsxs("div", { className: "framer-default-slider", onMouseEnter: () => setHovered(true), onMouseLeave: () => setHovered(false), style: { position: "relative", ...style, alignItems: "center", justifyContent: "flex-start", border: `0px solid ${focusColor}`, "--framer-default-slider-height": totalHeight, "--framer-default-slider-width": totalKnobWidth }, children: [/* @__PURE__ */ _jsx2("input", { ref: input, style: { flexShrink: 0, minHeight: totalHeight, opacity: 0, margin: 0, display: "flex", ...style, WebkitTapHighlightColor: "rgba(0, 0, 0, 0)", ...!isConstrained && { width: `calc(100% + ${totalKnobWidth}px)`, marginLeft: -totalKnobWidth / 2 } }, onFocus: () => setFocused(true), onBlur: () => setFocused(false), type: "range", min, max, defaultValue: -1, step: "any", onChange: handleInputChange, onMouseDown: handleMouseDown, onMouseUp: handleMouseUp }), /* @__PURE__ */ _jsx2("div", { style: { background: trackColor, position: "absolute", top: `calc(50% - ${Math.ceil(trackHeight / 2)}px)`, borderRadius: trackRadius, display: "flex", height: trackHeight, width: "100%", transformOrigin: "left", pointerEvents: "none", overflow: "hidden" }, children: /* @__PURE__ */ _jsx2(motion2.div, { style: { height: trackHeight, width: "100%", background: fillColor, scaleX: normalizedValue, position: "absolute", top: `calc(50% - ${Math.ceil(trackHeight / 2)}px)`, transformOrigin: "left", pointerEvents: "none" } }) }), /* @__PURE__ */ _jsx2(motion2.div, { style: { x: knobX, position: "absolute", display: "flex", top: `calc(50% - ${Math.floor(knobSize / 2)}px)`, pointerEvents: "none", ...isConstrained ? { width: `calc(100% - ${knobSize}px`, left: 0 } : { width: `100%`, left: -knobSize / 2 } }, children: /* @__PURE__ */ _jsx2(motion2.div, { initial: false, animate: { scale: hovered && knobSetting === KnobOptions.Hover || knobSetting === KnobOptions.Show ? 1 : 0 }, transition: { type: "spring", stiffness: 900, damping: 40 }, style: { transformOrigin: "50% 50%", width: knobSize, height: knobSize, borderRadius: "50%", background: knobColor, pointerEvents: "none", boxShadow: `0px 1px 2px 0px ${shadow}, 
                                0px 2px 4px 0px ${shadow}, 
                                0px 4px 8px 0px ${shadow}` } }) })] });
}, [".framer-default-slider input[type=range] {  width: 100%; height: 100% background:transparent margin: 0;}", ".framer-default-slider input[type=range]:focus { outline: none; }", ".framer-default-slider input[type=range]::-ms-track { width: 100%; cursor: pointer; background: transparent; border-color: transparent; color: transparent; }", ".framer-default-slider input[type=range]::-webkit-slider-thumb { height: var(--framer-default-slider-height, 0px); width: var(--framer-default-slider-width, 0px); border-radius: 0;  background: none; }", ".framer-default-slider input[type=range]::-moz-range-thumb { height: var(--framer-default-slider-height, 0px); width: var(--framer-default-slider-width, 0px); border-radius: 0;  background: none; }", ".framer-default-slider input[type=range]::-ms-thumb  { height: var(--framer-default-slider-height, 0px); width: var(--framer-default-slider-width, 0px); border-radius: 0;  background: none; }"]);
Slider.displayName = "Slider";
Slider.defaultProps = { height: 20, width: 200, trackHeight: 4, fillColor: "#09F", trackColor: "#DDD", knobColor: "#FFF", focusColor: "rgba(0, 153, 255,0)", shadow: "rgba(0,0,0,0.1)", knobSize: 20, overdrag: true, min: 0, max: 100, value: 50, trackRadius: 5, knobSetting: KnobOptions.Show, constrainKnob: false, transition: { type: "spring", delay: 0, stiffness: 750, damping: 50 }, shouldAnimateChange: true };
addPropertyControls2(Slider, {
  fillColor: { title: "Tint", type: ControlType5.Color },
  trackColor: { title: "Track", type: ControlType5.Color },
  knobColor: { title: "Knob", type: ControlType5.Color },
  shadow: { type: ControlType5.Color, title: "Shadow" },
  // focusColor: {
  //     title: "Focus",
  //     type: ControlType.Color,
  // },
  shouldAnimateChange: { type: ControlType5.Boolean, title: "Changes", enabledTitle: "Animate", disabledTitle: "Instant" },
  transition: { type: ControlType5.Transition, defaultValue: Slider.defaultProps.transition },
  knobSetting: { type: ControlType5.Enum, displaySegmentedControl: true, title: "Knob", options: ["Hide", "Hover", "Show"] },
  constrainKnob: { type: ControlType5.Boolean, title: "Constrain", enabledTitle: "Yes", disabledTitle: "No", hidden: ({ knobSetting }) => knobSetting !== KnobOptions.Show },
  knobSize: { type: ControlType5.Number, title: "Knob", min: 10, max: 100, hidden: ({ knobSetting }) => knobSetting === KnobOptions.Hide },
  value: { type: ControlType5.Number, title: "Value", min: 0, max: 100, unit: "%" },
  trackHeight: { title: "Height", type: ControlType5.Number, min: 0 },
  min: { title: "Min", type: ControlType5.Number, displayStepper: true },
  trackRadius: { type: ControlType5.Number, displayStepper: true, min: 0, max: 200, title: "Radius" },
  max: { title: "Max", type: ControlType5.Number, displayStepper: true },
  onChange: { type: ControlType5.EventHandler },
  onMax: { type: ControlType5.EventHandler },
  onMin: { type: ControlType5.EventHandler }
});

// http-url:https://framerusercontent.com/modules/NRKVbMFYrBaqL0rx532t/2NLwQRLJdaV5jyzPAzvG/Audio.js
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
  return /* @__PURE__ */ _jsx3(_Fragment, { children: playTime });
}
var checkIfPlaying = (player) => player.current && !player.current.paused && !player.current.ended && player.current.readyState > 2;
var Audio = withCSS3(function Audio2(props) {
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
  return /* @__PURE__ */ _jsxs2("div", { style: { ...containerStyles, position: "relative", overflow: "hidden", background, padding, borderRadius }, children: [/* @__PURE__ */ _jsx3("audio", {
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
  }), showPlayPause && /* @__PURE__ */ _jsx3(_Fragment, { children: isPlaying ? /* @__PURE__ */ _jsx3(PauseIcon, { width: 16, whileTap: { scale: 0.9 }, onClick: () => pauseAudio(), style: iconStyles, "aria-label": "pause audio" }) : /* @__PURE__ */ _jsx3(PlayIcon, { width: 16, whileTap: { scale: 0.9 }, onClick: handlePlayClick, style: iconStyles, "aria-label": "play audio" }) }), showTime && /* @__PURE__ */ _jsxs2("p", { style: { userSelect: "none", color: "#333", fontWeight: 500, letterSpacing: -0.25, margin: 0, flexShrink: 0, fontFamily: fontStack, fontVariantNumeric: "tabular-nums", marginRight: showTrack ? gap : 0, ...font }, children: [/* @__PURE__ */ _jsx3(PlayTime, { startTime: duration * (isMotionValue2(progress) ? progress.get() : progress * 0.01), currentTime: trackProgress }), /* @__PURE__ */ _jsx3("span", { style: { padding: "0 2px" }, children: "/" }), duration > 0 ? secondsToMinutes(duration) : "1:34"] }), showTrack && /* @__PURE__ */ _jsx3(Slider, { style: { width: "100%" }, value: trackProgress, fillColor: progressColor, knobSetting: "Hover", shadow: `rgba(0,0,0,0)`, knobSize: 10, knobColor: progressColor, onChange: handleSeek, shouldAnimateChange: false, min: 0, max: duration, trackColor })] });
}, [".framer-audio-icon { outline: none; }", ".framer-audio-icons:focus-visible { outline: auto; }"]);
Audio.defaultProps = { background: "#EBEBEB", trackColor: "#FFFFFF", font: { fontSize: 12 }, progressColor: "#333333", srcUrl: "https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3", srcType: "URL", pauseOnExit: true, borderRadius: 8, padding: 15, progress: 0, volume: 25, loop: false, playing: true, autoPlay: true, showTime: true, showTrack: true, showPlayPause: true, onPlayGlobalPauseOption: "continue", trackHeight: 4, gap: 15, height: 50, width: 240 };
addPropertyControls3(Audio, {
  srcType: { type: ControlType6.Enum, displaySegmentedControl: true, title: "Source", options: ["URL", "Upload"] },
  srcUrl: { type: ControlType6.String, title: " ", placeholder: ".../example.mp4", hidden(props) {
    return props.srcType === "Upload";
  } },
  srcFile: { type: ControlType6.File, title: " ", allowedFileTypes: ["mp4", "mp3", "wav", "m4a"], hidden(props) {
    return props.srcType === "URL";
  } },
  playing: { title: "Playing", type: ControlType6.Boolean, enabledTitle: "Yes", disabledTitle: "No" },
  loop: { title: "Loop", type: ControlType6.Boolean, enabledTitle: "Yes", disabledTitle: "No" },
  // autoPlay: {
  //     type: ControlType.Boolean,
  //     title: "Autoplay",
  //     enabledTitle: "Yes",
  //     disabledTitle: "No",
  // },
  progress: { title: "Progress", type: ControlType6.Number, max: 100, min: 0, unit: "%" },
  volume: { type: ControlType6.Number, max: 100, min: 0, unit: "%" },
  progressColor: { title: "Progress", type: ControlType6.Color, defaultValue: Audio.defaultProps.progressColor },
  trackColor: { title: "Track", type: ControlType6.Color, defaultValue: Audio.defaultProps.trackColor },
  background: { title: "Player", type: ControlType6.Color, defaultValue: Audio.defaultProps.background },
  font: {
    title: "Font",
    // @ts-ignore – Internal
    type: ControlType6.Font,
    displayFontSize: true
  },
  ...paddingControl,
  ...borderRadiusControl,
  gap: { type: ControlType6.Number, min: 0, max: 100, displayStepper: true },
  showPlayPause: { type: ControlType6.Boolean, title: "Play/Pause", enabledTitle: "Show", disabledTitle: "Hide" },
  showTrack: { type: ControlType6.Boolean, title: "Track", enabledTitle: "Show", disabledTitle: "Hide" },
  showTime: { type: ControlType6.Boolean, title: "Time", enabledTitle: "Show", disabledTitle: "Hide" },
  pauseOnExit: { type: ControlType6.Boolean, title: "On Leave", enabledTitle: "Pause", disabledTitle: "Continue" },
  onPlayGlobalPauseOption: { type: ControlType6.Enum, title: "On Play", options: ["continue", "pause"], optionTitles: ["Continue All", "Pause All"] },
  onPlay: { type: ControlType6.EventHandler },
  onPause: { type: ControlType6.EventHandler },
  onEnd: { type: ControlType6.EventHandler },
  onTimeUpdate: { type: ControlType6.EventHandler }
});
function PlayIcon(props) {
  return /* @__PURE__ */ _jsx3(motion3.svg, { ...props, className: "framer-audio-icon", xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 16 16", children: /* @__PURE__ */ _jsx3("path", { d: "M 5.379 1.292 C 4.968 1.033 4.449 1.017 4.023 1.251 C 3.598 1.486 3.334 1.933 3.333 2.419 L 3.333 13.581 C 3.334 14.067 3.598 14.514 4.023 14.749 C 4.449 14.983 4.968 14.967 5.379 14.708 L 14.215 9.127 C 14.602 8.883 14.836 8.457 14.836 8 C 14.836 7.543 14.602 7.117 14.215 6.873 Z", fill: "#333" }) });
}
function PauseIcon(props) {
  return /* @__PURE__ */ _jsxs2(motion3.svg, { ...props, className: "framer-audio-icon", xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 16 16", children: [/* @__PURE__ */ _jsx3("path", { d: "M 3 3 C 3 2.448 3.448 2 4 2 L 6 2 C 6.552 2 7 2.448 7 3 L 7 13 C 7 13.552 6.552 14 6 14 L 4 14 C 3.448 14 3 13.552 3 13 Z", fill: "#343434" }), /* @__PURE__ */ _jsx3("path", { d: "M 9 3 C 9 2.448 9.448 2 10 2 L 12 2 C 12.552 2 13 2.448 13 3 L 13 13 C 13 13.552 12.552 14 12 14 L 10 14 C 9.448 14 9 13.552 9 13 Z", fill: "#343434" })] });
}

// http-url:https://framerusercontent.com/modules/Yppqt3Cs3Y8TZqvASnXl/PGrowqBrgWCViHduGfsA/SmoothScroll_Prod.js
import { jsx as _jsx4 } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls4, ControlType as ControlType7, withCSS as withCSS4 } from "./_framer-runtime.js";
import Lenis from "lenis";
import { useEffect as useEffect8, useRef as useRef5 } from "react";
function SmoothScrollComponent(props) {
  const { intensity } = props;
  const lenis = useRef5(null);
  useEffect8(() => {
    if (lenis.current) {
      try {
        lenis.current.scrollTo(0, { immediate: true });
      } catch (error) {
        console.error("Error scrolling to top:", error);
      }
    }
  }, [lenis]);
  useEffect8(() => {
    const checkForStopScroll = () => {
      try {
        const stopScrollElement = document.querySelector("[data-frameruni-stop-scroll]");
        const htmlElement = document.documentElement;
        const hasHiddenOverflow = htmlElement && htmlElement.style && htmlElement.style.overflow === "hidden";
        if (lenis.current) {
          if (stopScrollElement || hasHiddenOverflow) {
            lenis.current.stop();
          } else {
            lenis.current.start();
          }
        }
      } catch (error) {
        console.error("Error in checkForStopScroll:", error);
      }
    };
    checkForStopScroll();
    let stopScrollObserver;
    let htmlStyleObserver;
    try {
      stopScrollObserver = new MutationObserver(checkForStopScroll);
      htmlStyleObserver = new MutationObserver(checkForStopScroll);
      if (document && document.documentElement) {
        stopScrollObserver.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-frameruni-stop-scroll"] });
        htmlStyleObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["style"] });
      }
    } catch (error) {
      console.error("Error setting up observers:", error);
    }
    return () => {
      try {
        if (stopScrollObserver)
          stopScrollObserver.disconnect();
        if (htmlStyleObserver)
          htmlStyleObserver.disconnect();
      } catch (error) {
        console.error("Error disconnecting observers:", error);
      }
    };
  }, []);
  useEffect8(() => {
    try {
      if (!document)
        return;
      const allElements = document.getElementsByTagName("*");
      for (let i = 0; i < allElements.length; i++) {
        const element = allElements[i];
        if (!element)
          continue;
        try {
          const computedStyle = __dai_window.getComputedStyle(element);
          if (computedStyle && computedStyle.getPropertyValue("overflow") === "auto") {
            element.setAttribute("data-lenis-prevent", "true");
          }
        } catch (styleError) {
          console.error("Error getting computed style:", styleError);
        }
      }
    } catch (error) {
      console.error("Error in overflow detection:", error);
    }
  }, []);
  useEffect8(() => {
    try {
      if (typeof Lenis !== "function") {
        console.error("Lenis is not available");
        return;
      }
      lenis.current = new Lenis({ duration: (intensity || 10) / 10 });
      const raf = (time) => {
        if (lenis.current) {
          try {
            lenis.current.raf(time);
            requestAnimationFrame(raf);
          } catch (error) {
            console.error("Error in animation frame:", error);
          }
        }
      };
      const animationId = requestAnimationFrame(raf);
      return () => {
        cancelAnimationFrame(animationId);
        if (lenis.current) {
          try {
            lenis.current.destroy();
            lenis.current = null;
          } catch (error) {
            console.error("Error destroying Lenis:", error);
          }
        }
      };
    } catch (error) {
      console.error("Error initializing Lenis:", error);
      return () => {
      };
    }
  }, [intensity]);
  useEffect8(() => {
    try {
      if (!document || !lenis.current)
        return;
      const anchorLinksData = Array.from(document.querySelectorAll("a[href]") || []).filter((element) => {
        if (!element)
          return false;
        const anchor = element;
        if (!anchor.href)
          return false;
        const isInternalLink = anchor.href.startsWith(__dai_window.location.origin) || anchor.href.startsWith("./") || anchor.href.startsWith("/");
        const hasHash = anchor.href.includes("#");
        return isInternalLink && hasHash;
      }).map((anchor) => {
        try {
          const anchorElement = anchor;
          const href = anchorElement.href.includes("#") ? `#${anchorElement.href.split("#").pop()}` : "";
          const decodedHref = href ? decodeURIComponent(href) : "";
          let scrollMargin = 0;
          try {
            if (decodedHref) {
              const targetElement = document.querySelector(decodedHref);
              if (targetElement) {
                const marginStyle = __dai_window.getComputedStyle(targetElement).scrollMarginTop;
                scrollMargin = marginStyle ? parseInt(marginStyle) || 0 : 0;
              }
            }
          } catch (targetError) {
            console.error("Error finding target element:", targetError);
          }
          return { href, scrollMargin, anchorElement };
        } catch (anchorError) {
          console.error("Error processing anchor:", anchorError);
          return null;
        }
      }).filter(Boolean);
      const handleClick = (e, href, scrollMargin) => {
        try {
          if (e && e.preventDefault)
            e.preventDefault();
          if (lenis.current && href) {
            lenis.current.scrollTo(href, { offset: -(scrollMargin || 0) });
          }
        } catch (error) {
          console.error("Error in anchor click handler:", error);
        }
      };
      const handlers = anchorLinksData.map(({ href, scrollMargin }) => (e) => handleClick(e, href, scrollMargin));
      anchorLinksData.forEach(({ anchorElement }, index) => {
        if (anchorElement && handlers[index]) {
          anchorElement.addEventListener("click", handlers[index]);
        }
      });
      return () => {
        anchorLinksData.forEach(({ anchorElement }, index) => {
          if (anchorElement && handlers[index]) {
            anchorElement.removeEventListener("click", handlers[index]);
          }
        });
      };
    } catch (error) {
      console.error("Error setting up anchor links:", error);
      return () => {
      };
    }
  }, [lenis]);
  return /* @__PURE__ */ _jsx4("div", { style: props.style });
}
var SmoothScroll = withCSS4(SmoothScrollComponent, ["html.lenis { height: auto; }", ".lenis.lenis-smooth { scroll-behavior: auto !important; }", ".lenis.lenis-smooth [data-lenis-prevent] { overscroll-behavior: contain; }", ".lenis.lenis-stopped { overflow: hidden; }", ".lenis.lenis-scrolling iframe { pointer-events: none; }"], "");
var SmoothScroll_Prod_default = SmoothScroll;
SmoothScroll.displayName = "Smooth Scroll";
addPropertyControls4(SmoothScroll, { intensity: { title: "Intensity", type: ControlType7.Number, defaultValue: 10, min: 0, description: "More components at [Framer University](https://frameruni.link/cc)." } });

// http-url:https://framerusercontent.com/modules/mjNwB6oTtfBVhGioIiLK/bDmrINY0xyMZwhBLuauW/TextReveal_1.js
import { jsx as _jsx5 } from "react/jsx-runtime";
import { useRef as useRef6, useEffect as useEffect9, useState as useState5 } from "react";
import { addPropertyControls as addPropertyControls5, ControlType as ControlType8, RenderTarget as RenderTarget5 } from "./_framer-runtime.js";
function TextReveal(props) {
  const { text = "This text unblurs and fades in word by word as you scroll", baseColor = "#888888", revealColor = "#000000", font = { fontSize: 24, lineHeight: 1.5, letterSpacing: "0em", variant: "Regular", textAlign: "left" }, fullRevealDistance = 1e3, initialBlur = 3, tag = "p", fitText = false, minFontSize = 16, maxFontSize = 72, style = {} } = props;
  const outerRef = useRef6(null);
  const containerRef = useRef6(null);
  const animationFrameRef = useRef6(null);
  const words = (text || "").split(" ");
  const [scrollProgress, setScrollProgress] = useState5(0);
  const [fontSize, setFontSize] = useState5(font?.fontSize || 24);
  const isCanvas = RenderTarget5.current() === RenderTarget5.canvas;
  useEffect9(() => {
    if (!fitText)
      return;
    const handleResize = () => {
      if (!containerRef.current || typeof __dai_window === "undefined")
        return;
      const containerWidth = containerRef.current.offsetWidth || __dai_window.innerWidth;
      const baseFontSize = parseInt(font?.fontSize) || 24;
      const baseWidth = 1e3;
      const scaledFontSize = baseFontSize * (containerWidth / baseWidth);
      const clampedSize = Math.max(minFontSize, Math.min(maxFontSize, scaledFontSize));
      setFontSize(clampedSize);
    };
    handleResize();
    __dai_window.addEventListener("resize", handleResize);
    return () => {
      __dai_window.removeEventListener("resize", handleResize);
    };
  }, [fitText, font?.fontSize, minFontSize, maxFontSize]);
  useEffect9(() => {
    if (isCanvas)
      return;
    let startPosition = 0;
    let containerHeight = 0;
    let endPosition = 0;
    const updateScrollPositions = () => {
      if (outerRef.current) {
        const rect = outerRef.current.getBoundingClientRect();
        startPosition = __dai_window.scrollY + rect.top;
        containerHeight = rect.height;
        endPosition = startPosition + fullRevealDistance;
      }
    };
    const handleScroll = () => {
      if (!outerRef.current)
        return;
      const currentScroll = __dai_window.scrollY;
      const elementTop = startPosition - currentScroll;
      const visibleHeight = __dai_window.innerHeight - elementTop;
      const progress = (visibleHeight - containerHeight) / (fullRevealDistance - containerHeight);
      setScrollProgress(Math.max(0, Math.min(1, progress)));
    };
    const trackScroll = () => {
      handleScroll();
      animationFrameRef.current = requestAnimationFrame(trackScroll);
    };
    const initializeScrollTracking = () => {
      updateScrollPositions();
      handleScroll();
      animationFrameRef.current = requestAnimationFrame(trackScroll);
    };
    __dai_window.addEventListener("resize", updateScrollPositions);
    initializeScrollTracking();
    return () => {
      cancelAnimationFrame(animationFrameRef.current);
      __dai_window.removeEventListener("resize", updateScrollPositions);
    };
  }, [fullRevealDistance, isCanvas]);
  useEffect9(() => {
    if (!fitText || isCanvas)
      return;
    const handleResize = () => {
      if (!containerRef.current || typeof __dai_window === "undefined")
        return;
      const containerWidth = containerRef.current.offsetWidth || __dai_window.innerWidth;
      const baseFontSize = parseInt(font?.fontSize) || 24;
      const baseWidth = 1e3;
      const scaledFontSize = baseFontSize * (containerWidth / baseWidth);
      const clampedSize = Math.max(minFontSize, Math.min(maxFontSize, scaledFontSize));
      setFontSize(clampedSize);
    };
    handleResize();
    __dai_window.addEventListener("resize", handleResize);
    return () => {
      __dai_window.removeEventListener("resize", handleResize);
    };
  }, [fitText, font?.fontSize, minFontSize, maxFontSize, isCanvas]);
  const Tag = tag;
  return /* @__PURE__ */ _jsx5("div", { ref: outerRef, style: {
    minWidth: 5,
    minHeight: 5,
    width: style.width || 100,
    // Remove fixed height, let height fit content
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "flex-start",
    ...style
  }, children: /* @__PURE__ */ _jsx5(Tag, { ref: containerRef, style: { position: "sticky", top: 0, fontFamily: font?.fontFamily, fontWeight: font?.fontWeight, fontSize: fitText ? `${fontSize}px` : font?.fontSize, lineHeight: font?.lineHeight, letterSpacing: font?.letterSpacing, textAlign: font?.textAlign, margin: 0, padding: 0, width: "100%", minWidth: 5, minHeight: 5 }, children: words.map((word, index) => {
    const wordProgress = isCanvas ? 1 : scrollProgress * words.length - index;
    const progress = Math.max(0, Math.min(1, wordProgress));
    const blurAmount = initialBlur * (1 - progress);
    const color = progress === 1 ? revealColor : baseColor;
    return /* @__PURE__ */ _jsx5("span", { style: { display: "inline-block", marginRight: "0.25em", filter: `blur(${blurAmount}px)`, color, transition: "filter 0.2s ease-out, color 0.2s ease-out" }, children: word }, index);
  }) }) });
}
addPropertyControls5(TextReveal, { text: { type: ControlType8.String, title: "Text", displayTextArea: true }, baseColor: { type: ControlType8.Color, title: "Base Color", defaultValue: "#888888" }, revealColor: { type: ControlType8.Color, title: "Reveal Color", defaultValue: "#000000" }, font: { type: ControlType8.Font, title: "Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 24, lineHeight: 1.5, letterSpacing: "0em", variant: "Regular", textAlign: "left" } }, fullRevealDistance: { type: ControlType8.Number, title: "Full Reveal Distance", min: 100, max: 5e3, step: 10, defaultValue: 1e3 }, initialBlur: { type: ControlType8.Number, title: "Initial Blur", min: 0, max: 10, step: 0.5, defaultValue: 3 }, tag: { type: ControlType8.Enum, title: "Tag", options: ["p", "h1", "h2", "h3"], optionTitles: ["P", "H1", "H2", "H3"], defaultValue: "p", displaySegmentedControl: true }, fitText: { type: ControlType8.Boolean, title: "Responsive Text", defaultValue: false, enabledTitle: "On", disabledTitle: "Off", description: "Scale font size based on screen width" }, minFontSize: { type: ControlType8.Number, title: "Min Font Size", defaultValue: 16, min: 8, max: 48, step: 1, unit: "px", hidden: ({ fitText }) => !fitText }, maxFontSize: { type: ControlType8.Number, title: "Max Font Size", defaultValue: 72, min: 24, max: 200, step: 1, unit: "px", hidden: ({ fitText }) => !fitText } });

// http-url:https://framerusercontent.com/modules/9oUaetAEY4OVXwHagdoq/VVdu5refwyqnqx864zLZ/ABIDG920S.js
import { fontStore as fontStore2 } from "./_framer-runtime.js";
fontStore2.loadFonts(["Inter-Medium", "Inter-Bold", "Inter-BoldItalic", "Inter-MediumItalic"]);
var fonts = [{ explicitInter: true, fonts: [{ family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5A3Ce6C9YYmCjpQx9M4inSaKU.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/Qx95Xyt0Ka3SGhinnbXIGpEIyP4.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/6mJuEAguuIuMog10gGvH5d3cl8.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/xYYWaj7wCU5zSQH0eXvSaS19wo.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/otTaNuNpVK4RbdlT7zDDdKvQBA.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/UjlFhCnUjxhNfep4oYBPqnEssyo.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/DolVirEGb34pEXEp8t8FQBSK4.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/1K3W8DizY3v4emK8Mb08YHxTbs.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/GIryZETIX4IFypco5pYZONKhJIo.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/H89BbHkbHDzlxZzxi8uPzTsp90.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/ia3uin3hQWqDrVloC1zEtYHWw.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/2A4Xx7CngadFGlVV4xrO06OBHY.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/khkJkwSL66WFg8SX6Wa726c.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/0E7IMbDzcGABpBwwqNEt60wU0w.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/NTJ0nQgIF0gcDelS14zQ9NR9Q.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/QrcNhgEPfRl0LS8qz5Ln8olanl8.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JEXmejW8mXOYMtt0hyRg811kHac.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/Bo5CNzBv77CafbxOtKIkpw9egw.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/uy9s0iWuxiNnVt8EpTI3gzohpwo.woff2", weight: "500" }] }];
var css2 = [`.framer-wPoRI .framer-styles-preset-m1ph1t:not(.rich-text-wrapper), .framer-wPoRI .framer-styles-preset-m1ph1t.rich-text-wrapper p { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 20px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.04em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 20px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: balance; }`, `@media (max-width: 1439px) and (min-width: 1200px) { .framer-wPoRI .framer-styles-preset-m1ph1t:not(.rich-text-wrapper), .framer-wPoRI .framer-styles-preset-m1ph1t.rich-text-wrapper p { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 18px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.04em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 20px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: balance; } }`, `@media (max-width: 1199px) and (min-width: 810px) { .framer-wPoRI .framer-styles-preset-m1ph1t:not(.rich-text-wrapper), .framer-wPoRI .framer-styles-preset-m1ph1t.rich-text-wrapper p { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 18px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.04em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 20px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: balance; } }`, `@media (max-width: 809px) and (min-width: 0px) { .framer-wPoRI .framer-styles-preset-m1ph1t:not(.rich-text-wrapper), .framer-wPoRI .framer-styles-preset-m1ph1t.rich-text-wrapper p { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.03em; --framer-line-height: 1.4em; --framer-paragraph-spacing: 20px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: balance; } }`];
var className = "framer-wPoRI";

// http-url:https://framerusercontent.com/modules/khRCPAPL0LzP8oLtIiV6/MsCpDIc6RXJtpIW0cVkk/g7J7gu__d.js
import { jsx as _jsx7, jsxs as _jsxs3 } from "react/jsx-runtime";
import { addFonts, addPropertyControls as addPropertyControls7, ControlType as ControlType10, cx as cx3, getFontsFromSharedStyle, Instance, RichText, useComponentViewport, useLocaleInfo, useVariantState, withCSS as withCSS6 } from "./_framer-runtime.js";
import { LayoutGroup, motion as motion5, MotionConfigContext } from "framer-motion";
import * as React5 from "react";
import { useRef as useRef7 } from "react";

// http-url:https://framerusercontent.com/modules/EubP0m9UZxWvAnUpaqn7/sIKO1w9cqIu9F9VHZAnx/c9gjQcKTN.js
import { jsx as _jsx6 } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls6, ControlType as ControlType9, cx as cx2, motion as motion4, useSVGTemplate as useSVGTemplate2, withCSS as withCSS5 } from "./_framer-runtime.js";
import * as React4 from "react";
import { forwardRef as forwardRef4 } from "react";
var mask2 = "var(--framer-icon-mask)";
var Base2 = /* @__PURE__ */ forwardRef4(function(props, ref) {
  return /* @__PURE__ */ _jsx6("svg", { ...props, ref, children: props.children });
});
var MotionSVG2 = motion4.create(Base2);
var SVG2 = /* @__PURE__ */ forwardRef4((props, ref) => {
  const { animated, layoutId, children, ...rest } = props;
  return animated ? /* @__PURE__ */ _jsx6(MotionSVG2, { ...rest, layoutId, ref, children }) : /* @__PURE__ */ _jsx6("svg", { ...rest, ref, children });
});
var svg2 = '<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 9.001 0 C 5.274 0 1.932 2.297 0.597 5.777 C -0.737 9.257 0.211 13.2 2.982 15.692 L 2.982 15.692 C 4.134 13.426 6.46 12 9.001 12 C 6.93 12 5.251 10.321 5.251 8.25 C 5.251 6.179 6.93 4.5 9.001 4.5 C 11.072 4.5 12.751 6.179 12.751 8.25 C 12.751 10.321 11.072 12 9.001 12 C 11.542 11.999 13.868 13.426 15.02 15.691 C 17.79 13.198 18.738 9.256 17.403 5.777 C 16.069 2.297 12.728 0 9.001 0 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="15.69187501654227px" id="ZqEqlBeTd" transform="translate(2.999 3)" width="18.00079583996478px"/><path d="M 0 3.694 C 1.151 1.428 3.477 0 6.019 0 C 8.561 0 10.887 1.428 12.037 3.694" fill="transparent" height="3.6943252075032547px" id="gGSVCm5lV" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(5.981 14.997)" width="12.037499999999994px"/><path d="M 0 9 C 0 4.029 4.029 0 9 0 C 13.971 0 18 4.029 18 9 C 18 13.971 13.971 18 9 18 C 4.029 18 0 13.971 0 9 Z" fill="transparent" height="18px" id="ZwB0TRUBZ" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(3 3)" width="18px"/><path d="M 0 3.75 C 0 1.679 1.679 0 3.75 0 C 5.821 0 7.5 1.679 7.5 3.75 C 7.5 5.821 5.821 7.5 3.75 7.5 C 1.679 7.5 0 5.821 0 3.75 Z" fill="transparent" height="7.5px" id="QLPFV7G5_" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(8.25 7.5)" width="7.5px"/></svg>';
var getProps2 = ({ alpha, color, height, id, width, width1, ...props }) => {
  return { ...props, ezTt3ayMo: color ?? props.ezTt3ayMo ?? "rgb(0, 0, 0)", lschgej4H: width1 ?? props.lschgej4H ?? 1.5, qxTvv_EBh: alpha ?? props.qxTvv_EBh };
};
var Component2 = /* @__PURE__ */ React4.forwardRef(function(props, ref) {
  const { style, className: className3, layoutId, variant, ezTt3ayMo, lschgej4H, qxTvv_EBh, ...restProps } = getProps2(props);
  const href = useSVGTemplate2("159041337", svg2);
  return /* @__PURE__ */ _jsx6(SVG2, { ...restProps, className: cx2("framer-C66Lx", className3), layoutId, ref, role: "presentation", style: { "--1m6trwb": qxTvv_EBh, "--21h8s6": ezTt3ayMo, "--pgex8v": lschgej4H, ...style }, viewBox: "0 0 24 24", children: /* @__PURE__ */ _jsx6("use", { href }) });
});
var css3 = [`.framer-C66Lx { -webkit-mask: ${mask2}; aspect-ratio: 1; display: block; mask: ${mask2}; width: 24px; }`];
var Icon2 = withCSS5(Component2, css3, "framer-C66Lx");
Icon2.displayName = "User Circle";
var c9gjQcKTN_default = Icon2;
addPropertyControls6(Icon2, { ezTt3ayMo: { defaultValue: "rgb(0, 0, 0)", hidden: false, title: "Color", type: ControlType9.Color }, lschgej4H: { defaultValue: 1.5, displayStepper: true, hidden: false, max: 6, min: 0, step: 0.5, title: "Width", type: ControlType9.Number }, qxTvv_EBh: { defaultValue: 0, displayStepper: true, hidden: false, max: 1, min: 0, step: 0.1, title: "Alpha", type: ControlType9.Number } });

// http-url:https://framerusercontent.com/modules/pBcF8zFyeAAHWtpx9RgD/HQvhe8FTpVKst3KbWZMt/Zc7yuvel2.js
import { fontStore as fontStore3 } from "./_framer-runtime.js";
fontStore3.loadFonts(["Inter-SemiBold", "Inter-Bold", "Inter-BoldItalic", "Inter-SemiBoldItalic"]);
var fonts2 = [{ explicitInter: true, fonts: [{ family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/hyOgCu0Xnghbimh0pE8QTvtt2AU.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/NeGmSOXrPBfEFIy5YZeHq17LEDA.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/oYaAX5himiTPYuN8vLWnqBbfD2s.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/lEJLP4R0yuCaMCjSXYHtJw72M.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/cRJyLNuTJR5jbyKzGi33wU9cqIQ.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/yDtI2UI8XcEg1W2je9XPN3Noo.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/A0Wcc7NgXMjUuFdquHDrIZpzZw0.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/1K3W8DizY3v4emK8Mb08YHxTbs.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/GIryZETIX4IFypco5pYZONKhJIo.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/H89BbHkbHDzlxZzxi8uPzTsp90.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/ia3uin3hQWqDrVloC1zEtYHWw.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/2A4Xx7CngadFGlVV4xrO06OBHY.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/vxBnBhH8768IFAXAb4Qf6wQHKs.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/zSsEuoJdh8mcFVk976C05ZfQr8.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/b8ezwLrN7h2AUoPEENcsTMVJ0.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/mvNEIBLyHbscgHtwfsByjXUz3XY.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/6FI2EneKzM3qBy5foOZXey7coCA.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/fuyXZpVvOjq8NesCOfgirHCWyg.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/NHHeAKJVP0ZWHk5YZnQQChIsBM.woff2", weight: "600" }] }];
var css4 = [`.framer-Q5rIB .framer-styles-preset-1bxdshg:not(.rich-text-wrapper), .framer-Q5rIB .framer-styles-preset-1bxdshg.rich-text-wrapper p { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 600; --framer-letter-spacing: -0.02em; --framer-line-height: 1.6em; --framer-paragraph-spacing: 20px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`, `@media (max-width: 1199px) and (min-width: 810px) { .framer-Q5rIB .framer-styles-preset-1bxdshg:not(.rich-text-wrapper), .framer-Q5rIB .framer-styles-preset-1bxdshg.rich-text-wrapper p { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 13px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 600; --framer-letter-spacing: -0.02em; --framer-line-height: 1.6em; --framer-paragraph-spacing: 20px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`, `@media (max-width: 809px) and (min-width: 0px) { .framer-Q5rIB .framer-styles-preset-1bxdshg:not(.rich-text-wrapper), .framer-Q5rIB .framer-styles-preset-1bxdshg.rich-text-wrapper p { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 14px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 600; --framer-letter-spacing: -0.01em; --framer-line-height: 1.6em; --framer-paragraph-spacing: 20px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`];
var className2 = "framer-Q5rIB";

// http-url:https://framerusercontent.com/modules/khRCPAPL0LzP8oLtIiV6/MsCpDIc6RXJtpIW0cVkk/g7J7gu__d.js
var cycleOrder = ["jyERD9d9K", "do5z4yBX8", "DMeQ_hlx6"];
var serializationHash = "framer-iIKUf";
var variantClassNames = { DMeQ_hlx6: "framer-v-vxqflv", do5z4yBX8: "framer-v-13i2z05", jyERD9d9K: "framer-v-zzrkrz" };
function addPropertyOverrides(overrides, ...variants) {
  const nextOverrides = {};
  variants?.forEach((variant) => variant && Object.assign(nextOverrides, overrides[variant]));
  return nextOverrides;
}
var transition1 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" };
var Transition = ({ value, children }) => {
  const config = React5.useContext(MotionConfigContext);
  const transition = value ?? config.transition;
  const contextValue = React5.useMemo(() => ({ ...config, transition }), [JSON.stringify(transition)]);
  return /* @__PURE__ */ _jsx7(MotionConfigContext.Provider, { value: contextValue, children });
};
var humanReadableVariantMap = { "Orange Icon": "DMeQ_hlx6", Black: "jyERD9d9K", Orange: "do5z4yBX8" };
var Variants = motion5.create(React5.Fragment);
var getProps3 = ({ height, icon, iconVisibility, id, sectionName, width, ...props }) => {
  return { ...props, API6S1HgV: sectionName ?? props.API6S1HgV ?? "Experience", UMvm8j5lw: icon ?? props.UMvm8j5lw ?? c9gjQcKTN_default, variant: humanReadableVariantMap[props.variant] ?? props.variant ?? "jyERD9d9K", zGgPM2IQT: iconVisibility ?? props.zGgPM2IQT ?? true };
};
var createLayoutDependency = (props, variants) => {
  if (props.layoutDependency)
    return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component3 = /* @__PURE__ */ React5.forwardRef(function(props, ref) {
  const fallbackRef = useRef7(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React5.useId();
  const { activeLocale, setLocale } = useLocaleInfo();
  const componentViewport = useComponentViewport();
  const { style, className: className3, layoutId, variant, zGgPM2IQT, UMvm8j5lw, API6S1HgV, ...restProps } = getProps3(props);
  const { baseVariant, classNames, clearLoadingGesture, gestureHandlers, gestureVariant, isLoading, setGestureState, setVariant, variants } = useVariantState({ cycleOrder, defaultVariant: "jyERD9d9K", ref: refBinding, variant, variantClassNames });
  const layoutDependency = createLayoutDependency(props, variants);
  const sharedStyleClassNames = [className2];
  const scopingClassNames = cx3(serializationHash, ...sharedStyleClassNames);
  return /* @__PURE__ */ _jsx7(LayoutGroup, { id: layoutId ?? defaultLayoutId, children: /* @__PURE__ */ _jsx7(Variants, { animate: variants, initial: false, children: /* @__PURE__ */ _jsx7(Transition, { value: transition1, children: /* @__PURE__ */ _jsxs3(motion5.div, { ...restProps, ...gestureHandlers, className: cx3(scopingClassNames, "framer-zzrkrz", className3, classNames), "data-framer-name": "Black", layoutDependency, layoutId: "PhrygianPageBody__jyERD9d9K", ref: refBinding, style: { ...style }, ...addPropertyOverrides({ DMeQ_hlx6: { "data-framer-name": "Orange Icon" }, do5z4yBX8: { "data-framer-name": "Orange" } }, baseVariant, gestureVariant), children: [zGgPM2IQT !== false && /* @__PURE__ */ _jsx7(Instance, { animated: true, className: "framer-ur1hoa", Component: UMvm8j5lw, layoutDependency, layoutId: "PhrygianPageBody__UIBPccmA6", style: { "--1m6trwb": 0.3, "--21h8s6": "var(--token-7722b0e5-b2a7-4a2e-a0e2-ea72919c2a43, rgb(0, 0, 0))", "--pgex8v": 1.5 }, variants: { DMeQ_hlx6: { "--21h8s6": "var(--3yj32t, rgb(142.8, 28.05, 244.79999999999998))" }, do5z4yBX8: { "--21h8s6": "var(--token-bf1a22a2-82cd-49d5-8dc0-25cf09996c25, color(display-p3 0.9203771471030063 0.2832121285781595 0.14944428556806494))" } } }), /* @__PURE__ */ _jsx7(RichText, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx7(React5.Fragment, { children: /* @__PURE__ */ _jsx7(motion5.p, { className: "framer-styles-preset-1bxdshg", "data-styles-preset": "Zc7yuvel2", style: { "--framer-text-alignment": "left", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-7722b0e5-b2a7-4a2e-a0e2-ea72919c2a43, rgb(0, 0, 0)))" }, children: "Text" }) }), className: "framer-6wxx5n", "data-framer-name": "section-name", fonts: ["Inter"], layoutDependency, layoutId: "PhrygianPageBody__smKkKrOjg", style: { "--extracted-r6o4lv": "var(--token-7722b0e5-b2a7-4a2e-a0e2-ea72919c2a43, rgb(0, 0, 0))", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, text: API6S1HgV, variants: { do5z4yBX8: { "--extracted-r6o4lv": "var(--token-bf1a22a2-82cd-49d5-8dc0-25cf09996c25, color(display-p3 0.9203771471030063 0.2832121285781595 0.14944428556806494))" } }, verticalAlignment: "top", withExternalLayout: true, ...addPropertyOverrides({ do5z4yBX8: { children: /* @__PURE__ */ _jsx7(React5.Fragment, { children: /* @__PURE__ */ _jsx7(motion5.p, { className: "framer-styles-preset-1bxdshg", "data-styles-preset": "Zc7yuvel2", style: { "--framer-text-alignment": "left", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-bf1a22a2-82cd-49d5-8dc0-25cf09996c25, color(display-p3 0.9203771471030063 0.2832121285781595 0.14944428556806494)))" }, children: "Text" }) }) } }, baseVariant, gestureVariant) })] }) }) }) });
});
var css5 = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", ".framer-iIKUf.framer-2yrihk, .framer-iIKUf .framer-2yrihk { display: block; }", ".framer-iIKUf.framer-zzrkrz { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: min-content; }", ".framer-iIKUf .framer-ur1hoa { flex: none; height: var(--framer-aspect-ratio-supported, 24px); position: relative; width: 24px; }", ".framer-iIKUf .framer-6wxx5n { flex: none; height: auto; position: relative; white-space: pre; width: auto; }", "@supports (color: color(display-p3 1 1 1)) { .framer-iIKUf { --3yj32t: color(display-p3 0.5104277129727822 0.15447154471544713 0.926829268292683); } }", ...css4];
var Framerg7J7gu__d = withCSS6(Component3, css5, "framer-iIKUf");
var g7J7gu_d_default = Framerg7J7gu__d;
Framerg7J7gu__d.displayName = "Tag";
Framerg7J7gu__d.defaultProps = { height: 25.5, width: 113.5 };
addPropertyControls7(Framerg7J7gu__d, { variant: { options: ["jyERD9d9K", "do5z4yBX8", "DMeQ_hlx6"], optionTitles: ["Black", "Orange", "Orange Icon"], title: "Variant", type: ControlType10.Enum }, zGgPM2IQT: { defaultValue: true, title: "Icon Visibility", type: ControlType10.Boolean }, onzGgPM2IQTChange: { changes: "zGgPM2IQT", type: ControlType10.ChangeHandler }, UMvm8j5lw: { defaultValue: { identifier: "module:EubP0m9UZxWvAnUpaqn7/sIKO1w9cqIu9F9VHZAnx/c9gjQcKTN.js:default", moduleId: "EubP0m9UZxWvAnUpaqn7" }, setModuleId: "omX0gWFPqDwhaiWwf6ab", title: "Icon", type: ControlType10.VectorSetItem }, API6S1HgV: { defaultValue: "Experience", displayTextArea: false, title: "Section-Name", type: ControlType10.String }, onAPI6S1HgVChange: { changes: "API6S1HgV", type: ControlType10.ChangeHandler } });
addFonts(Framerg7J7gu__d, [{ explicitInter: true, fonts: [{ cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2", weight: "400" }] }, ...getFontsFromSharedStyle(fonts2)], { supportsExplicitInterCodegen: true });

// http-url:https://framerusercontent.com/modules/ZFZ36zrJDQmzaFeK7jBf/jc6DkwhjhazsPicu1Mi0/KpxkTot0f.js
var MotionDivWithFX = withFX(motion6.div);
var RichTextWithFX = withFX(RichText2);
var TagFonts = getFonts(g7J7gu_d_default);
var TextRevealFonts = getFonts(TextReveal);
var SmoothScrollFonts = getFonts(SmoothScroll_Prod_default);
var MotionAWithFX = withFX(motion6.a);
var AudioFonts = getFonts(Audio);
var cycleOrder2 = ["SDnCDDscB", "JONspjW_k", "yTBvO8Giw"];
var serializationHash2 = "framer-LNjBr";
var variantClassNames2 = { JONspjW_k: "framer-v-1avf7z2", SDnCDDscB: "framer-v-1fqregj", yTBvO8Giw: "framer-v-152youf" };
function addPropertyOverrides2(overrides, ...variants) {
  const nextOverrides = {};
  variants?.forEach((variant) => variant && Object.assign(nextOverrides, overrides[variant]));
  return nextOverrides;
}
var transition12 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" };
var transformTemplate1 = (_, t) => `translateX(-50%) ${t}`;
var transformTemplate2 = (_, t) => `translate(-50%, -50%) ${t}`;
var matchVariant = (...args) => {
  for (const arg of args) {
    if (arg && typeof arg === "string")
      return arg;
  }
  return void 0;
};
var animation = { backgroundColor: "rgba(255, 255, 255, 0.35)", opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, transition: transition12 };
var animation1 = { backgroundColor: "rgba(230, 230, 230, 0.35)", opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, transition: transition12 };
var Transition2 = ({ value, children }) => {
  const config = React6.useContext(MotionConfigContext2);
  const transition = value ?? config.transition;
  const contextValue = React6.useMemo(() => ({ ...config, transition }), [JSON.stringify(transition)]);
  return /* @__PURE__ */ _jsx8(MotionConfigContext2.Provider, { value: contextValue, children });
};
var humanReadableVariantMap2 = { Desktop: "SDnCDDscB", Phone: "yTBvO8Giw", Tablet: "JONspjW_k" };
var Variants2 = motion6.create(React6.Fragment);
var getProps4 = ({ height, id, width, ...props }) => {
  return { ...props, variant: humanReadableVariantMap2[props.variant] ?? props.variant ?? "SDnCDDscB" };
};
var createLayoutDependency2 = (props, variants) => {
  if (props.layoutDependency)
    return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component4 = /* @__PURE__ */ React6.forwardRef(function(props, ref) {
  const fallbackRef = useRef8(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React6.useId();
  const { activeLocale, setLocale } = useLocaleInfo2();
  const componentViewport = useComponentViewport2();
  const { style, className: className3, layoutId, variant, ...restProps } = getProps4(props);
  const { baseVariant, classNames, clearLoadingGesture, gestureHandlers, gestureVariant, isLoading, setGestureState, setVariant, variants } = useVariantState2({ cycleOrder: cycleOrder2, defaultVariant: "SDnCDDscB", ref: refBinding, variant, variantClassNames: variantClassNames2 });
  const layoutDependency = createLayoutDependency2(props, variants);
  const sharedStyleClassNames = [className];
  const scopingClassNames = cx4(serializationHash2, ...sharedStyleClassNames);
  const isDisplayed = () => {
    if (baseVariant === "yTBvO8Giw")
      return false;
    return true;
  };
  const isDisplayed1 = () => {
    if (["JONspjW_k", "yTBvO8Giw"].includes(baseVariant))
      return false;
    return true;
  };
  return /* @__PURE__ */ _jsx8(LayoutGroup2, { id: layoutId ?? defaultLayoutId, children: /* @__PURE__ */ _jsx8(Variants2, { animate: variants, initial: false, children: /* @__PURE__ */ _jsx8(Transition2, { value: transition12, children: /* @__PURE__ */ _jsxs4(motion6.div, { ...restProps, ...gestureHandlers, className: cx4(scopingClassNames, "framer-1fqregj", className3, classNames), "data-framer-name": "Desktop", layoutDependency, layoutId: "PhrygianPageBody__SDnCDDscB", ref: refBinding, style: { ...style }, ...addPropertyOverrides2({ JONspjW_k: { "data-framer-name": "Tablet" }, yTBvO8Giw: { "data-framer-name": "Phone" } }, baseVariant, gestureVariant), children: [/* @__PURE__ */ _jsx8(motion6.main, { className: "framer-1m5ue0i", "data-framer-name": "Main", layoutDependency, layoutId: "PhrygianPageBody__PqWOto9XV", style: { backgroundColor: "rgb(240, 231, 220)" }, children: /* @__PURE__ */ _jsxs4(motion6.section, { className: "framer-99yqa1", "data-framer-name": "Section_Hero", layoutDependency, layoutId: "PhrygianPageBody__Nxi5GWquq", children: [/* @__PURE__ */ _jsx8(motion6.div, { className: "framer-4flc84", "data-framer-name": "nav-start", "data-nosnippet": true, layoutDependency, layoutId: "PhrygianPageBody__qYpQp0JVh" }), /* @__PURE__ */ _jsx8(motion6.div, { className: "framer-1a4351n", "data-framer-name": "nav-scroll", "data-nosnippet": true, layoutDependency, layoutId: "PhrygianPageBody__zJkIwma5y" }), /* @__PURE__ */ _jsxs4(motion6.div, { className: "framer-1aekg1w", "data-framer-name": "main_wrapper", layoutDependency, layoutId: "PhrygianPageBody__JnkwvrXnp", children: [/* @__PURE__ */ _jsx8(Image1, { background: { alt: "", fit: "fill", intrinsicHeight: 512, intrinsicWidth: 768, loading: getLoadingLazyAtYPosition((componentViewport?.y || 0) + 0 + 0 + 0 + 0 + 0 + 0 + 0), pixelHeight: 1024, pixelWidth: 1536, sizes: `calc(min(max(min(${componentViewport?.width || "100vw"}, 1520px), 1px), 1520px) - 80px)`, src: "https://framerusercontent.com/images/5dd5aOfAP7HhqbbwK3mOjQ1Wg8Y.png?width=1536&height=1024", srcSet: "https://framerusercontent.com/images/5dd5aOfAP7HhqbbwK3mOjQ1Wg8Y.png?scale-down-to=512&width=1536&height=1024 512w,https://framerusercontent.com/images/5dd5aOfAP7HhqbbwK3mOjQ1Wg8Y.png?scale-down-to=1024&width=1536&height=1024 1024w,https://framerusercontent.com/images/5dd5aOfAP7HhqbbwK3mOjQ1Wg8Y.png?width=1536&height=1024 1536w" }, className: "framer-1qyyoge", "data-framer-name": "ChatGPT Image 28 abr 2026, 19 50_34", layoutDependency, layoutId: "PhrygianPageBody__s2xrnI_Sr", ...addPropertyOverrides2({ JONspjW_k: { background: { alt: "", fit: "fill", intrinsicHeight: 512, intrinsicWidth: 768, loading: getLoadingLazyAtYPosition((componentViewport?.y || 0) + 0 + 0 + 0 + 0 + 0 + 0), pixelHeight: 1024, pixelWidth: 1536, sizes: "823px", src: "https://framerusercontent.com/images/5dd5aOfAP7HhqbbwK3mOjQ1Wg8Y.png?width=1536&height=1024", srcSet: "https://framerusercontent.com/images/5dd5aOfAP7HhqbbwK3mOjQ1Wg8Y.png?scale-down-to=512&width=1536&height=1024 512w,https://framerusercontent.com/images/5dd5aOfAP7HhqbbwK3mOjQ1Wg8Y.png?scale-down-to=1024&width=1536&height=1024 1024w,https://framerusercontent.com/images/5dd5aOfAP7HhqbbwK3mOjQ1Wg8Y.png?width=1536&height=1024 1536w" } }, yTBvO8Giw: { background: { alt: "", fit: "fill", intrinsicHeight: 512, intrinsicWidth: 768, loading: getLoadingLazyAtYPosition((componentViewport?.y || 0) + 0 + 0 + 0 + 0 + 0 + -7), pixelHeight: 1024, pixelWidth: 1536, sizes: "390px", src: "https://framerusercontent.com/images/5dd5aOfAP7HhqbbwK3mOjQ1Wg8Y.png?width=1536&height=1024", srcSet: "https://framerusercontent.com/images/5dd5aOfAP7HhqbbwK3mOjQ1Wg8Y.png?scale-down-to=512&width=1536&height=1024 512w,https://framerusercontent.com/images/5dd5aOfAP7HhqbbwK3mOjQ1Wg8Y.png?scale-down-to=1024&width=1536&height=1024 1024w,https://framerusercontent.com/images/5dd5aOfAP7HhqbbwK3mOjQ1Wg8Y.png?width=1536&height=1024 1536w" } } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx8(motion6.div, { className: "framer-rbsihn", "data-framer-name": "Dark-Overlay", layoutDependency, layoutId: "PhrygianPageBody__rTzbg_kVw", style: { background: "radial-gradient(50% 50% at 50% 50%, rgba(10, 10, 10, 0) 0%, rgba(10, 10, 10, 0.5) 100%)" } }) }), /* @__PURE__ */ _jsxs4(motion6.div, { className: "framer-56ethf", layoutDependency, layoutId: "PhrygianPageBody__jOaKFrPZs", style: { backgroundColor: "rgba(255, 255, 255, 0)" }, children: [/* @__PURE__ */ _jsx8(motion6.div, { className: "framer-13pgo3t", "data-framer-name": "bottom-stack", layoutDependency, layoutId: "PhrygianPageBody__n5S90_SUL", transformTemplate: transformTemplate1, children: isDisplayed() && /* @__PURE__ */ _jsx8(motion6.div, { className: "framer-1fj29yo", "data-framer-name": "Helper", layoutDependency, layoutId: "PhrygianPageBody__My_TrdUew", style: { opacity: 0 } }) }), isDisplayed1() && /* @__PURE__ */ _jsxs4(MotionDivWithFX, { __framer__styleTransformEffectEnabled: true, __framer__transformTargets: [{ target: { opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 0 } }, { target: { opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 400, y: 0 } }], __framer__transformTrigger: "onScroll", __perspectiveFX: false, __smartComponentFX: true, __targetOpacity: 1, className: "framer-82n5ms", layoutDependency, layoutId: "PhrygianPageBody__DGbD8KZbw", children: [/* @__PURE__ */ _jsx8(Image1, { background: { alt: "", fit: "fill", intrinsicHeight: 268, intrinsicWidth: 98, loading: getLoadingLazyAtYPosition((componentViewport?.y || 0) + 0 + 0 + 0 + 0 + 0 + 0 + 0 + 860 - 286.5), pixelHeight: 536, pixelWidth: 196, sizes: "111px", src: "https://framerusercontent.com/images/BNHUMn3CrttTOgPoRfcyG2xdGJ4.png?width=196&height=536", srcSet: "https://framerusercontent.com/images/BNHUMn3CrttTOgPoRfcyG2xdGJ4.png?width=196&height=536 196w" }, className: "framer-aeo4bz", "data-framer-name": "Captura de pantalla 2026-04-28 a las 13.23.00", layoutDependency, layoutId: "PhrygianPageBody__vvn2Sl1W9" }), /* @__PURE__ */ _jsx8(Image1, { background: { alt: "", fit: "fill", intrinsicHeight: 268, intrinsicWidth: 98, loading: getLoadingLazyAtYPosition((componentViewport?.y || 0) + 0 + 0 + 0 + 0 + 0 + 0 + 0 + 0), pixelHeight: 536, pixelWidth: 196, sizes: "111px", src: "https://framerusercontent.com/images/BNHUMn3CrttTOgPoRfcyG2xdGJ4.png?width=196&height=536", srcSet: "https://framerusercontent.com/images/BNHUMn3CrttTOgPoRfcyG2xdGJ4.png?width=196&height=536 196w" }, className: "framer-1wxvkb", "data-framer-name": "Captura de pantalla 2026-04-28 a las 13.23.00", layoutDependency, layoutId: "PhrygianPageBody__s2A2mnn9T" }), /* @__PURE__ */ _jsx8(Image1, { background: { alt: "", fit: "fill", intrinsicHeight: 268, intrinsicWidth: 98, loading: getLoadingLazyAtYPosition((componentViewport?.y || 0) + 0 + 0 + 0 + 0 + 0 + 0 + 0 + 286.5), pixelHeight: 536, pixelWidth: 196, sizes: "111px", src: "https://framerusercontent.com/images/BNHUMn3CrttTOgPoRfcyG2xdGJ4.png?width=196&height=536", srcSet: "https://framerusercontent.com/images/BNHUMn3CrttTOgPoRfcyG2xdGJ4.png?width=196&height=536 196w" }, className: "framer-8emb0j", "data-framer-name": "Captura de pantalla 2026-04-28 a las 13.23.00", layoutDependency, layoutId: "PhrygianPageBody__O3xGSi1ot" })] }), isDisplayed1() && /* @__PURE__ */ _jsxs4(MotionDivWithFX, { __framer__styleTransformEffectEnabled: true, __framer__transformTargets: [{ target: { opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 0 } }, { target: { opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: -400, y: 0 } }], __framer__transformTrigger: "onScroll", __perspectiveFX: false, __smartComponentFX: true, __targetOpacity: 1, className: "framer-1bn3x53", layoutDependency, layoutId: "PhrygianPageBody__WRQR1a5wB", children: [/* @__PURE__ */ _jsx8(Image1, { background: { alt: "", fit: "fill", intrinsicHeight: 268, intrinsicWidth: 98, loading: getLoadingLazyAtYPosition((componentViewport?.y || 0) + 0 + 0 + 0 + 0 + 0 + 0 + 0 + 286.5), pixelHeight: 536, pixelWidth: 196, sizes: "111px", src: "https://framerusercontent.com/images/BNHUMn3CrttTOgPoRfcyG2xdGJ4.png?width=196&height=536", srcSet: "https://framerusercontent.com/images/BNHUMn3CrttTOgPoRfcyG2xdGJ4.png?width=196&height=536 196w" }, className: "framer-1mdl8m2", "data-framer-name": "Captura de pantalla 2026-04-28 a las 13.23.00", layoutDependency, layoutId: "PhrygianPageBody__Aby8TnobA", style: { rotate: 180 } }), /* @__PURE__ */ _jsx8(Image1, { background: { alt: "", fit: "fill", intrinsicHeight: 268, intrinsicWidth: 98, loading: getLoadingLazyAtYPosition((componentViewport?.y || 0) + 0 + 0 + 0 + 0 + 0 + 0 + 0 + 860 - 287.5), pixelHeight: 536, pixelWidth: 196, sizes: "111px", src: "https://framerusercontent.com/images/BNHUMn3CrttTOgPoRfcyG2xdGJ4.png?width=196&height=536", srcSet: "https://framerusercontent.com/images/BNHUMn3CrttTOgPoRfcyG2xdGJ4.png?width=196&height=536 196w" }, className: "framer-1u0ozgm", "data-framer-name": "Captura de pantalla 2026-04-28 a las 13.23.00", layoutDependency, layoutId: "PhrygianPageBody__ch306T9wl", style: { rotate: 180 } }), /* @__PURE__ */ _jsx8(Image1, { background: { alt: "", fit: "fill", intrinsicHeight: 268, intrinsicWidth: 98, loading: getLoadingLazyAtYPosition((componentViewport?.y || 0) + 0 + 0 + 0 + 0 + 0 + 0 + 0 + 0), pixelHeight: 536, pixelWidth: 196, sizes: "111px", src: "https://framerusercontent.com/images/BNHUMn3CrttTOgPoRfcyG2xdGJ4.png?width=196&height=536", srcSet: "https://framerusercontent.com/images/BNHUMn3CrttTOgPoRfcyG2xdGJ4.png?width=196&height=536 196w" }, className: "framer-1mu2xpo", "data-framer-name": "Captura de pantalla 2026-04-28 a las 13.23.00", layoutDependency, layoutId: "PhrygianPageBody__lSFFtasPl", style: { rotate: 180 } })] }), /* @__PURE__ */ _jsx8(RichTextWithFX, { __framer__styleTransformEffectEnabled: true, __framer__transformTargets: [{ target: { opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 10 } }, { target: { opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 769 } }], __framer__transformTrigger: "onScroll", __fromCanvasComponent: true, __perspectiveFX: false, __smartComponentFX: true, __targetOpacity: 1, children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { dir: "auto", style: { "--font-selector": "R0Y7Sm9tb2xoYXJpLXJlZ3VsYXI=", "--framer-font-family": '"Jomolhari", "Jomolhari Placeholder", serif', "--framer-font-size": "163px", "--framer-text-alignment": "center", "--framer-text-color": "var(--extracted-r6o4lv, rgb(242, 232, 220))" }, children: "PHRYGIAN" }) }), className: "framer-16if5z1", fonts: ["GF;Jomolhari-regular"], layoutDependency, layoutId: "PhrygianPageBody__XtwbXZJEz", style: { "--extracted-r6o4lv": "rgb(242, 232, 220)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, verticalAlignment: "top", withExternalLayout: true, ...addPropertyOverrides2({ JONspjW_k: { children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { dir: "auto", style: { "--font-selector": "R0Y7Sm9tb2xoYXJpLXJlZ3VsYXI=", "--framer-font-family": '"Jomolhari", "Jomolhari Placeholder", serif', "--framer-font-size": "93px", "--framer-text-alignment": "center", "--framer-text-color": "var(--extracted-r6o4lv, rgb(242, 232, 220))" }, children: "PHRYGIAN" }) }) }, yTBvO8Giw: { children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { dir: "auto", style: { "--font-selector": "R0Y7Sm9tb2xoYXJpLXJlZ3VsYXI=", "--framer-font-family": '"Jomolhari", "Jomolhari Placeholder", serif', "--framer-font-size": "60px", "--framer-text-alignment": "center", "--framer-text-color": "var(--extracted-r6o4lv, rgb(242, 232, 220))" }, children: "PHRYGIAN" }) }) } }, baseVariant, gestureVariant) }), /* @__PURE__ */ _jsx8(RichTextWithFX, { __framer__styleTransformEffectEnabled: true, __framer__transformTargets: [{ target: { opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 0 } }, { target: { opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 769 } }], __framer__transformTrigger: "onScroll", __fromCanvasComponent: true, __perspectiveFX: false, __smartComponentFX: true, __targetOpacity: 1, children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { dir: "auto", style: { "--font-selector": "R0Y7Sm9tb2xoYXJpLXJlZ3VsYXI=", "--framer-font-family": '"Jomolhari", "Jomolhari Placeholder", serif', "--framer-font-size": "53px", "--framer-text-alignment": "center", "--framer-text-color": "var(--extracted-r6o4lv, rgb(242, 232, 220))" }, children: "Music Producer & Beat Seller" }) }), className: "framer-79o9mp", fonts: ["GF;Jomolhari-regular"], layoutDependency, layoutId: "PhrygianPageBody__Uvbfmtg9T", style: { "--extracted-r6o4lv": "rgb(242, 232, 220)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, verticalAlignment: "top", withExternalLayout: true, ...addPropertyOverrides2({ JONspjW_k: { children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { dir: "auto", style: { "--font-selector": "R0Y7Sm9tb2xoYXJpLXJlZ3VsYXI=", "--framer-font-family": '"Jomolhari", "Jomolhari Placeholder", serif', "--framer-font-size": "34px", "--framer-text-alignment": "center", "--framer-text-color": "var(--extracted-r6o4lv, rgb(242, 232, 220))" }, children: "Music Producer & Beat Seller" }) }) }, yTBvO8Giw: { children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { dir: "auto", style: { "--font-selector": "R0Y7Sm9tb2xoYXJpLXJlZ3VsYXI=", "--framer-font-family": '"Jomolhari", "Jomolhari Placeholder", serif', "--framer-font-size": "25px", "--framer-text-alignment": "center", "--framer-text-color": "var(--extracted-r6o4lv, rgb(242, 232, 220))" }, children: "Music Producer & Beat Seller" }) }) } }, baseVariant, gestureVariant) })] })] })] }) }), /* @__PURE__ */ _jsxs4(motion6.div, { className: "framer-5hkv7t", layoutDependency, layoutId: "PhrygianPageBody__zldCRlYtt", style: { backgroundColor: "rgb(241, 231, 220)" }, children: [/* @__PURE__ */ _jsxs4(motion6.div, { className: "framer-lrlhmp", "data-framer-name": "top-wrapper", layoutDependency, layoutId: "PhrygianPageBody__VDlLZZRSg", transformTemplate: transformTemplate2, children: [/* @__PURE__ */ _jsx8(ComponentViewportProvider, { height: 25, width: "373.3333px", y: (componentViewport?.y || 0) + 0 + 854 + 111.6291 + 0 + 0, ...addPropertyOverrides2({ JONspjW_k: { width: "185.5px", y: (componentViewport?.y || 0) + 0 + 792 + 104 + 0 + 0 }, yTBvO8Giw: { width: void 0, y: (componentViewport?.y || 0) + 0 + 654 + 67.5 + 0 + 0 } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx8(SmartComponentScopedContainer, { className: "framer-k8859i-container", layoutDependency, layoutId: "PhrygianPageBody__SmRokB6D_-container", nodeId: "SmRokB6D_", rendersWithMotion: true, scopeId: "KpxkTot0f", children: /* @__PURE__ */ _jsx8(g7J7gu_d_default, { API6S1HgV: "About Me", height: "100%", id: "SmRokB6D_", layoutId: "PhrygianPageBody__SmRokB6D_", UMvm8j5lw: UvPxI2Cnv_default, variant: matchVariant("jyERD9d9K"), width: "100%", zGgPM2IQT: true }) }) }), /* @__PURE__ */ _jsxs4(motion6.div, { className: "framer-1t35ttg", "data-framer-name": "text-wrapper", layoutDependency, layoutId: "PhrygianPageBody__ZozofZTBx", children: [/* @__PURE__ */ _jsx8(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx8(SmartComponentScopedContainer, { className: "framer-18mdvrb-container", "data-code-component-plugin-id": "84d4c1", isAuthoredByUser: true, layoutDependency, layoutId: "PhrygianPageBody__F5d0L4N3Y-container", nodeId: "F5d0L4N3Y", rendersWithMotion: true, scopeId: "KpxkTot0f", children: /* @__PURE__ */ _jsx8(TextReveal, { baseColor: "var(--token-31730210-9df1-4437-b460-7850e2d7c080, rgb(212, 212, 212))", fitText: false, font: { fontFamily: '"Jomolhari", "Jomolhari Placeholder", serif', fontSize: "48px", fontStyle: "normal", fontWeight: 400, letterSpacing: "-0.06em", lineHeight: "110%", textAlign: "left" }, fullRevealDistance: 800, height: "100%", id: "F5d0L4N3Y", initialBlur: 0, layoutId: "PhrygianPageBody__F5d0L4N3Y", maxFontSize: 100, minFontSize: 32, revealColor: "var(--token-7722b0e5-b2a7-4a2e-a0e2-ea72919c2a43, rgb(0, 0, 0))", style: { width: "100%" }, tag: "h2", text: "PHRYGIAN is my most important project, as it is my producer name and what I dedicate most time to.", width: "100%", ...addPropertyOverrides2({ JONspjW_k: { font: { fontFamily: '"Jomolhari", "Jomolhari Placeholder", serif', fontSize: "36px", fontStyle: "normal", fontWeight: 400, letterSpacing: "-0.06em", lineHeight: "110%", textAlign: "left" } }, yTBvO8Giw: { font: { fontFamily: '"Jomolhari", "Jomolhari Placeholder", serif', fontSize: "28px", fontStyle: "normal", fontWeight: 400, letterSpacing: "-0.06em", lineHeight: "110%", textAlign: "left" }, fullRevealDistance: 600 } }, baseVariant, gestureVariant) }) }) }), /* @__PURE__ */ _jsx8(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { className: "framer-styles-preset-m1ph1t", "data-styles-preset": "ABIDG920S", dir: "auto", style: { "--framer-text-alignment": "left", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-f94fe4ea-a61f-48d0-bc26-d7667223d91a, rgb(122, 122, 122)))" }, children: "For me, it\u2019s very important to be culturally understood. That\u2019s why I focus on Andalousian percussion in the beats I sell. I always try to include a hint of tradition in all my products." }) }), className: "framer-vaeshg", "data-framer-name": "Headline", fonts: ["Inter"], layoutDependency, layoutId: "PhrygianPageBody__mkJc5gPga", style: { "--extracted-r6o4lv": "var(--token-f94fe4ea-a61f-48d0-bc26-d7667223d91a, rgb(122, 122, 122))", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, verticalAlignment: "top", withExternalLayout: true })] })] }), /* @__PURE__ */ _jsx8(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx8(SmartComponentScopedContainer, { className: "framer-zyc4uj-container", isAuthoredByUser: true, isModuleExternal: true, layoutDependency, layoutId: "PhrygianPageBody__Rq8dNfB9L-container", nodeId: "Rq8dNfB9L", rendersWithMotion: true, scopeId: "KpxkTot0f", transformTemplate: transformTemplate1, children: /* @__PURE__ */ _jsx8(SmoothScroll_Prod_default, { height: "100%", id: "Rq8dNfB9L", intensity: 10, layoutId: "PhrygianPageBody__Rq8dNfB9L", width: "100%" }) }) })] }), /* @__PURE__ */ _jsxs4(motion6.div, { className: "framer-4281ob", layoutDependency, layoutId: "PhrygianPageBody__YxFnbiAJV", style: { backgroundColor: "rgb(77, 65, 54)" }, children: [/* @__PURE__ */ _jsx8(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx8(SmartComponentScopedContainer, { className: "framer-n86j44-container", isAuthoredByUser: true, isModuleExternal: true, layoutDependency, layoutId: "PhrygianPageBody__MjPe3IMdo-container", nodeId: "MjPe3IMdo", rendersWithMotion: true, scopeId: "KpxkTot0f", transformTemplate: transformTemplate1, children: /* @__PURE__ */ _jsx8(SmoothScroll_Prod_default, { height: "100%", id: "MjPe3IMdo", intensity: 10, layoutId: "PhrygianPageBody__MjPe3IMdo", width: "100%" }) }) }), /* @__PURE__ */ _jsx8(RichTextWithFX, { __framer__styleTransformEffectEnabled: true, __framer__transformTargets: [{ target: { opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 0 } }, { target: { opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 221 } }], __framer__transformTrigger: "onScroll", __fromCanvasComponent: true, __perspectiveFX: false, __smartComponentFX: true, __targetOpacity: 1, children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { dir: "auto", style: { "--font-selector": "R0Y7Sm9tb2xoYXJpLXJlZ3VsYXI=", "--framer-font-family": '"Jomolhari", "Jomolhari Placeholder", serif', "--framer-font-size": "100px", "--framer-text-color": "var(--extracted-r6o4lv, rgb(255, 255, 255))" }, children: "Contact" }) }), className: "framer-1frnfur", fonts: ["GF;Jomolhari-regular"], layoutDependency, layoutId: "PhrygianPageBody__aP2XFixVb", style: { "--extracted-r6o4lv": "rgb(255, 255, 255)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, transformTemplate: transformTemplate1, verticalAlignment: "top", withExternalLayout: true, ...addPropertyOverrides2({ yTBvO8Giw: { children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { dir: "auto", style: { "--font-selector": "R0Y7Sm9tb2xoYXJpLXJlZ3VsYXI=", "--framer-font-family": '"Jomolhari", "Jomolhari Placeholder", serif', "--framer-font-size": "79px", "--framer-text-color": "var(--extracted-r6o4lv, rgb(255, 255, 255))" }, children: "Contact" }) }) } }, baseVariant, gestureVariant) }), /* @__PURE__ */ _jsx8(RichTextWithFX, { __framer__styleTransformEffectEnabled: true, __framer__transformTargets: [{ target: { opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 0 } }, { target: { opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 221 } }], __framer__transformTrigger: "onScroll", __fromCanvasComponent: true, __perspectiveFX: false, __smartComponentFX: true, __targetOpacity: 1, children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { dir: "auto", style: { "--font-selector": "R0Y7Sm9tb2xoYXJpLXJlZ3VsYXI=", "--framer-font-family": '"Jomolhari", "Jomolhari Placeholder", serif', "--framer-font-size": "25px", "--framer-text-alignment": "center", "--framer-text-color": "var(--extracted-r6o4lv, rgb(255, 255, 255))" }, children: "You can contact PHRYGIAN through many social media platforms such as YouTube, Instagram, or his Beatstars page. Find the links here:" }) }), className: "framer-1vlptaz", fonts: ["GF;Jomolhari-regular"], layoutDependency, layoutId: "PhrygianPageBody__s01qSkMiQ", style: { "--extracted-r6o4lv": "rgb(255, 255, 255)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, verticalAlignment: "top", withExternalLayout: true }), /* @__PURE__ */ _jsx8(Link, { href: "https://www.youtube.com/@phrygianbeatz", motionChild: true, nodeId: "tlxvDx2Ks", openInNewTab: true, scopeId: "KpxkTot0f", children: /* @__PURE__ */ _jsx8(MotionAWithFX, { __framer__styleTransformEffectEnabled: true, __framer__transformTargets: [{ target: { opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 0 } }, { target: { opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 221 } }], __framer__transformTrigger: "onScroll", __perspectiveFX: false, __smartComponentFX: true, __targetOpacity: 1, className: "framer-10knxah framer-1ap7r6h", "data-border": true, layoutDependency, layoutId: "PhrygianPageBody__tlxvDx2Ks", style: { "--border-bottom-width": "1px", "--border-color": "rgb(255, 255, 255)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backgroundColor: "rgba(255, 255, 255, 0.15)", borderBottomLeftRadius: 28, borderBottomRightRadius: 28, borderTopLeftRadius: 28, borderTopRightRadius: 28 }, whileHover: animation, children: /* @__PURE__ */ _jsx8(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { dir: "auto", style: { "--font-selector": "R0Y7Sm9tb2xoYXJpLXJlZ3VsYXI=", "--framer-font-family": '"Jomolhari", "Jomolhari Placeholder", serif', "--framer-font-size": "25px", "--framer-text-color": "var(--extracted-r6o4lv, rgb(255, 255, 255))" }, children: "YouTube" }) }), className: "framer-hkxs0p", fonts: ["GF;Jomolhari-regular"], layoutDependency, layoutId: "PhrygianPageBody__lZ9dOdFZs", style: { "--extracted-r6o4lv": "rgb(255, 255, 255)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, transformTemplate: transformTemplate2, verticalAlignment: "top", withExternalLayout: true }) }) }), /* @__PURE__ */ _jsx8(Link, { href: "https://www.instagram.com/phrygianbeatz?igsh=aHU2YjdydW5qMWQw", motionChild: true, nodeId: "ulKBeXpvc", openInNewTab: true, scopeId: "KpxkTot0f", children: /* @__PURE__ */ _jsx8(MotionAWithFX, { __framer__styleTransformEffectEnabled: true, __framer__transformTargets: [{ target: { opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 0 } }, { target: { opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 221 } }], __framer__transformTrigger: "onScroll", __perspectiveFX: false, __smartComponentFX: true, __targetOpacity: 1, className: "framer-u8he4x framer-1ap7r6h", "data-border": true, layoutDependency, layoutId: "PhrygianPageBody__ulKBeXpvc", style: { "--border-bottom-width": "1px", "--border-color": "rgb(255, 255, 255)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backgroundColor: "rgba(255, 255, 255, 0.15)", borderBottomLeftRadius: 28, borderBottomRightRadius: 28, borderTopLeftRadius: 28, borderTopRightRadius: 28 }, whileHover: animation1, children: /* @__PURE__ */ _jsx8(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { dir: "auto", style: { "--font-selector": "R0Y7Sm9tb2xoYXJpLXJlZ3VsYXI=", "--framer-font-family": '"Jomolhari", "Jomolhari Placeholder", serif', "--framer-font-size": "25px", "--framer-text-color": "var(--extracted-r6o4lv, rgb(255, 255, 255))" }, children: "Instagram" }) }), className: "framer-13der05", fonts: ["GF;Jomolhari-regular"], layoutDependency, layoutId: "PhrygianPageBody__l_R1H6Hh6", style: { "--extracted-r6o4lv": "rgb(255, 255, 255)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, transformTemplate: transformTemplate2, verticalAlignment: "top", withExternalLayout: true }) }) }), /* @__PURE__ */ _jsx8(Link, { href: "https://www.tiktok.com/@phrygianbeats?is_from_webapp=1&sender_device=pc", motionChild: true, nodeId: "FWydBa7wj", openInNewTab: true, scopeId: "KpxkTot0f", children: /* @__PURE__ */ _jsx8(MotionAWithFX, { __framer__styleTransformEffectEnabled: true, __framer__transformTargets: [{ target: { opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 0 } }, { target: { opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 221 } }], __framer__transformTrigger: "onScroll", __perspectiveFX: false, __smartComponentFX: true, __targetOpacity: 1, className: "framer-1wey6qn framer-1ap7r6h", "data-border": true, layoutDependency, layoutId: "PhrygianPageBody__FWydBa7wj", style: { "--border-bottom-width": "1px", "--border-color": "rgb(255, 255, 255)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backgroundColor: "rgba(255, 255, 255, 0.15)", borderBottomLeftRadius: 28, borderBottomRightRadius: 28, borderTopLeftRadius: 28, borderTopRightRadius: 28 }, whileHover: animation1, children: /* @__PURE__ */ _jsx8(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { dir: "auto", style: { "--font-selector": "R0Y7Sm9tb2xoYXJpLXJlZ3VsYXI=", "--framer-font-family": '"Jomolhari", "Jomolhari Placeholder", serif', "--framer-font-size": "25px", "--framer-text-color": "var(--extracted-r6o4lv, rgb(255, 255, 255))" }, children: "TikTok" }) }), className: "framer-17h5uir", fonts: ["GF;Jomolhari-regular"], layoutDependency, layoutId: "PhrygianPageBody__lDk2F_q0P", style: { "--extracted-r6o4lv": "rgb(255, 255, 255)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, transformTemplate: transformTemplate2, verticalAlignment: "top", withExternalLayout: true }) }) }), /* @__PURE__ */ _jsx8(Link, { href: "https://www.beatstars.com/phrygianbeatz", motionChild: true, nodeId: "oBO5c4QSJ", openInNewTab: true, scopeId: "KpxkTot0f", children: /* @__PURE__ */ _jsx8(MotionAWithFX, { __framer__styleTransformEffectEnabled: true, __framer__transformTargets: [{ target: { opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 0 } }, { target: { opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 221 } }], __framer__transformTrigger: "onScroll", __perspectiveFX: false, __smartComponentFX: true, __targetOpacity: 1, className: "framer-koewz4 framer-1ap7r6h", "data-border": true, layoutDependency, layoutId: "PhrygianPageBody__oBO5c4QSJ", style: { "--border-bottom-width": "1px", "--border-color": "rgb(255, 255, 255)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backgroundColor: "rgba(255, 255, 255, 0.15)", borderBottomLeftRadius: 28, borderBottomRightRadius: 28, borderTopLeftRadius: 28, borderTopRightRadius: 28 }, whileHover: animation1, children: /* @__PURE__ */ _jsx8(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { dir: "auto", style: { "--font-selector": "R0Y7Sm9tb2xoYXJpLXJlZ3VsYXI=", "--framer-font-family": '"Jomolhari", "Jomolhari Placeholder", serif', "--framer-font-size": "25px", "--framer-text-color": "var(--extracted-r6o4lv, rgb(255, 255, 255))" }, children: "BeatStars" }) }), className: "framer-1hompu8", fonts: ["GF;Jomolhari-regular"], layoutDependency, layoutId: "PhrygianPageBody__aNiBIptDZ", style: { "--extracted-r6o4lv": "rgb(255, 255, 255)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, transformTemplate: transformTemplate2, verticalAlignment: "top", withExternalLayout: true }) }) })] }), /* @__PURE__ */ _jsxs4(motion6.div, { className: "framer-1sak8w", layoutDependency, layoutId: "PhrygianPageBody__C3IFliCDW", style: { backgroundColor: "rgb(242, 232, 220)" }, children: [/* @__PURE__ */ _jsx8(Image1, { background: { alt: "", fit: "fill", intrinsicHeight: 170, intrinsicWidth: 1092, loading: getLoadingLazyAtYPosition((componentViewport?.y || 0) + 0 + 2221 + 3), pixelHeight: 340, pixelWidth: 2184, sizes: `calc(${componentViewport?.width || "100vw"} + 6px)`, src: "https://framerusercontent.com/images/3MZZBToktKE1AjPkTril4spK8s.png?width=2184&height=340", srcSet: "https://framerusercontent.com/images/3MZZBToktKE1AjPkTril4spK8s.png?scale-down-to=512&width=2184&height=340 512w,https://framerusercontent.com/images/3MZZBToktKE1AjPkTril4spK8s.png?scale-down-to=1024&width=2184&height=340 1024w,https://framerusercontent.com/images/3MZZBToktKE1AjPkTril4spK8s.png?scale-down-to=2048&width=2184&height=340 2048w,https://framerusercontent.com/images/3MZZBToktKE1AjPkTril4spK8s.png?width=2184&height=340 2184w" }, className: "framer-1n1j6g4", "data-framer-name": "Captura de pantalla 2026-04-28 a las 14.31.57", layoutDependency, layoutId: "PhrygianPageBody__viDz6tK4s", ...addPropertyOverrides2({ JONspjW_k: { background: { alt: "", fit: "fill", intrinsicHeight: 170, intrinsicWidth: 1092, loading: getLoadingLazyAtYPosition((componentViewport?.y || 0) + 0 + 2110 + 0), pixelHeight: 340, pixelWidth: 2184, sizes: `calc(${componentViewport?.width || "100vw"} + 5px)`, src: "https://framerusercontent.com/images/3MZZBToktKE1AjPkTril4spK8s.png?width=2184&height=340", srcSet: "https://framerusercontent.com/images/3MZZBToktKE1AjPkTril4spK8s.png?scale-down-to=512&width=2184&height=340 512w,https://framerusercontent.com/images/3MZZBToktKE1AjPkTril4spK8s.png?scale-down-to=1024&width=2184&height=340 1024w,https://framerusercontent.com/images/3MZZBToktKE1AjPkTril4spK8s.png?scale-down-to=2048&width=2184&height=340 2048w,https://framerusercontent.com/images/3MZZBToktKE1AjPkTril4spK8s.png?width=2184&height=340 2184w" } }, yTBvO8Giw: { background: { alt: "", fit: "fill", intrinsicHeight: 170, intrinsicWidth: 1092, loading: getLoadingLazyAtYPosition((componentViewport?.y || 0) + 0 + 2071 + 0), pixelHeight: 340, pixelWidth: 2184, sizes: `calc(${componentViewport?.width || "100vw"} + 3px)`, src: "https://framerusercontent.com/images/3MZZBToktKE1AjPkTril4spK8s.png?width=2184&height=340", srcSet: "https://framerusercontent.com/images/3MZZBToktKE1AjPkTril4spK8s.png?scale-down-to=512&width=2184&height=340 512w,https://framerusercontent.com/images/3MZZBToktKE1AjPkTril4spK8s.png?scale-down-to=1024&width=2184&height=340 1024w,https://framerusercontent.com/images/3MZZBToktKE1AjPkTril4spK8s.png?scale-down-to=2048&width=2184&height=340 2048w,https://framerusercontent.com/images/3MZZBToktKE1AjPkTril4spK8s.png?width=2184&height=340 2184w" } } }, baseVariant, gestureVariant) }), /* @__PURE__ */ _jsx8(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { dir: "auto", style: { "--font-selector": "R0Y7Sm9tb2xoYXJpLXJlZ3VsYXI=", "--framer-font-family": '"Jomolhari", "Jomolhari Placeholder", serif', "--framer-font-size": "100px", "--framer-text-color": "var(--extracted-r6o4lv, rgb(30, 50, 99))" }, children: "Listen" }) }), className: "framer-lplct", fonts: ["GF;Jomolhari-regular"], layoutDependency, layoutId: "PhrygianPageBody__oRYk1iwFq", style: { "--extracted-r6o4lv": "rgb(30, 50, 99)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, transformTemplate: transformTemplate1, verticalAlignment: "top", withExternalLayout: true, ...addPropertyOverrides2({ yTBvO8Giw: { children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { dir: "auto", style: { "--font-selector": "R0Y7Sm9tb2xoYXJpLXJlZ3VsYXI=", "--framer-font-family": '"Jomolhari", "Jomolhari Placeholder", serif', "--framer-font-size": "79px", "--framer-text-color": "var(--extracted-r6o4lv, rgb(30, 50, 99))" }, children: "Listen" }) }) } }, baseVariant, gestureVariant) }), /* @__PURE__ */ _jsx8(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { dir: "auto", style: { "--font-selector": "R0Y7Sm9tb2xoYXJpLXJlZ3VsYXI=", "--framer-font-family": '"Jomolhari", "Jomolhari Placeholder", serif', "--framer-font-size": "25px", "--framer-text-color": "var(--extracted-r6o4lv, rgba(30, 50, 99, 0.4))" }, children: "Listen to some of PHRYGIAN's most requested creations" }) }), className: "framer-1vg89db", fonts: ["GF;Jomolhari-regular"], layoutDependency, layoutId: "PhrygianPageBody__nfAY9pKHH", style: { "--extracted-r6o4lv": "rgba(30, 50, 99, 0.4)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, transformTemplate: transformTemplate1, verticalAlignment: "top", withExternalLayout: true, ...addPropertyOverrides2({ yTBvO8Giw: { children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { dir: "auto", style: { "--font-selector": "R0Y7Sm9tb2xoYXJpLXJlZ3VsYXI=", "--framer-font-family": '"Jomolhari", "Jomolhari Placeholder", serif', "--framer-font-size": "25px", "--framer-text-alignment": "center", "--framer-text-color": "var(--extracted-r6o4lv, rgba(30, 50, 99, 0.4))" }, children: "Listen to some of PHRYGIAN's most requested creations" }) }) } }, baseVariant, gestureVariant) }), /* @__PURE__ */ _jsxs4(motion6.div, { className: "framer-yicqq4", layoutDependency, layoutId: "PhrygianPageBody__mmNvWWw_s", style: { backgroundColor: "rgba(153, 238, 255, 0)" }, transformTemplate: transformTemplate1, children: [/* @__PURE__ */ _jsxs4(motion6.div, { className: "framer-1l9dldy", layoutDependency, layoutId: "PhrygianPageBody__YPHkLjExa", style: { backgroundColor: "rgb(214, 200, 182)", borderBottomLeftRadius: 30, borderBottomRightRadius: 30, borderTopLeftRadius: 30, borderTopRightRadius: 30 }, children: [/* @__PURE__ */ _jsx8(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx8(SmartComponentScopedContainer, { className: "framer-knb22l-container", isAuthoredByUser: true, isModuleExternal: true, layoutDependency, layoutId: "PhrygianPageBody__P3BquLHwT-container", nodeId: "P3BquLHwT", rendersWithMotion: true, scopeId: "KpxkTot0f", children: /* @__PURE__ */ _jsx8(Audio, { background: "rgb(242, 232, 220)", borderRadius: 11, bottomLeftRadius: 11, bottomRightRadius: 11, font: {}, gap: 15, height: "100%", id: "P3BquLHwT", isMixedBorderRadius: false, layoutId: "PhrygianPageBody__P3BquLHwT", loop: false, onPlayGlobalPauseOption: "pause", padding: 15, paddingBottom: 15, paddingLeft: 15, paddingPerSide: false, paddingRight: 15, paddingTop: 15, pauseOnExit: true, playing: false, progress: 0, progressColor: "rgb(51, 51, 51)", showPlayPause: true, showTime: true, showTrack: true, srcFile: "https://framerusercontent.com/assets/ufykBmGh0LYsWxo5sFRpBIHiVM.mp3", srcType: "Upload", srcUrl: "https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3", style: { height: "100%", width: "100%" }, topLeftRadius: 11, topRightRadius: 11, trackColor: "rgb(242, 232, 220)", volume: 25, width: "100%", ...addPropertyOverrides2({ yTBvO8Giw: { volume: 100 } }, baseVariant, gestureVariant) }) }) }), /* @__PURE__ */ _jsx8(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { dir: "auto", style: { "--font-selector": "R0Y7Sm9tb2xoYXJpLXJlZ3VsYXI=", "--framer-font-family": '"Jomolhari", "Jomolhari Placeholder", serif', "--framer-font-size": "55px", "--framer-text-color": "var(--extracted-r6o4lv, rgb(30, 50, 99))" }, children: "Cashtruck" }) }), className: "framer-89ath8", fonts: ["GF;Jomolhari-regular"], layoutDependency, layoutId: "PhrygianPageBody__j0aBUdRQI", style: { "--extracted-r6o4lv": "rgb(30, 50, 99)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, transformTemplate: transformTemplate1, verticalAlignment: "top", withExternalLayout: true, ...addPropertyOverrides2({ JONspjW_k: { children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { dir: "auto", style: { "--font-selector": "R0Y7Sm9tb2xoYXJpLXJlZ3VsYXI=", "--framer-font-family": '"Jomolhari", "Jomolhari Placeholder", serif', "--framer-font-size": "41px", "--framer-text-color": "var(--extracted-r6o4lv, rgb(30, 50, 99))" }, children: "Cashtruck" }) }) } }, baseVariant, gestureVariant) }), /* @__PURE__ */ _jsx8(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { dir: "auto", style: { "--font-selector": "R0Y7Sm9tb2xoYXJpLXJlZ3VsYXI=", "--framer-font-family": '"Jomolhari", "Jomolhari Placeholder", serif', "--framer-font-size": "18px", "--framer-text-color": "var(--extracted-r6o4lv, rgb(30, 50, 99))" }, children: "Hoodtrap x Jersey Club" }) }), className: "framer-1g9qvbv", fonts: ["GF;Jomolhari-regular"], layoutDependency, layoutId: "PhrygianPageBody__UevCFg5CD", style: { "--extracted-r6o4lv": "rgb(30, 50, 99)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, transformTemplate: transformTemplate2, verticalAlignment: "top", withExternalLayout: true, ...addPropertyOverrides2({ JONspjW_k: { transformTemplate: transformTemplate1 } }, baseVariant, gestureVariant) }), /* @__PURE__ */ _jsx8(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { dir: "auto", style: { "--font-selector": "R0Y7Sm9tb2xoYXJpLXJlZ3VsYXI=", "--framer-font-family": '"Jomolhari", "Jomolhari Placeholder", serif', "--framer-font-size": "18px", "--framer-text-color": "var(--extracted-r6o4lv, rgba(30, 50, 99, 0.3))" }, children: "Type Beat" }) }), className: "framer-152ewss", fonts: ["GF;Jomolhari-regular"], layoutDependency, layoutId: "PhrygianPageBody__gNkDTZVrF", style: { "--extracted-r6o4lv": "rgba(30, 50, 99, 0.3)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, transformTemplate: transformTemplate1, verticalAlignment: "top", withExternalLayout: true, ...addPropertyOverrides2({ JONspjW_k: { transformTemplate: transformTemplate2 } }, baseVariant, gestureVariant) })] }), /* @__PURE__ */ _jsxs4(motion6.div, { className: "framer-2gwi8h", layoutDependency, layoutId: "PhrygianPageBody__J_8Kvr0Oc", style: { backgroundColor: "rgb(214, 200, 182)", borderBottomLeftRadius: 30, borderBottomRightRadius: 30, borderTopLeftRadius: 30, borderTopRightRadius: 30 }, children: [/* @__PURE__ */ _jsx8(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx8(SmartComponentScopedContainer, { className: "framer-1cbhm20-container", isAuthoredByUser: true, isModuleExternal: true, layoutDependency, layoutId: "PhrygianPageBody__bt4I3P8RK-container", nodeId: "bt4I3P8RK", rendersWithMotion: true, scopeId: "KpxkTot0f", children: /* @__PURE__ */ _jsx8(Audio, { background: "rgb(242, 232, 220)", borderRadius: 11, bottomLeftRadius: 11, bottomRightRadius: 11, font: {}, gap: 15, height: "100%", id: "bt4I3P8RK", isMixedBorderRadius: false, layoutId: "PhrygianPageBody__bt4I3P8RK", loop: false, onPlayGlobalPauseOption: "pause", padding: 15, paddingBottom: 15, paddingLeft: 15, paddingPerSide: false, paddingRight: 15, paddingTop: 15, pauseOnExit: true, playing: false, progress: 0, progressColor: "rgb(51, 51, 51)", showPlayPause: true, showTime: true, showTrack: true, srcFile: "https://framerusercontent.com/assets/cpPpMh300NcAzxknDIVXNWYa0HI.mp3", srcType: "Upload", srcUrl: "https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3", style: { height: "100%", width: "100%" }, topLeftRadius: 11, topRightRadius: 11, trackColor: "rgb(242, 232, 220)", volume: 25, width: "100%", ...addPropertyOverrides2({ yTBvO8Giw: { volume: 100 } }, baseVariant, gestureVariant) }) }) }), /* @__PURE__ */ _jsx8(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { dir: "auto", style: { "--font-selector": "R0Y7Sm9tb2xoYXJpLXJlZ3VsYXI=", "--framer-font-family": '"Jomolhari", "Jomolhari Placeholder", serif', "--framer-font-size": "55px", "--framer-text-color": "var(--extracted-r6o4lv, rgb(30, 50, 99))" }, children: "Maldici\xF3n" }) }), className: "framer-1ko9mv2", fonts: ["GF;Jomolhari-regular"], layoutDependency, layoutId: "PhrygianPageBody__jxJcMiWkw", style: { "--extracted-r6o4lv": "rgb(30, 50, 99)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, transformTemplate: transformTemplate1, verticalAlignment: "top", withExternalLayout: true, ...addPropertyOverrides2({ JONspjW_k: { children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { dir: "auto", style: { "--font-selector": "R0Y7Sm9tb2xoYXJpLXJlZ3VsYXI=", "--framer-font-family": '"Jomolhari", "Jomolhari Placeholder", serif', "--framer-font-size": "41px", "--framer-text-color": "var(--extracted-r6o4lv, rgb(30, 50, 99))" }, children: "Maldici\xF3n" }) }) } }, baseVariant, gestureVariant) }), /* @__PURE__ */ _jsx8(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { dir: "auto", style: { "--font-selector": "R0Y7Sm9tb2xoYXJpLXJlZ3VsYXI=", "--framer-font-family": '"Jomolhari", "Jomolhari Placeholder", serif', "--framer-font-size": "18px", "--framer-text-color": "var(--extracted-r6o4lv, rgb(30, 50, 99))" }, children: "Experimental Flamenco" }) }), className: "framer-12ewnxu", fonts: ["GF;Jomolhari-regular"], layoutDependency, layoutId: "PhrygianPageBody__PNelJygx8", style: { "--extracted-r6o4lv": "rgb(30, 50, 99)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, transformTemplate: transformTemplate2, verticalAlignment: "top", withExternalLayout: true, ...addPropertyOverrides2({ JONspjW_k: { transformTemplate: transformTemplate1 } }, baseVariant, gestureVariant) }), /* @__PURE__ */ _jsx8(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { dir: "auto", style: { "--font-selector": "R0Y7Sm9tb2xoYXJpLXJlZ3VsYXI=", "--framer-font-family": '"Jomolhari", "Jomolhari Placeholder", serif', "--framer-font-size": "18px", "--framer-text-color": "var(--extracted-r6o4lv, rgba(30, 50, 99, 0.3))" }, children: "Type Beat" }) }), className: "framer-165qac6", fonts: ["GF;Jomolhari-regular"], layoutDependency, layoutId: "PhrygianPageBody__uQVcxhKPT", style: { "--extracted-r6o4lv": "rgba(30, 50, 99, 0.3)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, transformTemplate: transformTemplate1, verticalAlignment: "top", withExternalLayout: true, ...addPropertyOverrides2({ JONspjW_k: { transformTemplate: transformTemplate2 } }, baseVariant, gestureVariant) })] }), /* @__PURE__ */ _jsxs4(motion6.div, { className: "framer-1elovd9", layoutDependency, layoutId: "PhrygianPageBody__zSO0RzPXH", style: { backgroundColor: "rgb(214, 200, 182)", borderBottomLeftRadius: 30, borderBottomRightRadius: 30, borderTopLeftRadius: 30, borderTopRightRadius: 30 }, children: [/* @__PURE__ */ _jsx8(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx8(SmartComponentScopedContainer, { className: "framer-1mv40vl-container", isAuthoredByUser: true, isModuleExternal: true, layoutDependency, layoutId: "PhrygianPageBody__r4csP039x-container", nodeId: "r4csP039x", rendersWithMotion: true, scopeId: "KpxkTot0f", children: /* @__PURE__ */ _jsx8(Audio, { background: "rgb(242, 232, 220)", borderRadius: 11, bottomLeftRadius: 11, bottomRightRadius: 11, font: {}, gap: 15, height: "100%", id: "r4csP039x", isMixedBorderRadius: false, layoutId: "PhrygianPageBody__r4csP039x", loop: false, onPlayGlobalPauseOption: "pause", padding: 15, paddingBottom: 15, paddingLeft: 15, paddingPerSide: false, paddingRight: 15, paddingTop: 15, pauseOnExit: true, playing: false, progress: 0, progressColor: "rgb(51, 51, 51)", showPlayPause: true, showTime: true, showTrack: true, srcFile: "https://framerusercontent.com/assets/lc3DALeKCZ5e1PcnOOPGwis.mp3", srcType: "Upload", srcUrl: "https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3", style: { height: "100%", width: "100%" }, topLeftRadius: 11, topRightRadius: 11, trackColor: "rgb(242, 232, 220)", volume: 25, width: "100%", ...addPropertyOverrides2({ yTBvO8Giw: { volume: 100 } }, baseVariant, gestureVariant) }) }) }), /* @__PURE__ */ _jsx8(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { dir: "auto", style: { "--font-selector": "R0Y7Sm9tb2xoYXJpLXJlZ3VsYXI=", "--framer-font-family": '"Jomolhari", "Jomolhari Placeholder", serif', "--framer-font-size": "55px", "--framer-text-color": "var(--extracted-r6o4lv, rgb(30, 50, 99))" }, children: "Gaslight" }) }), className: "framer-kg4vp0", fonts: ["GF;Jomolhari-regular"], layoutDependency, layoutId: "PhrygianPageBody__YqfyBDl6n", style: { "--extracted-r6o4lv": "rgb(30, 50, 99)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, transformTemplate: transformTemplate1, verticalAlignment: "top", withExternalLayout: true, ...addPropertyOverrides2({ JONspjW_k: { children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { dir: "auto", style: { "--font-selector": "R0Y7Sm9tb2xoYXJpLXJlZ3VsYXI=", "--framer-font-family": '"Jomolhari", "Jomolhari Placeholder", serif', "--framer-font-size": "41px", "--framer-text-color": "var(--extracted-r6o4lv, rgb(30, 50, 99))" }, children: "Gaslight" }) }) } }, baseVariant, gestureVariant) }), /* @__PURE__ */ _jsx8(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { dir: "auto", style: { "--font-selector": "R0Y7Sm9tb2xoYXJpLXJlZ3VsYXI=", "--framer-font-family": '"Jomolhari", "Jomolhari Placeholder", serif', "--framer-font-size": "18px", "--framer-text-color": "var(--extracted-r6o4lv, rgb(30, 50, 99))" }, children: "Sexy Drill x Jersey Club" }) }), className: "framer-1u0adwt", fonts: ["GF;Jomolhari-regular"], layoutDependency, layoutId: "PhrygianPageBody__rNMvNGyJM", style: { "--extracted-r6o4lv": "rgb(30, 50, 99)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, transformTemplate: transformTemplate2, verticalAlignment: "top", withExternalLayout: true, ...addPropertyOverrides2({ JONspjW_k: { transformTemplate: transformTemplate1 } }, baseVariant, gestureVariant) }), /* @__PURE__ */ _jsx8(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx8(React6.Fragment, { children: /* @__PURE__ */ _jsx8(motion6.p, { dir: "auto", style: { "--font-selector": "R0Y7Sm9tb2xoYXJpLXJlZ3VsYXI=", "--framer-font-family": '"Jomolhari", "Jomolhari Placeholder", serif', "--framer-font-size": "18px", "--framer-text-color": "var(--extracted-r6o4lv, rgba(30, 50, 99, 0.3))" }, children: "Type Beat" }) }), className: "framer-1tfc5vp", fonts: ["GF;Jomolhari-regular"], layoutDependency, layoutId: "PhrygianPageBody__MxQ16tFCd", style: { "--extracted-r6o4lv": "rgba(30, 50, 99, 0.3)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, transformTemplate: transformTemplate1, verticalAlignment: "top", withExternalLayout: true, ...addPropertyOverrides2({ JONspjW_k: { transformTemplate: transformTemplate2 } }, baseVariant, gestureVariant) })] })] })] })] }) }) }) });
});
var css6 = [".framer-LNjBr.framer-1ap7r6h, .framer-LNjBr .framer-1ap7r6h { display: block; }", ".framer-LNjBr.framer-1fqregj { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }", ".framer-LNjBr .framer-1m5ue0i { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }", ".framer-LNjBr .framer-99yqa1 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; max-width: 1520px; overflow: hidden; padding: 0px; position: relative; width: 100%; z-index: 4; }", ".framer-LNjBr .framer-4flc84 { flex: none; height: 0px; left: 0px; overflow: hidden; position: absolute; right: 0px; top: 0px; z-index: 1; }", ".framer-LNjBr .framer-1a4351n { flex: none; height: 0px; left: 0px; overflow: hidden; position: absolute; right: 0px; top: 220px; z-index: 1; }", ".framer-LNjBr .framer-1aekg1w { align-content: flex-end; align-items: flex-end; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: flex-start; max-width: 1520px; overflow: hidden; padding: 0px 40px 0px 40px; position: relative; width: 1px; z-index: 2; }", ".framer-LNjBr .framer-1qyyoge { flex: none; height: 854px; overflow: visible; position: relative; width: 100%; }", ".framer-LNjBr .framer-rbsihn { bottom: -3px; flex: none; left: -256px; overflow: hidden; position: absolute; right: -300px; top: 0px; z-index: 1; }", ".framer-LNjBr .framer-56ethf { flex: none; height: 860px; left: 0px; overflow: var(--overflow-clip-fallback, clip); position: absolute; right: 0px; top: 0px; z-index: 1; }", ".framer-LNjBr .framer-13pgo3t { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: flex-start; left: 50%; overflow: hidden; padding: 0px; position: absolute; top: 0px; width: 1120px; }", ".framer-LNjBr .framer-1fj29yo { flex: 1 0 0px; height: 1px; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 1px; }", ".framer-LNjBr .framer-82n5ms { bottom: 0px; flex: none; overflow: var(--overflow-clip-fallback, clip); position: absolute; right: 0px; top: 0px; width: 107px; }", ".framer-LNjBr .framer-aeo4bz { bottom: 0px; flex: none; height: 287px; overflow: visible; position: absolute; right: -4px; width: 111px; }", ".framer-LNjBr .framer-1wxvkb { flex: none; height: 287px; left: 0px; overflow: visible; position: absolute; top: 0px; width: 111px; }", ".framer-LNjBr .framer-8emb0j { flex: none; height: 287px; overflow: visible; position: absolute; right: -4px; top: calc(50.00000000000002% - 287px / 2); width: 111px; }", ".framer-LNjBr .framer-1bn3x53 { bottom: 0px; flex: none; left: 0px; overflow: var(--overflow-clip-fallback, clip); position: absolute; top: 0px; width: 111px; }", ".framer-LNjBr .framer-1mdl8m2 { flex: none; height: 287px; left: 0px; overflow: visible; position: absolute; right: 0px; top: calc(50.00000000000002% - 287px / 2); }", ".framer-LNjBr .framer-1u0ozgm { bottom: 1px; flex: none; height: 287px; left: 0px; overflow: visible; position: absolute; right: 0px; }", ".framer-LNjBr .framer-1mu2xpo { flex: none; height: 287px; left: 0px; overflow: visible; position: absolute; right: 0px; top: 0px; }", ".framer-LNjBr .framer-16if5z1 { flex: none; height: auto; position: absolute; right: 90px; top: 236px; white-space: pre-wrap; width: 90%; word-break: break-word; word-wrap: break-word; }", ".framer-LNjBr .framer-79o9mp { flex: none; height: auto; position: absolute; right: 90px; top: 420px; white-space: pre-wrap; width: 90%; word-break: break-word; word-wrap: break-word; }", ".framer-LNjBr .framer-5hkv7t { flex: none; height: 587px; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 100%; }", ".framer-LNjBr .framer-lrlhmp { display: grid; flex: none; gap: 0px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(3, minmax(1px, 1fr)); grid-template-rows: repeat(1, minmax(0, 1fr)); height: min-content; justify-content: center; left: 50%; overflow: hidden; padding: 0px; position: absolute; top: 50%; width: 1120px; }", ".framer-LNjBr .framer-k8859i-container { align-self: start; flex: none; height: auto; justify-self: start; position: relative; width: 100%; }", ".framer-LNjBr .framer-1t35ttg { align-content: flex-start; align-items: flex-start; align-self: start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; grid-column: span 2; height: min-content; justify-content: flex-start; justify-self: start; max-width: 958px; overflow: hidden; padding: 0px 40px 0px 0px; position: relative; width: 100%; }", ".framer-LNjBr .framer-18mdvrb-container { flex: none; height: auto; position: relative; width: 100%; }", ".framer-LNjBr .framer-vaeshg { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 60%; word-break: break-word; word-wrap: break-word; }", ".framer-LNjBr .framer-zyc4uj-container, .framer-LNjBr .framer-n86j44-container { bottom: 0px; flex: none; height: auto; left: 50%; position: absolute; width: auto; }", ".framer-LNjBr .framer-4281ob { flex: none; height: 780px; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 100%; }", ".framer-LNjBr .framer-1frnfur { flex: none; height: auto; left: 50%; position: absolute; top: 89px; white-space: pre; width: auto; }", ".framer-LNjBr .framer-1vlptaz { flex: none; height: 140px; left: calc(49.58333333333336% - 741px / 2); position: absolute; top: 278px; white-space: pre-wrap; width: 741px; word-break: break-word; word-wrap: break-word; }", ".framer-LNjBr .framer-10knxah { bottom: 235px; flex: none; height: 53px; left: 277px; overflow: var(--overflow-clip-fallback, clip); position: absolute; text-decoration: none; width: 148px; will-change: var(--framer-will-change-effect-override, transform); }", ".framer-LNjBr .framer-hkxs0p, .framer-LNjBr .framer-13der05, .framer-LNjBr .framer-17h5uir, .framer-LNjBr .framer-1hompu8 { flex: none; height: auto; left: 50%; position: absolute; top: 51%; white-space: pre; width: auto; }", ".framer-LNjBr .framer-u8he4x { bottom: 235px; flex: none; height: 53px; left: 443px; overflow: var(--overflow-clip-fallback, clip); position: absolute; text-decoration: none; width: 154px; will-change: var(--framer-will-change-effect-override, transform); }", ".framer-LNjBr .framer-1wey6qn { bottom: 235px; flex: none; height: 53px; left: 615px; overflow: var(--overflow-clip-fallback, clip); position: absolute; text-decoration: none; width: 133px; will-change: var(--framer-will-change-effect-override, transform); }", ".framer-LNjBr .framer-koewz4 { bottom: 235px; flex: none; height: 53px; left: 766px; overflow: var(--overflow-clip-fallback, clip); position: absolute; text-decoration: none; width: 146px; will-change: var(--framer-will-change-effect-override, transform); }", ".framer-LNjBr .framer-1sak8w { flex: none; height: 1456px; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 100%; }", ".framer-LNjBr .framer-1n1j6g4 { aspect-ratio: 6.423529411764706 / 1; flex: none; height: auto; left: -2px; overflow: visible; position: absolute; right: -3px; top: 3px; }", ".framer-LNjBr .framer-lplct { flex: none; height: auto; left: 50%; position: absolute; top: 363px; white-space: pre; width: auto; }", ".framer-LNjBr .framer-1vg89db { flex: none; height: auto; left: 50%; position: absolute; top: 488px; white-space: pre; width: auto; }", ".framer-LNjBr .framer-yicqq4 { align-content: center; align-items: center; bottom: 416px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: center; left: 50%; overflow: var(--overflow-clip-fallback, clip); padding: 792px 0px 792px 0px; position: absolute; width: 100%; }", ".framer-LNjBr .framer-1l9dldy, .framer-LNjBr .framer-2gwi8h, .framer-LNjBr .framer-1elovd9 { flex: none; height: 398px; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 369px; will-change: var(--framer-will-change-override, transform); }", ".framer-LNjBr .framer-knb22l-container, .framer-LNjBr .framer-1cbhm20-container { bottom: 19px; flex: none; height: 62px; left: calc(50.13550135501357% - 333px / 2); position: absolute; width: 333px; }", ".framer-LNjBr .framer-89ath8 { flex: none; height: auto; left: 50%; position: absolute; top: 44px; white-space: pre; width: auto; }", ".framer-LNjBr .framer-1g9qvbv, .framer-LNjBr .framer-1u0adwt { flex: none; height: auto; left: 50%; position: absolute; top: 49%; white-space: pre; width: auto; }", ".framer-LNjBr .framer-152ewss { bottom: 168px; flex: none; height: auto; left: 50%; position: absolute; white-space: pre; width: auto; }", ".framer-LNjBr .framer-1ko9mv2 { flex: none; height: auto; left: 53%; position: absolute; top: 44px; white-space: pre; width: auto; }", ".framer-LNjBr .framer-12ewnxu { flex: none; height: auto; left: 52%; position: absolute; top: 49%; white-space: pre; width: auto; }", ".framer-LNjBr .framer-165qac6 { bottom: 168px; flex: none; height: auto; left: 52%; position: absolute; white-space: pre; width: auto; }", ".framer-LNjBr .framer-1mv40vl-container { bottom: 20px; flex: none; height: 61px; left: calc(50.13550135501357% - 333px / 2); position: absolute; width: 333px; }", ".framer-LNjBr .framer-kg4vp0 { flex: none; height: auto; left: 50%; position: absolute; top: 45px; white-space: pre; width: auto; }", ".framer-LNjBr .framer-1tfc5vp { bottom: 167px; flex: none; height: auto; left: 50%; position: absolute; white-space: pre; width: auto; }", ".framer-LNjBr.framer-v-1avf7z2.framer-1fqregj { width: 100%; }", ".framer-LNjBr.framer-v-1avf7z2 .framer-1aekg1w { height: 792px; padding: 0px 24px 0px 24px; }", ".framer-LNjBr.framer-v-1avf7z2 .framer-1qyyoge { align-content: center; align-items: center; bottom: -1px; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: unset; justify-content: center; left: calc(50.00000000000002% - 823px / 2); padding: 0px; position: absolute; top: 0px; width: 823px; z-index: 1; }", ".framer-LNjBr.framer-v-1avf7z2 .framer-rbsihn { bottom: unset; height: 793px; left: unset; position: relative; right: unset; top: unset; width: 810px; }", ".framer-LNjBr.framer-v-1avf7z2 .framer-56ethf { height: 793px; }", ".framer-LNjBr.framer-v-1avf7z2 .framer-16if5z1 { right: 39px; top: 240px; width: 90%; }", ".framer-LNjBr.framer-v-1avf7z2 .framer-79o9mp { right: 39px; top: 352px; width: 90%; }", ".framer-LNjBr.framer-v-1avf7z2 .framer-lrlhmp { grid-template-columns: repeat(4, minmax(1px, 1fr)); left: 50%; top: 50%; width: 742px; }", ".framer-LNjBr.framer-v-1avf7z2 .framer-1t35ttg { gap: 48px; grid-column: span 3; padding: 0px; }", ".framer-LNjBr.framer-v-1avf7z2 .framer-vaeshg { width: 72%; }", ".framer-LNjBr.framer-v-1avf7z2 .framer-4281ob { height: 731px; }", ".framer-LNjBr.framer-v-1avf7z2 .framer-1vlptaz { left: calc(49.5061728395062% - 741px / 2); top: 253px; }", ".framer-LNjBr.framer-v-1avf7z2 .framer-10knxah { bottom: 263px; left: 97px; }", ".framer-LNjBr.framer-v-1avf7z2 .framer-u8he4x { bottom: 263px; left: 263px; }", ".framer-LNjBr.framer-v-1avf7z2 .framer-1wey6qn { bottom: 263px; left: 435px; }", ".framer-LNjBr.framer-v-1avf7z2 .framer-koewz4 { bottom: 263px; left: 586px; }", ".framer-LNjBr.framer-v-1avf7z2 .framer-1sak8w { height: 1374px; }", ".framer-LNjBr.framer-v-1avf7z2 .framer-1n1j6g4 { right: -2px; top: 0px; }", ".framer-LNjBr.framer-v-1avf7z2 .framer-lplct { left: 50%; top: 186px; }", ".framer-LNjBr.framer-v-1avf7z2 .framer-1vg89db { left: 50%; top: 311px; }", ".framer-LNjBr.framer-v-1avf7z2 .framer-1l9dldy, .framer-LNjBr.framer-v-1avf7z2 .framer-2gwi8h, .framer-LNjBr.framer-v-1avf7z2 .framer-1elovd9 { height: 394px; width: 243px; }", ".framer-LNjBr.framer-v-1avf7z2 .framer-knb22l-container, .framer-LNjBr.framer-v-1avf7z2 .framer-1cbhm20-container, .framer-LNjBr.framer-v-1avf7z2 .framer-1mv40vl-container { left: calc(50.205761316872454% - 213px / 2); width: 213px; }", ".framer-LNjBr.framer-v-1avf7z2 .framer-1g9qvbv { left: 50%; top: 144px; }", ".framer-LNjBr.framer-v-1avf7z2 .framer-152ewss, .framer-LNjBr.framer-v-1avf7z2 .framer-1tfc5vp { bottom: unset; left: 51%; top: 54%; }", ".framer-LNjBr.framer-v-1avf7z2 .framer-12ewnxu { left: 52%; top: 144px; }", ".framer-LNjBr.framer-v-1avf7z2 .framer-165qac6 { bottom: unset; left: 52%; top: 54%; }", ".framer-LNjBr.framer-v-1avf7z2 .framer-1u0adwt { left: 51%; top: 145px; }", ".framer-LNjBr.framer-v-152youf.framer-1fqregj { width: 100%; }", ".framer-LNjBr.framer-v-152youf .framer-1a4351n { height: 55px; right: 11px; top: 105px; }", ".framer-LNjBr.framer-v-152youf .framer-1aekg1w { gap: 48px; min-height: 760px; padding: 240px 16px 414px 16px; }", ".framer-LNjBr.framer-v-152youf .framer-1qyyoge { height: 738px; position: absolute; right: 0px; top: -7px; width: 390px; z-index: 1; }", ".framer-LNjBr.framer-v-152youf .framer-rbsihn { bottom: -1px; left: -6px; right: -20px; }", ".framer-LNjBr.framer-v-152youf .framer-56ethf { height: 698px; top: calc(46.05263157894739% - 698px / 2); }", ".framer-LNjBr.framer-v-152youf .framer-13pgo3t { min-height: 1px; }", ".framer-LNjBr.framer-v-152youf .framer-16if5z1 { right: 19px; top: 249px; width: 90%; }", ".framer-LNjBr.framer-v-152youf .framer-79o9mp { right: 19px; top: 318px; width: 90%; }", ".framer-LNjBr.framer-v-152youf .framer-lrlhmp { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 48px; justify-content: flex-start; left: 51%; top: 50%; width: 326px; }", ".framer-LNjBr.framer-v-152youf .framer-k8859i-container { align-self: unset; width: auto; }", ".framer-LNjBr.framer-v-152youf .framer-1t35ttg { align-self: unset; gap: 48px; padding: 0px; }", ".framer-LNjBr.framer-v-152youf .framer-vaeshg { width: 80%; }", ".framer-LNjBr.framer-v-152youf .framer-4281ob { height: 830px; }", ".framer-LNjBr.framer-v-152youf .framer-1frnfur { left: 49%; top: 39px; }", ".framer-LNjBr.framer-v-152youf .framer-1vlptaz { left: calc(49.48717948717951% - 333px / 2); top: 156px; width: 333px; }", ".framer-LNjBr.framer-v-152youf .framer-10knxah { bottom: unset; left: calc(48.97435897435899% - 148px / 2); top: calc(50.602409638554235% - 53px / 2); }", ".framer-LNjBr.framer-v-152youf .framer-u8he4x { bottom: 303px; left: calc(48.97435897435899% - 154px / 2); }", ".framer-LNjBr.framer-v-152youf .framer-1wey6qn { bottom: 223px; left: calc(48.97435897435899% - 133px / 2); }", ".framer-LNjBr.framer-v-152youf .framer-koewz4 { bottom: 143px; left: 119px; }", ".framer-LNjBr.framer-v-152youf .framer-1sak8w { height: 2079px; }", ".framer-LNjBr.framer-v-152youf .framer-1n1j6g4 { left: -1px; right: -1px; top: 0px; }", ".framer-LNjBr.framer-v-152youf .framer-lplct { left: 50%; top: 136px; }", ".framer-LNjBr.framer-v-152youf .framer-1vg89db { left: 51%; top: 241px; white-space: pre-wrap; width: 341px; word-break: break-word; word-wrap: break-word; }", ".framer-LNjBr.framer-v-152youf .framer-yicqq4 { bottom: 88px; min-height: 417px; padding: 792px 0px 792px 0px; }", ".framer-LNjBr.framer-v-152youf .framer-1l9dldy { left: calc(50.25641025641028% - 353px / 2); position: absolute; top: 13px; width: 353px; z-index: 1; }", ".framer-LNjBr.framer-v-152youf .framer-knb22l-container, .framer-LNjBr.framer-v-152youf .framer-1cbhm20-container, .framer-LNjBr.framer-v-152youf .framer-1mv40vl-container { left: calc(50.13550135501357% - 319px / 2); width: 319px; }", ".framer-LNjBr.framer-v-152youf .framer-89ath8 { left: 50%; top: 46px; }", ".framer-LNjBr.framer-v-152youf .framer-2gwi8h { left: calc(50.00000000000002% - 353px / 2); position: absolute; top: 426px; width: 353px; z-index: 1; }", ".framer-LNjBr.framer-v-152youf .framer-1ko9mv2 { left: 50%; top: 52px; }", ".framer-LNjBr.framer-v-152youf .framer-1elovd9 { bottom: 347px; left: calc(50.00000000000002% - 353px / 2); position: absolute; width: 353px; z-index: 1; }", ".framer-LNjBr.framer-v-152youf .framer-kg4vp0 { left: 50%; top: 47px; }", ...css2, '.framer-LNjBr[data-border="true"]::after, .framer-LNjBr [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }'];
var FramerKpxkTot0f = withCSS7(Component4, css6, "framer-LNjBr");
var KpxkTot0f_default = FramerKpxkTot0f;
FramerKpxkTot0f.displayName = "Phrygian Page Body";
FramerKpxkTot0f.defaultProps = { height: 200, width: 1200 };
addPropertyControls8(FramerKpxkTot0f, { variant: { options: ["SDnCDDscB", "JONspjW_k", "yTBvO8Giw"], optionTitles: ["Desktop", "Tablet", "Phone"], title: "Variant", type: ControlType11.Enum } });
addFonts2(FramerKpxkTot0f, [{ explicitInter: true, fonts: [{ cssFamilyName: "Jomolhari", source: "google", style: "normal", uiFamilyName: "Jomolhari", url: "https://fonts.gstatic.com/s/jomolhari/v21/EvONzA1M1Iw_CBd2hsQCElIZKq5INg.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2", weight: "400" }] }, ...TagFonts, ...TextRevealFonts, ...SmoothScrollFonts, ...AudioFonts, ...getFontsFromSharedStyle2(fonts)], { supportsExplicitInterCodegen: true });
FramerKpxkTot0f.loader = { load: (props, context) => {
  const locale = context.locale;
  return Promise.allSettled([forwardLoader(g7J7gu_d_default, {}, context)]);
} };
var __FramerMetadata__ = { "exports": { "default": { "type": "reactComponent", "name": "FramerKpxkTot0f", "slots": [], "annotations": { "framerContractVersion": "1", "framerIntrinsicHeight": "200", "framerImmutableVariables": "true", "framerIntrinsicWidth": "1200", "framerDisplayContentsDiv": "false", "framerAutoSizeImages": "true", "framerCanvasComponentVariantDetails": '{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"JONspjW_k":{"layout":["fixed","auto"]},"yTBvO8Giw":{"layout":["fixed","auto"]}}}', "framerComponentViewportWidth": "true", "framerColorSyntax": "true" } }, "Props": { "type": "tsType", "annotations": { "framerContractVersion": "1" } }, "__FramerMetadata__": { "type": "variable" } } };
export {
  __FramerMetadata__,
  KpxkTot0f_default as default
};
