import type { Meta, StoryObj } from "@storybook/react";
import { Box, Em, Text } from "@sws/ui";

const meta: Meta<typeof Em> = {
  title: "Components/Em",
  component: Em,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof Em>;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Text>
        使用 <Em>强调文本</Em> 来突出重点信息。
      </Text>
    </Box>
  )
};
