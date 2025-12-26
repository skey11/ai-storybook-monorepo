import type { Meta, StoryObj } from "@storybook/react";
import { Box, Flex, Switch, Text } from "@sws/ui";

const meta: Meta<typeof Switch> = {
  title: "Components/Switch",
  component: Switch,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof Switch>;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Flex direction="column" gap="3">
        <label className="flex items-center justify-between gap-4">
          <Text size="2">暗黑模式</Text>
          <Switch defaultChecked />
        </label>
        <label className="flex items-center justify-between gap-4">
          <Text size="2">自动保存</Text>
          <Switch />
        </label>
      </Flex>
    </Box>
  )
};
