import type { Meta, StoryObj } from "@storybook/react";
import { Box, Slider, Text } from "@sws/ui";

const meta: Meta<typeof Slider> = {
  title: "Components/Slider",
  component: Slider,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof Slider>;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Text weight="bold" mb="3">
        音量
      </Text>
      <Slider defaultValue={[40]} min={0} max={100} step={5} />
    </Box>
  )
};
