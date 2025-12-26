import type { Meta, StoryObj } from "@storybook/react";
import { Box, ScrollArea, Text } from "@sws/ui";

const meta: Meta<typeof ScrollArea> = {
  title: "Components/ScrollArea",
  component: ScrollArea,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof ScrollArea>;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Text weight="bold" mb="3">
        最近更新
      </Text>
      <ScrollArea type="auto" scrollbars="vertical" style={{ height: 160 }}>
        <Box className="space-y-3 pr-3">
          {Array.from({ length: 8 }).map((_, idx) => (
            <Box key={idx} className="rounded-md border border-neutral-200 p-3">
              <Text size="2">更新日志 #{idx + 1}</Text>
              <Text size="1" color="gray">
                新增设计规范与交互细节
              </Text>
            </Box>
          ))}
        </Box>
      </ScrollArea>
    </Box>
  )
};
