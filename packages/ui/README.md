# @orbit/ui

基于 React + TailwindCSS + Shadcn UI 构建的组件库。

## 安装

```bash
npm install @orbit/ui
```

## 使用

```tsx
// 引入样式（必须）
import "@orbit/ui/styles.css";

// 导入组件
import { Button, Input, Card, Badge } from "@orbit/ui";

function App() {
  return (
    <div>
      <Button variant="default">Click me</Button>
      <Input placeholder="输入内容..." />
      <Badge variant="secondary">New</Badge>
    </div>
  );
}
```

## 组件列表

| 组件 | 描述 |
|------|------|
| `Button` | 按钮组件，支持 default/secondary/outline/ghost/destructive/link 变体 |
| `Input` | 文本输入框 |
| `Textarea` | 多行文本输入框 |
| `Label` | 表单标签 |
| `Badge` | 标签/徽章 |
| `Card` | 卡片容器 (CardHeader, CardTitle, CardDescription, CardContent, CardFooter) |
| `Dialog` | 对话框 (DialogTrigger, DialogContent, DialogHeader, DialogTitle...) |
| `Select` | 选择器 (SelectTrigger, SelectContent, SelectItem...) |

## Peer Dependencies

- `react` >= 18.0.0
- `react-dom` >= 18.0.0

## 开发

```bash
# 启动文档开发服务器
npm run dev

# 构建组件库
npm run build:lib

# 构建文档站点
npm run build
```

## 发布

```bash
npm run build:lib
npm publish --access public
```

## License

MIT
