import type { Meta, StoryObj } from "@storybook/react";
import { Avatar, Box, Flex, HoverCard, Link, Text } from "@sws/ui";

const meta: Meta = {
  title: "Components/HoverCard",
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <HoverCard.Root>
        <HoverCard.Trigger>
          <Link href="#">@sws-ui</Link>
        </HoverCard.Trigger>
        <HoverCard.Content maxWidth="320px">
          <Flex gap="3">
            <Avatar fallback="S" />
            <Box>
              <Text weight="bold">SWS UI</Text>
              <Text size="2" color="gray">
                基于 Radix Themes 的组件库预览。
              </Text>
            </Box>
          </Flex>
        </HoverCard.Content>
      </HoverCard.Root>
    </Box>
  )
};
