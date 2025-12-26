import type { Meta, StoryObj } from "@storybook/react";
import { Box, Flex, Text, TextField } from "@sws/ui";

const meta: Meta = {
  title: "Components/TextField",
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Flex direction="column" gap="3">
        <TextField.Root placeholder="搜索..." size="2">
          <TextField.Slot>
            <Text size="2">🔍</Text>
          </TextField.Slot>
        </TextField.Root>
        <TextField.Root defaultValue="hello@domain.com" radius="large" />
      </Flex>
    </Box>
  )
};
