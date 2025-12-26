import type { Meta, StoryObj } from "@storybook/react";
import { Box, Heading, Text } from "@sws/ui";

const meta: Meta<typeof Heading> = {
  title: "Components/Heading",
  component: Heading,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof Heading>;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Heading size="7">页面标题</Heading>
      <Heading size="5" mt="3">
        分区标题
      </Heading>
      <Text size="2" color="gray" className="mt-2">
        Heading 支持不同层级与间距组合。
      </Text>
    </Box>
  )
};
