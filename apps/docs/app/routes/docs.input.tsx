import { Input } from "@orbit/ui";
import { Label } from "@orbit/ui";

export default function DocsInput() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-2 text-3xl font-bold">Input</h1>
      <p className="mb-8 text-muted-foreground">
        文本输入框组件，支持多种状态。
      </p>

      <section className="mb-8">
        <h2 className="mb-4 text-xl font-semibold">基础用法</h2>
        <div className="flex max-w-sm flex-col gap-4">
          <Input placeholder="请输入内容..." />
          <Input type="email" placeholder="Email" />
          <Input type="password" placeholder="Password" />
        </div>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-xl font-semibold">配合 Label</h2>
        <div className="flex max-w-sm flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="name">姓名</Label>
            <Input id="name" placeholder="请输入姓名" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="email">邮箱</Label>
            <Input id="email" type="email" placeholder="请输入邮箱" />
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-xl font-semibold">Disabled</h2>
        <div className="max-w-sm">
          <Input disabled placeholder="不可编辑" />
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold">用法</h2>
        <pre className="overflow-x-auto rounded-md bg-muted p-4 text-sm">
          <code>{`import { Input, Label } from "@orbit/ui";

<div className="flex flex-col gap-2">
  <Label htmlFor="email">邮箱</Label>
  <Input id="email" type="email" placeholder="请输入邮箱" />
</div>`}</code>
        </pre>
      </section>
    </div>
  );
}
