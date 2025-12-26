import type { Meta, StoryObj } from "@storybook/react";
import { Box, CheckboxGroup, Flex, Text } from "@sws/ui";

const meta: Meta = {
  title: "Components/CheckboxGroup",
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Text weight="bold" mb="3">
        通知方式
      </Text>
      <CheckboxGroup.Root defaultValue={["email"]}>
        <Flex direction="column" gap="2">
          <CheckboxGroup.Item value="email">邮件</CheckboxGroup.Item>
          <CheckboxGroup.Item value="sms">短信</CheckboxGroup.Item>
          <CheckboxGroup.Item value="push">推送</CheckboxGroup.Item>
        </Flex>
      </CheckboxGroup.Root>
    </Box>
  )
};
