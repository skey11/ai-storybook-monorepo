import type { Meta, StoryObj } from "@storybook/react";
import { Box, Theme, ThemePanel, Text } from "@sws/ui";

const meta: Meta<typeof ThemePanel> = {
  title: "Components/ThemePanel",
  component: ThemePanel,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof ThemePanel>;

export const Default: Story = {
  render: () => (
    <Theme>
      <Box className="p-6">
        <Text weight="bold" mb="3">
          主题调试面板
        </Text>
        <ThemePanel defaultOpen />
      </Box>
    </Theme>
  )
};
