import type { Meta, StoryObj } from "@storybook/react";
import { Box, Text, TextArea } from "@sws/ui";

const meta: Meta<typeof TextArea> = {
  title: "Components/TextArea",
  component: TextArea,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof TextArea>;

export const Default: Story = {
  args: {
    placeholder: "请输入项目描述",
    rows: 4
  },
  render: (args) => (
    <Box className="p-6">
      <Text weight="bold" mb="3">
        项目描述
      </Text>
      <TextArea {...args} />
    </Box>
  )
};
