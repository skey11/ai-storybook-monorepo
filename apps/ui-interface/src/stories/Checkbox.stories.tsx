import type { Meta, StoryObj } from "@storybook/react";
import { Box, Checkbox, Flex, Text } from "@sws/ui";

const meta: Meta<typeof Checkbox> = {
  title: "Components/Checkbox",
  component: Checkbox,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Flex direction="column" gap="3">
        <label className="flex items-center gap-2">
          <Checkbox defaultChecked />
          <Text size="2">接收产品更新</Text>
        </label>
        <label className="flex items-center gap-2">
          <Checkbox />
          <Text size="2">允许个性化推荐</Text>
        </label>
        <label className="flex items-center gap-2">
          <Checkbox disabled />
          <Text size="2" color="gray">
            已禁用选项
          </Text>
        </label>
      </Flex>
    </Box>
  )
};
