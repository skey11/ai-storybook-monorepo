import type { Meta, StoryObj } from "@storybook/react";
import { Box, TabNav } from "@sws/ui";

const meta: Meta = {
  title: "Components/TabNav",
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <TabNav.Root>
        <TabNav.Link href="#" active>
          概览
        </TabNav.Link>
        <TabNav.Link href="#">成员</TabNav.Link>
        <TabNav.Link href="#">设置</TabNav.Link>
      </TabNav.Root>
    </Box>
  )
};
