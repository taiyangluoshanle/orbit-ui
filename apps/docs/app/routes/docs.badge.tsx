import { Badge } from "@orbit/ui";

export default function DocsBadge() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-2 text-3xl font-bold">Badge</h1>
      <p className="mb-8 text-muted-foreground">
        标签/徽章组件，用于显示状态或分类。
      </p>

      <section className="mb-8">
        <h2 className="mb-4 text-xl font-semibold">Variants</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="default">Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destructive</Badge>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold">用法</h2>
        <pre className="overflow-x-auto rounded-md bg-muted p-4 text-sm">
          <code>{`import { Badge } from "@orbit/ui";

<Badge variant="default">New</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="destructive">Error</Badge>`}</code>
        </pre>
      </section>
    </div>
  );
}
