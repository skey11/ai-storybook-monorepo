import type { Meta, StoryObj } from "@storybook/react";
import { Blockquote, Box, Text } from "@sws/ui";

const meta: Meta<typeof Blockquote> = {
  title: "Components/Blockquote",
  component: Blockquote,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof Blockquote>;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Blockquote>
        设计系统应该让团队更快地产出一致的体验。
      </Blockquote>
      <Text size="1" color="gray" className="mt-2">
        —— SWS UI
      </Text>
    </Box>
  )
};
