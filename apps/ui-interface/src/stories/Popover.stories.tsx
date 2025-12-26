import type { Meta, StoryObj } from "@storybook/react";
import { Box, Button, Flex, Popover, Text, TextField } from "@sws/ui";

const meta: Meta = {
  title: "Components/Popover",
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Popover.Root>
        <Popover.Trigger>
          <Button variant="soft">快捷操作</Button>
        </Popover.Trigger>
        <Popover.Content maxWidth="280px">
          <Flex direction="column" gap="2">
            <Text weight="bold">操作中心</Text>
            <Text size="2" color="gray">
              这里可以放置快捷操作或二级表单。
            </Text>
            <TextField.Root placeholder="输入任务名称" />
            <Flex gap="2" justify="end" mt="2">
              <Button size="2" variant="soft">
                取消
              </Button>
              <Button size="2">新增任务</Button>
            </Flex>
          </Flex>
        </Popover.Content>
      </Popover.Root>
    </Box>
  )
};
