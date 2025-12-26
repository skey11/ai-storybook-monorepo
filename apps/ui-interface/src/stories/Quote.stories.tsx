import type { Meta, StoryObj } from "@storybook/react";
import { Box, Quote } from "@sws/ui";

const meta: Meta<typeof Quote> = {
  title: "Components/Quote",
  component: Quote,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof Quote>;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Quote>让组件库成为产品体验的加速器。</Quote>
    </Box>
  )
};
