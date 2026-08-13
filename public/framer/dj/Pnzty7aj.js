var __dai_window=typeof window!=="undefined"?window:undefined;var __dai_navigator=typeof __dai_window!=="undefined"?navigator:undefined;

// http-url:https://framerusercontent.com/modules/htoQlJZxlvFLr2f66pjZ/38yn9AeDvAX6xzGRQadr/pnZtY_7Aj.js
import { jsx as _jsx } from "react/jsx-runtime";
import { addPropertyControls, ControlType, cx, motion, withCSS } from "./_framer-runtime.js";
import * as React from "react";
import { forwardRef as forwardRef2 } from "react";
var mask = `url('data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 19.5 2.25 L 19.5 12.75 C 19.5 13.993 18.493 15 17.25 15 L 2.25 15 C 1.007 15 0 13.993 0 12.75 L 0 2.25 M 19.5 2.25 C 19.5 1.007 18.493 0 17.25 0 L 2.25 0 C 1.007 0 0 1.007 0 2.25 M 19.5 2.25 L 19.5 2.493 C 19.5 3.274 19.095 3.999 18.429 4.409 L 10.929 9.024 C 10.206 9.469 9.294 9.469 8.571 9.024 L 1.071 4.409 C 0.405 3.999 0 3.274 0 2.493 L 0 2.25" fill="transparent" height="15px" id="y4GAn1c_W" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" stroke="var(--szd5nr, black)" transform="translate(2.25 4.5)" width="19.5px"/></svg>') alpha no-repeat center / auto var(--framer-icon-mask-mode, add), var(--framer-icon-mask, none)`;
var SVG = /* @__PURE__ */ forwardRef2((props, ref) => {
  const { animated, layoutId, children, ...rest } = props;
  return animated ? /* @__PURE__ */ _jsx(motion.div, { ...rest, layoutId, ref }) : /* @__PURE__ */ _jsx("div", { ...rest, ref });
});
var getProps = ({ height, id, stroke, width, ...props }) => {
  return { ...props, YmfIrZ3Ez: stroke ?? props.YmfIrZ3Ez ?? "rgb(0, 0, 0)" };
};
var Component = /* @__PURE__ */ React.forwardRef(function(props, ref) {
  const { style, className, layoutId, variant, YmfIrZ3Ez, ...restProps } = getProps(props);
  return /* @__PURE__ */ _jsx(SVG, { ...restProps, className: cx("framer-yracI", className), layoutId, ref, style: { "--szd5nr": YmfIrZ3Ez, ...style } });
});
var css = [`.framer-yracI { -webkit-mask: ${mask}; aspect-ratio: 1; background-color: var(--szd5nr); mask: ${mask}; width: 24px; }`];
var Icon = withCSS(Component, css, "framer-yracI");
Icon.displayName = "Envelope";
var pnZtY_7Aj_default = Icon;
addPropertyControls(Icon, { YmfIrZ3Ez: { defaultValue: "rgb(0, 0, 0)", hidden: false, title: "Stroke", type: ControlType.Color } });
var __FramerMetadata__ = { "exports": { "default": { "type": "reactComponent", "name": "Icon", "slots": [], "annotations": { "framerIntrinsicWidth": "24", "framerContractVersion": "1", "framerVariables": '{"YmfIrZ3Ez":"stroke"}', "framerDisableUnlink": "true", "framerIntrinsicHeight": "24", "framerSupportedLayoutHeight": "any-prefer-fixed", "framerVector": '{"name":"Envelope","color":{"type":"variable","value":"szd5nr"},"set":{"localId":"vectorSet/kNBkgkDkJ","id":"kNBkgkDkJ","moduleId":"DyJDRQD0f0RPOu0ZYoEG"}}', "framerImmutableVariables": "true", "framerSupportedLayoutWidth": "any-prefer-fixed" } }, "__FramerMetadata__": { "type": "variable" } } };
export {
  __FramerMetadata__,
  pnZtY_7Aj_default as default
};
