import { Check } from "lucide-react";
import { useState, type ReactNode } from "react";

import { PublicPage } from "@/components/marketing";
import {
  Badge,
  Button,
  Disclosure,
  FieldError,
  InlineLink,
  PaneLoading,
  RowGroup,
  Separator,
  Surface,
  Text,
} from "@misty-ui/desktop";
import { marketingCopy } from "@/content/marketingCopy";
import { DISCORD_URL, SUBSCRIPTION_SETTINGS_PATH, SUPPORT_EMAIL } from "@/lib/site";
import { usePlanCheckout } from "./usePlanCheckout";
import {
  checkoutPlan,
  includes,
  isPaidPlan,
  paidPlans,
  plans,
  pricingQuestions,
  taglines,
  yearlySaving,
  type PaidPlanId,
} from "./plans";
import { SiteLink } from "@/components/SiteLink";
import { BillingToggle } from "@/components/BillingToggle";

function PlanCard({
  name,
  tagline,
  price,
  period,
  items,
  action,
  recommended = false,
}: {
  name: string;
  tagline: string;
  price: string;
  period: string;
  items: ReactNode[];
  action: ReactNode;
  recommended?: boolean;
}) {
  const id = `plan-${name.toLowerCase().replace(/\s+/g, "-")}`;
  return (
    <Surface
      as="section"
      aria-labelledby={id}
      tone="card"
      radius="xl"
      className="flex flex-col border border-charcoal-border p-(--ui-page-inset) sm:p-6 lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:gap-y-0"
    >
      <div>
        <div className="flex items-center gap-(--ui-row-gap)">
          <Text as="h2" bare id={id} size="title" weight="medium" tone="bright">
            {name}
          </Text>
          {recommended ? <Badge variant="outline">Recommended</Badge> : null}
        </div>
        <Text wrap size="control" tone="muted" className="mt-1">
          {tagline}
        </Text>
      </div>
      <p className="mt-5 flex items-baseline gap-2">
        <Text bare size="display" weight="semibold" tone="bright" className="text-4xl tracking-[-0.03em]">
          {price}
        </Text>
        <Text bare size="control" tone="muted">
          {period}
        </Text>
      </p>
      <div className="mt-5 flex">{action}</div>
      <div className="mt-6 grid content-start gap-4">
        <Separator />
        <ul className="m-0 grid list-none content-start gap-2 p-0 text-control text-cream">
          {items.map((item, index) => (
            <li key={index} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-(--ui-row-gap)">
              <Check aria-hidden="true" className="mt-0.5 text-cream-bright" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </Surface>
  );
}

function Question({
  question,
  children,
}: {
  question: string;
  children: ReactNode;
}) {
  return <Disclosure title={question}>{children}</Disclosure>;
}

function PricingQuestions() {
  return (
    <section
      aria-labelledby="pricing-questions"
      className="mt-24 grid items-start gap-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.7fr)] md:gap-16"
    >
      <div className="grid gap-2">
        <Text
          as="h2"
          wrap
          size="display"
          weight="medium"
          tone="bright"
          id="pricing-questions"
          className="tracking-[-0.02em]"
        >
          Questions
        </Text>
        <Text wrap size="body" tone="muted">
          Something else? Ask on{" "}
          <InlineLink asChild>
            <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer">
              Discord
            </a>
          </InlineLink>{" "}
          or email{" "}
          <InlineLink asChild>
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
          </InlineLink>
          .
        </Text>
      </div>
      <RowGroup>
        {pricingQuestions.map(({ question, answer }) => (
          <Question key={question} question={question}>
            {answer}
          </Question>
        ))}
        <Question question="How does billing work?">
          Prices are in US dollars, plus tax where it applies, and paid plans renew until you cancel. The{" "}
          <InlineLink asChild>
            <SiteLink to="/terms#cloud">Terms</SiteLink>
          </InlineLink>{" "}
          cover billing and cancellation. To update your card or cancel, go to{" "}
          <InlineLink asChild>
            <SiteLink to={SUBSCRIPTION_SETTINGS_PATH}>your account settings</SiteLink>
          </InlineLink>
          .
        </Question>
      </RowGroup>
    </section>
  );
}

function PaidAction({
  plan,
  checkout,
  yearly,
}: {
  plan: PaidPlanId;
  checkout: ReturnType<typeof usePlanCheckout>;
  yearly: boolean;
}) {
  if (checkout.checking) {
    return <PaneLoading label="Checking your plan" row />;
  }
  if (isPaidPlan(checkout.plan)) {
    return (
      <Button size="lg" padding="roomy" asChild>
        <SiteLink to={SUBSCRIPTION_SETTINGS_PATH}>
          {checkout.plan === plan ? "Manage subscription" : `Switch to ${plans[plan].name}`}
        </SiteLink>
      </Button>
    );
  }
  const chosen = checkoutPlan(plan, yearly);
  return (
    <div className="flex flex-col items-start gap-2">
      <Button
        variant={plan === "pro" ? "primary" : "secondary"}
        size="lg"
        padding="roomy"
        disabled={checkout.starting !== null}
        onClick={() => void checkout.start(chosen)}
      >
        Get {plans[plan].name}
      </Button>
      {checkout.error && checkout.failed === chosen ? (
        <FieldError message={<span role="alert">{checkout.error}</span>} />
      ) : null}
    </div>
  );
}

export default function Pricing() {
  const checkout = usePlanCheckout();
  const [yearly, setYearly] = useState(false);
  const saving = Math.min(
    ...paidPlans.map((plan) => yearlySaving(plans[plan].monthly, plans[plan].yearly)),
  );
  return (
    <PublicPage>
      <div>
        <Text as="h1" bare tone="bright" className="block pb-6 text-center marketing-heading">
          {marketingCopy.pricing.title}
        </Text>

        <div className="mb-10 flex justify-center">
          <BillingToggle
            label="Billing period"
            saving={saving}
            yearly={yearly}
            onChange={setYearly}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-0">
          <PlanCard
            name={plans.free.name}
            tagline={taglines.free}
            price="$0"
            period="/month"
            items={[
              ...includes.free,
              <>
                Or{" "}
                <InlineLink asChild>
                  <SiteLink to="/docs/self-hosting">host your own</SiteLink>
                </InlineLink>
                , with no limits
              </>,
            ]}
            action={
              <Button size="lg" padding="roomy" asChild>
                <SiteLink to="/download">Download Misty</SiteLink>
              </Button>
            }
          />
          {paidPlans.map((plan) => (
            <PlanCard
              key={plan}
              name={plans[plan].name}
              tagline={taglines[plan]}
              price={`$${yearly ? plans[plan].yearly : plans[plan].monthly}`}
              period={yearly ? "/year plus tax" : "/month plus tax"}
              items={[...includes[plan]]}
              recommended={plan === "pro"}
              action={<PaidAction plan={plan} checkout={checkout} yearly={yearly} />}
            />
          ))}
        </div>

        <PricingQuestions />
      </div>
    </PublicPage>
  );
}
