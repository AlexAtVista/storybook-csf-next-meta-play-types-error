import preview from "../../.storybook/preview";

import { Page } from "./Page";

const meta = preview.meta({
  title: "Example/Page",
  component: Page,
  parameters: {
    layout: "fullscreen",
  },
  play: async ({ canvas }) => {
    // Check page title exists
    await canvas.findByText("Pages in Storybook");
  },
});

export const Base = meta.story();

// Issue 1: meta.play is not defined - this is how `npx storybook automigrate csf-factories` converts existing meta.play calls.
export const Issue1 = meta.story({
  play: async (context) => {
    await meta.play(context);
  },
});

// Issue 2: "Property 'play' does not exist on type '{ args: {}; }'" - this functions correctly at runtime, but TS cannot infer the type correctly.
export const Issue2 = meta.story({
  play: async (context) => {
    await meta.input.play(context);
  },
});

// Issue 3: 'Issue3Base.play' is of type 'unknown' - this functions correctly at runtime, but TS cannot infer the type correctly.
export const Issue3 = meta.story({
  play: async (context) => {
    await Base.play(context);
  },
});

// Issue 4: Property 'play' does not exist on type 'Pick<ComposedStoryFn<ReactTypes & DocsTypes & A11yTypes & { csf4: true; } & { args: {}; }>, "parameters" | "id" | "globals" | "argTypes" | "tags"> & { ...; }'
// This throws a type error, and does not work at runtime, but I believe it should based on my understanding of the .composed property?
export const Issue4 = meta.story({
  play: async (context) => {
    await Base.composed.play(context);
  },
});
