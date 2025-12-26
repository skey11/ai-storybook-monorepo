import type { Meta, StoryObj } from "@storybook/react";
import { Box, RadioCards, Text } from "@sws/ui";

const meta: Meta = {
  title: "Components/RadioCards",
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Text weight="bold" mb="3">
        选择付款周期
      </Text>
      <RadioCards.Root defaultValue="annual" columns="2" gap="4">
        <RadioCards.Item value="monthly">
          <Text weight="bold">按月</Text>
          <Text size="2" color="gray">
            适合短期使用
          </Text>
        </RadioCards.Item>
        <RadioCards.Item value="annual">
          <Text weight="bold">按年</Text>
          <Text size="2" color="gray">
            最优惠价格
          </Text>
        </RadioCards.Item>
      </RadioCards.Root>
    </Box>
  )
};
