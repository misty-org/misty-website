import type { ReactNode } from "react";
import { Badge, RowGroup, RowItem, Text } from "@misty-ui/desktop";

export interface AuthStep {
  text: string;
  action?: ReactNode;
}

export default function AuthSteps({ steps }: { steps: AuthStep[] }) {
  return (
    <RowGroup as="div">
      <ol className="m-0 grid list-none gap-0.5 p-0">
        {steps.map((step, index) => (
          <RowItem
            as="li"
            key={step.text}
            multiline
            className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-2 py-2.5 sm:grid-cols-[auto_minmax(0,1fr)_auto]"
          >
            <Badge variant="count">{index + 1}</Badge>
            <Text wrap size="body" tone="default" className="text-pretty">
              {step.text}
            </Text>
            {step.action ? (
              <div className="col-start-2 sm:col-start-3">{step.action}</div>
            ) : null}
          </RowItem>
        ))}
      </ol>
    </RowGroup>
  );
}
