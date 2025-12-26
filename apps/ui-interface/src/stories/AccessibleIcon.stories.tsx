import type { Meta, StoryObj } from "@storybook/react";
import { AccessibleIcon, Box, Text } from "@sws/ui";

const meta: Meta<typeof AccessibleIcon> = {
  title: "Components/AccessibleIcon",
  component: AccessibleIcon,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof AccessibleIcon>;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Text weight="bold" mb="3">
        无障碍图标
      </Text>
      <AccessibleIcon label="设置">
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden>
          <circle cx="12" cy="12" r="10" fill="#3B82F6" />
          <path
            d="M12 7v10M7 12h10"
            stroke="#fff"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </AccessibleIcon>
    </Box>
  )
};
