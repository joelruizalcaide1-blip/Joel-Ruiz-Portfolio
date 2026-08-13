var __dai_window=typeof window!=="undefined"?window:undefined;var __dai_navigator=typeof __dai_window!=="undefined"?navigator:undefined;

// http-url:https://framerusercontent.com/modules/20NBYhBUbuESvZodTX7w/cySp6j3Lsq2oBLYVQki3/IR15KhkfN.js
import { jsx as _jsx } from "react/jsx-runtime";
import { addPropertyControls, ControlType, cx, motion, withCSS } from "./_framer-runtime.js";
import * as React from "react";
import { forwardRef as forwardRef2 } from "react";
var mask = `url('data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 6 9.75 L 8.25 12 L 12 6.75 M 18 9 C 18 10.268 17.37 11.389 16.407 12.068 C 16.608 13.229 16.26 14.467 15.364 15.364 C 14.467 16.261 13.229 16.608 12.068 16.407 C 11.389 17.37 10.268 18 9 18 C 7.732 18 6.611 17.37 5.932 16.407 C 4.771 16.609 3.533 16.261 2.636 15.364 C 1.739 14.467 1.391 13.229 1.593 12.068 C 0.629 11.389 0 10.268 0 9 C 0 7.732 0.629 6.611 1.593 5.932 C 1.391 4.771 1.739 3.533 2.636 2.636 C 3.533 1.739 4.771 1.392 5.932 1.593 C 6.611 0.63 7.732 0 9 0 C 10.268 0 11.389 0.63 12.068 1.593 C 13.229 1.391 14.467 1.739 15.364 2.636 C 16.261 3.533 16.609 4.771 16.407 5.932 C 17.371 6.611 18 7.732 18 9 Z" fill="transparent" height="18px" id="pJGN_aTc7" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" stroke="var(--szd5nr, black)" transform="translate(3 3)" width="18px"/></svg>') alpha no-repeat center / auto var(--framer-icon-mask-mode, add), var(--framer-icon-mask, none)`;
var SVG = /* @__PURE__ */ forwardRef2((props, ref) => {
  const { animated, layoutId, children, ...rest } = props;
  return animated ? /* @__PURE__ */ _jsx(motion.div, { ...rest, layoutId, ref }) : /* @__PURE__ */ _jsx("div", { ...rest, ref });
});
var getProps = ({ height, id, stroke, width, ...props }) => {
  return { ...props, YmfIrZ3Ez: stroke ?? props.YmfIrZ3Ez ?? "rgb(0, 0, 0)" };
};
var Component = /* @__PURE__ */ React.forwardRef(function(props, ref) {
  const { style, className, layoutId, variant, YmfIrZ3Ez, ...restProps } = getProps(props);
  return /* @__PURE__ */ _jsx(SVG, { ...restProps, className: cx("framer-KsDet", className), layoutId, ref, style: { "--szd5nr": YmfIrZ3Ez, ...style } });
});
var css = [`.framer-KsDet { -webkit-mask: ${mask}; aspect-ratio: 1; background-color: var(--szd5nr); mask: ${mask}; width: 24px; }`];
var Icon = withCSS(Component, css, "framer-KsDet");
Icon.displayName = "Check Badge";
var IR15KhkfN_default = Icon;
addPropertyControls(Icon, { YmfIrZ3Ez: { defaultValue: "rgb(0, 0, 0)", hidden: false, title: "Stroke", type: ControlType.Color } });
var __FramerMetadata__ = { "exports": { "default": { "type": "reactComponent", "name": "Icon", "slots": [], "annotations": { "framerIntrinsicHeight": "24", "framerVector": '{"name":"Check Badge","color":{"type":"variable","value":"szd5nr"},"set":{"localId":"vectorSet/kNBkgkDkJ","id":"kNBkgkDkJ","moduleId":"DyJDRQD0f0RPOu0ZYoEG"}}', "framerImmutableVariables": "true", "framerIntrinsicWidth": "24", "framerVariables": '{"YmfIrZ3Ez":"stroke"}', "framerContractVersion": "1", "framerSupportedLayoutHeight": "any-prefer-fixed", "framerSupportedLayoutWidth": "any-prefer-fixed", "framerDisableUnlink": "true" } }, "__FramerMetadata__": { "type": "variable" } } };
export {
  __FramerMetadata__,
  IR15KhkfN_default as default
};
