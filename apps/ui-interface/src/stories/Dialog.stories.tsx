import type { Meta, StoryObj } from "@storybook/react";
import { Box, Button, Dialog, Flex, Text, TextField } from "@sws/ui";

const meta: Meta = {
  title: "Components/Dialog",
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Dialog.Root>
        <Dialog.Trigger>
          <Button variant="solid">创建项目</Button>
        </Dialog.Trigger>
        <Dialog.Content maxWidth="480px">
          <Dialog.Title>新建项目</Dialog.Title>
          <Dialog.Description>
            设置项目名称与访问权限，稍后可在设置中修改。
          </Dialog.Description>
          <Flex direction="column" gap="3" mt="4">
            <Text size="2" color="gray">
              项目名称
            </Text>
            <TextField.Root placeholder="例如：设计系统" />
            <Text size="2" color="gray">
              可见性
            </Text>
            <TextField.Root defaultValue="私有" />
          </Flex>
          <Flex gap="3" justify="end" mt="5">
            <Dialog.Close>
              <Button variant="soft">取消</Button>
            </Dialog.Close>
            <Dialog.Close>
              <Button variant="solid">创建</Button>
            </Dialog.Close>
          </Flex>
        </Dialog.Content>
      </Dialog.Root>
    </Box>
  )
};
