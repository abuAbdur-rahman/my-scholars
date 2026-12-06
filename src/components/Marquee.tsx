import type { ComponentProps } from "react";
import MarqueeSlider from "react-marquee-slider";

type MarqueeProps = Pick<ComponentProps<typeof MarqueeSlider>, "children" | "velocity">;

const noop = () => {};

export default function Marquee({ children, velocity }: MarqueeProps) {
  return (
    <MarqueeSlider
      direction="rtl"
      velocity={velocity}
      scatterRandomly={false}
      resetAfterTries={100}
      onInit={noop}
      onFinish={noop}
    >
      {children}
    </MarqueeSlider>
  );
}
