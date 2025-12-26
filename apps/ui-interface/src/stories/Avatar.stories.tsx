import type { Meta, StoryObj } from "@storybook/react";
import { Avatar, Box, Flex, Text } from "@sws/ui";

const meta: Meta<typeof Avatar> = {
  title: "Components/Avatar",
  component: Avatar,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof Avatar>;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Flex gap="3" align="center">
        <Avatar fallback="S" />
        <Box>
          <Text weight="bold">SWS UI</Text>
          <Text size="2" color="gray">
            产品设计
          </Text>
        </Box>
      </Flex>
    </Box>
  )
};
