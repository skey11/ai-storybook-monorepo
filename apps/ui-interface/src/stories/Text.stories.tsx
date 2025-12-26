import type { Meta, StoryObj } from "@storybook/react";
import { Box, Text } from "@sws/ui";

const meta: Meta<typeof Text> = {
  title: "Components/Text",
  component: Text,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof Text>;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Text size="3" weight="bold">
        主标题说明
      </Text>
      <Text size="2" color="gray" className="mt-2">
        用于正文、辅助说明等内容展示。
      </Text>
      <Text size="1" color="gray" className="mt-2">
        小字号文本示例。
      </Text>
    </Box>
  )
};
