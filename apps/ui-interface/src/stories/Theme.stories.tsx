import type { Meta, StoryObj } from "@storybook/react";
import { Box, Text, Theme } from "@sws/ui";

const meta: Meta<typeof Theme> = {
  title: "Components/Theme",
  component: Theme,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof Theme>;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Theme accentColor="blue" radius="large">
        <Box className="rounded-lg border border-neutral-200 p-4">
          <Text weight="bold">主题容器</Text>
          <Text size="2" color="gray" className="mt-1">
            设置局部主题色与圆角。
          </Text>
        </Box>
      </Theme>
    </Box>
  )
};
