import type { Meta, StoryObj } from "@storybook/react";
import { Box, Flex, Text } from "@sws/ui";

const meta: Meta = {
  title: "Components/Flex",
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Flex gap="3" align="center" justify="between">
        <Text weight="bold">项目列表</Text>
        <Text size="2" color="gray">
          12 个项目
        </Text>
      </Flex>
      <Flex gap="2" className="mt-4">
        <Box className="h-10 w-10 rounded-md bg-blue-100" />
        <Box className="h-10 w-10 rounded-md bg-green-100" />
        <Box className="h-10 w-10 rounded-md bg-amber-100" />
      </Flex>
    </Box>
  )
};
