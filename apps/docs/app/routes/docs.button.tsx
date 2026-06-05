import { Button } from "@orbit/ui";

export default function DocsButton() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-2 text-3xl font-bold">Button</h1>
      <p className="mb-8 text-muted-foreground">
        按钮组件，支持多种变体和尺寸。
      </p>

      <section className="mb-8">
        <h2 className="mb-4 text-xl font-semibold">Variants</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="default">Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-xl font-semibold">Sizes</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="xs">Extra Small</Button>
          <Button size="sm">Small</Button>
          <Button size="default">Default</Button>
          <Button size="lg">Large</Button>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-xl font-semibold">Disabled</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button disabled>Disabled</Button>
          <Button variant="outline" disabled>
            Disabled Outline
          </Button>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold">用法</h2>
        <pre className="overflow-x-auto rounded-md bg-muted p-4 text-sm">
          <code>{`import { Button } from "@orbit/ui";

<Button variant="default" size="default">
  Click me
</Button>`}</code>
        </pre>
      </section>
    </div>
  );
}
