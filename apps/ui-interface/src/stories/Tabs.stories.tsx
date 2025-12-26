import type { Meta, StoryObj } from "@storybook/react";
import { Box, Tabs, Text } from "@sws/ui";

const meta: Meta = {
  title: "Components/Tabs",
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Tabs.Root defaultValue="account">
        <Tabs.List>
          <Tabs.Trigger value="account">账号</Tabs.Trigger>
          <Tabs.Trigger value="security">安全</Tabs.Trigger>
          <Tabs.Trigger value="billing">账单</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="account">
          <Text size="2" className="mt-3">
            管理个人信息与头像。
          </Text>
        </Tabs.Content>
        <Tabs.Content value="security">
          <Text size="2" className="mt-3">
            配置登录和多因素验证。
          </Text>
        </Tabs.Content>
        <Tabs.Content value="billing">
          <Text size="2" className="mt-3">
            查看账单与付款记录。
          </Text>
        </Tabs.Content>
      </Tabs.Root>
    </Box>
  )
};
