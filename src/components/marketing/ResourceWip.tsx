import { Text } from "@misty-ui/desktop";

export function ResourceWip({ title }: { title: string }) {
  return (
    <section className="site-container flex min-h-[65svh] items-center py-20">
      <Text as="h1" wrap size="display" weight="medium" tone="bright">
        {title}
      </Text>
    </section>
  );
}
