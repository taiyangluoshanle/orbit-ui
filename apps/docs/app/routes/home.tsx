import { Link } from "react-router";

export default function Home() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-4 text-4xl font-bold tracking-tight">Orbit UI</h1>
      <p className="mb-8 text-lg text-muted-foreground">
        基于 React + TailwindCSS + Shadcn UI 构建的组件库。使用 React Router v7
        框架模式开发，通过 Vite library mode 打包发布到 npm。
      </p>

      <div className="rounded-lg border border-border bg-card p-6">
        <h2 className="mb-4 text-2xl font-semibold">快速开始</h2>
        <pre className="overflow-x-auto rounded-md bg-muted p-4 text-sm">
          <code>{`npm install @orbit/ui

// 引入样式
import "@orbit/ui/styles.css";

// 使用组件
import { Button, Input, Card } from "@orbit/ui";`}</code>
        </pre>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4">
        <Link
          to="/docs/button"
          className="rounded-lg border border-border p-4 transition-colors hover:bg-muted"
        >
          <h3 className="font-semibold">Button</h3>
          <p className="text-sm text-muted-foreground">
            多种变体和尺寸的按钮组件
          </p>
        </Link>
        <Link
          to="/docs/input"
          className="rounded-lg border border-border p-4 transition-colors hover:bg-muted"
        >
          <h3 className="font-semibold">Input</h3>
          <p className="text-sm text-muted-foreground">文本输入框组件</p>
        </Link>
        <Link
          to="/docs/badge"
          className="rounded-lg border border-border p-4 transition-colors hover:bg-muted"
        >
          <h3 className="font-semibold">Badge</h3>
          <p className="text-sm text-muted-foreground">标签/徽章组件</p>
        </Link>
        <Link
          to="/docs/card"
          className="rounded-lg border border-border p-4 transition-colors hover:bg-muted"
        >
          <h3 className="font-semibold">Card</h3>
          <p className="text-sm text-muted-foreground">卡片容器组件</p>
        </Link>
      </div>
    </div>
  );
}
