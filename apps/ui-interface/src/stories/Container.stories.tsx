import type { Meta, StoryObj } from "@storybook/react";
import { Box, Container, Text } from "@sws/ui";

const meta: Meta = {
  title: "Components/Container",
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Container size="3" className="p-6">
      <Box className="rounded-lg border border-neutral-200 bg-neutral-50 p-6">
        <Text weight="bold">Container 布局</Text>
        <Text size="2" color="gray" className="mt-2">
          居中内容并限制最大宽度。
        </Text>
      </Box>
    </Container>
  )
};
