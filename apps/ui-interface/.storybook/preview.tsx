import type { Preview } from "@storybook/react";
import { Theme } from "@radix-ui/themes";
import "@sws/ui/index.css";

const preview: Preview = {
  decorators: [
    (Story) => (
      <Theme appearance="light" accentColor="blue" radius="large">
        <Story />
      </Theme>
    )
  ],
  parameters: {
    options: {
      storySort: {
        order: ["Preview", "Components"]
      }
    },
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/
      }
    }
  }
};

export default preview;
