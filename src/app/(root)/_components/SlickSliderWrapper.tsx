// components/SlickSliderWrapper.tsx
"use client";

import React, { forwardRef } from "react";
import dynamic from "next/dynamic";
import type { Settings } from "react-slick";
import type Slider from "react-slick";

// Dynamically import Slider
const DynamicSlider = dynamic(() => import("react-slick"), { ssr: false });

// Forward ref and extend props properly
const SlickSliderWrapper = forwardRef<Slider, Settings & { children: React.ReactNode }>(
  (props, ref) => {
    // We must cast the dynamic component to accept ref
    const SliderWithAny = DynamicSlider as unknown as React.ForwardRefExoticComponent<
      React.PropsWithoutRef<Settings & { children: React.ReactNode }> & React.RefAttributes<Slider>
    >;

    return <SliderWithAny {...props} ref={ref} />;
  }
);

SlickSliderWrapper.displayName = "SlickSliderWrapper";

export default SlickSliderWrapper;
