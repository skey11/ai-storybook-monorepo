import type { Meta, StoryObj } from "@storybook/react";
import { Box, Flex, Spinner, Text } from "@sws/ui";

const meta: Meta<typeof Spinner> = {
  title: "Components/Spinner",
  component: Spinner,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof Spinner>;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Text weight="bold" mb="3">
        加载状态
      </Text>
      <Flex gap="3" align="center">
        <Spinner size="1" />
        <Spinner size="2" />
        <Spinner size="3" />
      </Flex>
    </Box>
  )
};
