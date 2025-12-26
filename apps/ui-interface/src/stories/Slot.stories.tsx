import type { Meta, StoryObj } from "@storybook/react";
import { Box, Slot, Text } from "@sws/ui";

const meta: Meta<typeof Slot> = {
  title: "Components/Slot",
  component: Slot,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof Slot>;

const CardAction = ({ asChild = false }: { asChild?: boolean }) => {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp className="rounded-md bg-black px-4 py-2 text-sm font-semibold text-white">
      立即开始
    </Comp>
  );
};

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Text weight="bold" mb="3">
        Slot 组合示例
      </Text>
      <Box className="flex items-center gap-3">
        <CardAction />
        <CardAction asChild>
          <a href="#">使用链接渲染</a>
        </CardAction>
      </Box>
    </Box>
  )
};
