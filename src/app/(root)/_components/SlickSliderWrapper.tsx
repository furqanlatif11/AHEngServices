"use client";

import React, { forwardRef, useImperativeHandle, useRef } from "react";
import Slider, { Settings } from "react-slick";

interface SlickSliderWrapperProps {
  settings: Settings;
  children: React.ReactNode;
}

// Create a forwardRef component to expose the Slick instance
const SlickSliderWrapper = forwardRef<Slider, SlickSliderWrapperProps>(
  ({ settings, children }, ref) => {
    const sliderRef = useRef<Slider>(null);

    useImperativeHandle(ref, () => sliderRef.current as Slider);

    return (
      <Slider ref={sliderRef} {...settings}>
        {children}
      </Slider>
    );
  }
);

SlickSliderWrapper.displayName = "SlickSliderWrapper";
export default SlickSliderWrapper;
