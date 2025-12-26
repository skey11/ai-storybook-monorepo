import type { Meta, StoryObj } from "@storybook/react";
import { AlertDialog, Box, Button, Flex, Text } from "@sws/ui";

const meta: Meta = {
  title: "Components/AlertDialog",
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <AlertDialog.Root>
        <AlertDialog.Trigger>
          <Button color="red" variant="solid">
            删除项目
          </Button>
        </AlertDialog.Trigger>
        <AlertDialog.Content maxWidth="460px">
          <AlertDialog.Title>确认删除？</AlertDialog.Title>
          <AlertDialog.Description>
            删除后无法恢复，请确认是否继续。
          </AlertDialog.Description>
          <Text size="2" color="gray" mt="3">
            将移除项目中的所有成员与文件。
          </Text>
          <Flex gap="3" justify="end" mt="4">
            <AlertDialog.Cancel>
              <Button variant="soft">取消</Button>
            </AlertDialog.Cancel>
            <AlertDialog.Action>
              <Button color="red" variant="solid">
                删除
              </Button>
            </AlertDialog.Action>
          </Flex>
        </AlertDialog.Content>
      </AlertDialog.Root>
    </Box>
  )
};
