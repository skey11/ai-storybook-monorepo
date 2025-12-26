# SWS UI Monorepo

SWS UI 组件库及其 Storybook 预览应用的 pnpm 工作区。

## 包结构

- `packages/ui`: 基于 Radix Themes 的 React 组件库。
- `apps/ui-interface`: 组件预览与文档的 Storybook（React + Vite）。

## 项目背景

SWS UI 旨在为产品团队提供一套可复用、可扩展、易维护的组件库。基于 Radix Themes 的可访问性基础，结合 Tailwind CSS 的布局能力，统一视觉与交互规范，提升开发与设计协作效率。

## 组件清单

以下组件均基于 Radix Themes 二次封装，并在 Storybook 中提供示例：

- **基础与排版**: `Box`, `Text`, `Heading`, `Link`, `Code`, `Separator`, `Kbd`, `Quote`, `Blockquote`, `Em`, `Strong`, `VisuallyHidden`
- **布局**: `Flex`, `Grid`, `Container`, `Section`, `Inset`, `AspectRatio`, `ScrollArea`
- **表单与输入**: `Button`, `IconButton`, `Input`, `TextField`, `TextArea`, `Select`, `Checkbox`, `CheckboxGroup`, `CheckboxCards`, `Radio`, `RadioGroup`, `RadioCards`, `Switch`, `Slider`, `SegmentedControl`
- **反馈与状态**: `Badge`, `Callout`, `Progress`, `Spinner`, `Skeleton`
- **数据展示**: `Card`, `Table`, `DataList`, `Avatar`
- **弹层与交互**: `Dialog`, `AlertDialog`, `Popover`, `Tooltip`, `HoverCard`, `DropdownMenu`, `ContextMenu`, `Tabs`, `TabNav`
- **工具**: `Portal`, `Slot`, `Reset`, `AccessibleIcon`, `Theme`, `ThemePanel`


## 环境要求

- Node.js 18+（推荐）
- pnpm

## 安装依赖

```bash
pnpm install
```

## 本地开发

启动 Storybook（本地开发）：

```bash
pnpm -C apps/ui-interface storybook
```

## 构建 Storybook（静态站点）

```bash
pnpm -C apps/ui-interface build-storybook
```

启动静态站点：

```bash
cd apps/ui-interface/storybook-static
serve .
```

## 备注

- 预览页入口在 `apps/ui-interface/src/stories/Introduction.mdx`。
- Radix Themes 样式由 `packages/ui/src/index.css` 引入。
