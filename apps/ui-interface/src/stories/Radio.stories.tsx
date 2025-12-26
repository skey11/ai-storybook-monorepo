import type { Meta, StoryObj } from "@storybook/react";
import { Box, Flex, Radio, Text } from "@sws/ui";

const meta: Meta<typeof Radio> = {
  title: "Components/Radio",
  component: Radio,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof Radio>;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Flex direction="column" gap="3">
        <label className="flex items-center gap-2">
          <Radio defaultChecked />
          <Text size="2">公开展示</Text>
        </label>
        <label className="flex items-center gap-2">
          <Radio />
          <Text size="2">仅团队可见</Text>
        </label>
      </Flex>
    </Box>
  )
};
