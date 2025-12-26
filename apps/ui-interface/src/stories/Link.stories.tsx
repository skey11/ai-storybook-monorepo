import type { Meta, StoryObj } from "@storybook/react";
import { Box, Link, Text } from "@sws/ui";

const meta: Meta<typeof Link> = {
  title: "Components/Link",
  component: Link,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof Link>;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Text>
        阅读 <Link href="#">组件库指南</Link> 了解更多。
      </Text>
    </Box>
  )
};
