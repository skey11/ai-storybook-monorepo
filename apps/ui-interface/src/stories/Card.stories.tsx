import type { Meta, StoryObj } from "@storybook/react";
import { Box, Button, Card, Flex, Text } from "@sws/ui";

const meta: Meta<typeof Card> = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["1", "2", "3", "4", "5"]
    },
    variant: {
      control: "select",
      options: ["surface", "classic", "ghost"]
    }
  },
  args: {
    size: "3",
    variant: "surface"
  }
};

export default meta;

type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: (args) => (
    <Box className="p-6">
      <Card {...args}>
        <Flex direction="column" gap="3">
          <Text weight="bold">团队协作升级</Text>
          <Text size="2" color="gray">
            适用于 5-20 人的多项目协作场景。
          </Text>
          <Button size="2">立即开通</Button>
        </Flex>
      </Card>
    </Box>
  )
};
