// components/SlickSliderWrapper.tsx
"use client";
import React, { forwardRef, useImperativeHandle, useRef } from "react";
import Slider, { Settings } from "react-slick";

type Props = {
  settings: Settings;
  children: React.ReactNode;
};

const SlickSliderWrapper = forwardRef((props: Props, ref) => {
  const internalRef = useRef<any>(null);

  useImperativeHandle(ref, () => internalRef.current);

  return <Slider {...props.settings} ref={internalRef}>{props.children}</Slider>;
});

SlickSliderWrapper.displayName = "SlickSliderWrapper";
export default SlickSliderWrapper;
