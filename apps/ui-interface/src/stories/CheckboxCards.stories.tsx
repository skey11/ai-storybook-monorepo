import type { Meta, StoryObj } from "@storybook/react";
import { Box, CheckboxCards, Text } from "@sws/ui";

const meta: Meta = {
  title: "Components/CheckboxCards",
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Text weight="bold" mb="3">
        选择套餐
      </Text>
      <CheckboxCards.Root defaultValue={["pro"]} columns="2" gap="4">
        <CheckboxCards.Item value="starter">
          <Text weight="bold">Starter</Text>
          <Text size="2" color="gray">
            适合个人入门
          </Text>
        </CheckboxCards.Item>
        <CheckboxCards.Item value="pro">
          <Text weight="bold">Pro</Text>
          <Text size="2" color="gray">
            适合团队协作
          </Text>
        </CheckboxCards.Item>
        <CheckboxCards.Item value="enterprise">
          <Text weight="bold">Enterprise</Text>
          <Text size="2" color="gray">
            适合大型组织
          </Text>
        </CheckboxCards.Item>
      </CheckboxCards.Root>
    </Box>
  )
};
