import {
  PrimaryButton,
  IconButton,
  Badge,
  Card,
  Input,
  Alert,
  Header,
  Footer,
  Avatar,
  Spinner,
} from "./components";

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Header />
      <main className="mx-auto w-full max-w-3xl flex-1 space-y-6 px-6 py-8">
        <h1 className="text-2xl font-bold text-gray-900">Component gallery</h1>

        <div className="flex flex-wrap items-center gap-3">
          <PrimaryButton label="Primary action" />
          <IconButton icon="★" ariaLabel="favorite" />
          <Badge tone="success">Active</Badge>
          <Avatar name="Jane Doe" />
          <Spinner />
        </div>

        <Alert variant="info">Welcome to the barebones Storybook starter.</Alert>

        <Card title="Sign in">
          <div className="space-y-3">
            <Input label="Email" id="email" type="email" placeholder="you@example.com" />
            <PrimaryButton label="Continue" />
          </div>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
