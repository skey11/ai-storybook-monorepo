import type { Meta, StoryObj } from "@storybook/react";
import { Button, DropdownMenu } from "@sws/ui";

const meta: Meta = {
  title: "Components/DropdownMenu",
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <div className="p-6">
      <DropdownMenu.Root>
        <DropdownMenu.Trigger>
          <Button variant="soft">
            更多操作 <DropdownMenu.TriggerIcon />
          </Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>复制链接</DropdownMenu.Item>
          <DropdownMenu.Item>导出</DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.CheckboxItem checked>
            订阅更新
          </DropdownMenu.CheckboxItem>
          <DropdownMenu.Sub>
            <DropdownMenu.SubTrigger>分享至</DropdownMenu.SubTrigger>
            <DropdownMenu.SubContent>
              <DropdownMenu.Item>企业微信</DropdownMenu.Item>
              <DropdownMenu.Item>飞书</DropdownMenu.Item>
              <DropdownMenu.Item>钉钉</DropdownMenu.Item>
            </DropdownMenu.SubContent>
          </DropdownMenu.Sub>
          <DropdownMenu.Separator />
          <DropdownMenu.RadioGroup value="light">
            <DropdownMenu.RadioItem value="light">浅色</DropdownMenu.RadioItem>
            <DropdownMenu.RadioItem value="dark">深色</DropdownMenu.RadioItem>
          </DropdownMenu.RadioGroup>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
    </div>
  )
};
