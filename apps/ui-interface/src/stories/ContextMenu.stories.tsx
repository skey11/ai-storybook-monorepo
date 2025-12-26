import type { Meta, StoryObj } from "@storybook/react";
import { Box, ContextMenu, Text } from "@sws/ui";

const meta: Meta = {
  title: "Components/ContextMenu",
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <ContextMenu.Root>
        <ContextMenu.Trigger>
          <Box className="rounded-md border border-dashed border-neutral-300 p-6 text-center text-sm text-neutral-700">
            右键点击此区域
          </Box>
        </ContextMenu.Trigger>
        <ContextMenu.Content>
          <ContextMenu.Item>复制</ContextMenu.Item>
          <ContextMenu.Item>分享</ContextMenu.Item>
          <ContextMenu.Separator />
          <ContextMenu.CheckboxItem checked>
            置顶
          </ContextMenu.CheckboxItem>
          <ContextMenu.Separator />
          <ContextMenu.Sub>
            <ContextMenu.SubTrigger>导出</ContextMenu.SubTrigger>
            <ContextMenu.SubContent>
              <ContextMenu.Item>PNG</ContextMenu.Item>
              <ContextMenu.Item>PDF</ContextMenu.Item>
            </ContextMenu.SubContent>
          </ContextMenu.Sub>
          <ContextMenu.Separator />
          <ContextMenu.RadioGroup value="view">
            <ContextMenu.RadioItem value="view">查看</ContextMenu.RadioItem>
            <ContextMenu.RadioItem value="edit">编辑</ContextMenu.RadioItem>
          </ContextMenu.RadioGroup>
        </ContextMenu.Content>
      </ContextMenu.Root>
    </Box>
  )
};
