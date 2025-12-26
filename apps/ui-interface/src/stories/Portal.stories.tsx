import type { Meta, StoryObj } from "@storybook/react";
import { Box, Portal, Text } from "@sws/ui";

const meta: Meta<typeof Portal> = {
  title: "Components/Portal",
  component: Portal,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof Portal>;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Text weight="bold">Portal 示例</Text>
      <Text size="2" color="gray" className="mt-2">
        下面的提示框通过 Portal 渲染到 body。
      </Text>
      <Portal>
        <div className="fixed bottom-6 right-6 rounded-lg border border-neutral-200 bg-white px-4 py-2 shadow-lg">
          <Text size="2">这是 Portal 内容</Text>
        </div>
      </Portal>
    </Box>
  )
};
