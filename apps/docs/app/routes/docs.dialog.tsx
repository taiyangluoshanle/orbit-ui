import {
  Button,
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
  Input,
  Label,
} from "@orbit/ui";

export default function DocsDialog() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-2 text-3xl font-bold">Dialog</h1>
      <p className="mb-8 text-muted-foreground">
        对话框组件，用于在浮层中显示需要用户关注的内容。
      </p>

      <section className="mb-8">
        <h2 className="mb-4 text-xl font-semibold">基础用法</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Dialog>
            <DialogTrigger render={<Button />}>打开对话框</DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>基础对话框</DialogTitle>
                <DialogDescription>
                  这是一个基础的对话框示例，点击右上角关闭按钮或按 Esc 键关闭。
                </DialogDescription>
              </DialogHeader>
              <DialogFooter showCloseButton>
                <Button>确认</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-xl font-semibold">表单对话框</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Dialog>
            <DialogTrigger render={<Button variant="outline" />}>
              编辑资料
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>编辑资料</DialogTitle>
                <DialogDescription>
                  修改你的个人信息，完成后点击保存。
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-2">
                <div className="grid gap-2">
                  <Label htmlFor="name">名称</Label>
                  <Input id="name" defaultValue="Orbit UI" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">邮箱</Label>
                  <Input id="email" defaultValue="dev@orbit-ui.com" />
                </div>
              </div>
              <DialogFooter showCloseButton>
                <Button>保存</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-xl font-semibold">无关闭按钮</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Dialog>
            <DialogTrigger render={<Button variant="secondary" />}>
              自定义关闭
            </DialogTrigger>
            <DialogContent showCloseButton={false}>
              <DialogHeader>
                <DialogTitle>确认操作</DialogTitle>
                <DialogDescription>
                  此操作不可撤销，确定要继续吗？
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose render={<Button variant="outline" />}>
                  取消
                </DialogClose>
                <Button variant="destructive">确认删除</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold">用法</h2>
        <pre className="overflow-x-auto rounded-md bg-muted p-4 text-sm">
          <code>{`import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  Button,
} from "@orbit/ui";

<Dialog>
  <DialogTrigger render={<Button />}>
    打开对话框
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>标题</DialogTitle>
      <DialogDescription>描述内容</DialogDescription>
    </DialogHeader>
    <DialogFooter showCloseButton>
      <Button>确认</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`}</code>
        </pre>
      </section>
    </div>
  );
}
