import type { Meta, StoryObj } from "@storybook/react";
import { Box, Separator, Text } from "@sws/ui";

const meta: Meta<typeof Separator> = {
  title: "Components/Separator",
  component: Separator,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof Separator>;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Text weight="bold">内容分隔</Text>
      <Separator size="4" className="my-3" />
      <Text size="2" color="gray">
        用于列表、卡片或区块之间的分隔。
      </Text>
    </Box>
  )
};
