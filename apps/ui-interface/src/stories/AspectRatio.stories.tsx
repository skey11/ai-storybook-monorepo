import type { Meta, StoryObj } from "@storybook/react";
import { AspectRatio, Box, Text } from "@sws/ui";

const meta: Meta<typeof AspectRatio> = {
  title: "Components/AspectRatio",
  component: AspectRatio,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof AspectRatio>;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Text weight="bold" mb="3">
        16:9 画布
      </Text>
      <AspectRatio ratio={16 / 9}>
        <Box className="flex h-full w-full items-center justify-center rounded-md bg-neutral-100">
          <Text size="2" color="gray">
            16:9
          </Text>
        </Box>
      </AspectRatio>
    </Box>
  )
};
