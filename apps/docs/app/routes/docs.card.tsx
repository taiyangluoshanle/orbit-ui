import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@orbit/ui";
import { Button } from "@orbit/ui";

export default function DocsCard() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-2 text-3xl font-bold">Card</h1>
      <p className="mb-8 text-muted-foreground">
        卡片容器组件，用于展示信息块。
      </p>

      <section className="mb-8">
        <h2 className="mb-4 text-xl font-semibold">基础用法</h2>
        <Card className="max-w-sm">
          <CardHeader>
            <CardTitle>Card Title</CardTitle>
            <CardDescription>Card description goes here.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>这是卡片的内容区域，可以放置任何内容。</p>
          </CardContent>
          <CardFooter className="flex justify-end gap-2">
            <Button variant="outline">取消</Button>
            <Button>确认</Button>
          </CardFooter>
        </Card>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-xl font-semibold">多卡片布局</h2>
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>功能 A</CardTitle>
              <CardDescription>描述信息</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                这是功能 A 的详细描述。
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>功能 B</CardTitle>
              <CardDescription>描述信息</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                这是功能 B 的详细描述。
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold">用法</h2>
        <pre className="overflow-x-auto rounded-md bg-muted p-4 text-sm">
          <code>{`import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@orbit/ui";

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>Content</CardContent>
  <CardFooter>Footer</CardFooter>
</Card>`}</code>
        </pre>
      </section>
    </div>
  );
}
