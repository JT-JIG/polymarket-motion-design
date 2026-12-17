import React from "react";
import { registerRoot, Composition, useCurrentFrame } from "remotion";
import { Gradient } from "./Gradient";
const Scene = () => <Gradient t={useCurrentFrame() / 29} />;
registerRoot(() => (
  <Composition
    id="Shader"
    component={Scene}
    width={640}
    height={360}
    fps={30}
    durationInFrames={30}
  />
));
