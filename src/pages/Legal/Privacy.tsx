import LegalPage, {
  LegalEmail,
  LegalLink,
  LegalList,
  LegalSubheading,
  LegalTable,
  type LegalSectionDef,
} from "./LegalPage";
import { legalInfo } from "./legal_info";

const { supportEmail, operatorDescription } = legalInfo;

const sections: LegalSectionDef[] = [
  {
    id: "what-we-dont-do",
    title: "What we don't do",
    inShort:
      "No ads, no selling data, no trackers, and no analytics.",
    body: (
      <LegalList
        items={[
          "We don't sell your personal information or share it for advertising.",
          "We don't show ads, and we don't use advertising, social-media, or cross-site tracking pixels on our website or in the app.",
          "Our website has no analytics or tracking scripts.",
          "The Misty app sends no usage analytics or crash reports. Your account settings have switches for them, which are off unless you turn them on, and nothing is collected either way.",
          "We don't train AI models on your content.",
          "Your model calls never reach our servers. Section 2 explains what a space keeps of its agents: their definitions and memory, their agent channels, and their replies when someone mentions them in a channel.",
        ]}
      />
    ),
  },
  {
    id: "collect",
    title: "Information we collect",
    inShort:
      "Your account details and the devices you sign in on, what you put in your spaces, a space's agents, their agent channels and their replies in channels, and basic technical data needed to run the service.",
    body: (
      <>
        <LegalSubheading>Information you give us</LegalSubheading>
        <LegalList
          items={[
            <>
              <strong className="font-medium text-foreground">Account details:</strong>{" "}
              your name, email address, password (stored only as a secure
              hash), and profile picture if you add one. If you sign in with
              Google, we receive your name, email address, and profile picture
              from Google.
            </>,
            <>
              <strong className="font-medium text-foreground">Your spaces:</strong>{" "}
              the messages, projects and tasks, artifacts (with every version
              kept until someone deletes it), and other material you or your
              agents add to a space, including what apps save there and the
              shared document of an app people edit together. A project's
              artifacts, its agents' notes to each other and the shared
              documents of its apps can be read only by the project's members,
              which the server checks on every request. They aren't
              end-to-end encrypted. While you're in
              a space, its members can see that you're there, when you're
              typing, and where in the space you are, such as a voice channel
              or an app, but never what's inside it. We don't store that.
              Calls run through the server you use, encrypted in transit but not
              end-to-end, so on Misty Cloud we could technically access a call
              while it's happening. Nothing of a call is kept. Your screen is
              shared only when you start sharing it.
            </>,
            <>
              <strong className="font-medium text-foreground">Agents in a space:</strong>{" "}
              an agent belongs to one project in a space: its name,
              instructions, avatar, and engine are stored with that project, so
              its members see the same agent. Each agent also keeps a memory in
              each of its agent channels, as notes its engine writes, which
              everyone who can read the channel can read. While an agent works, your computer
              tells the space's other members what it's doing: its name, a
              fixed code for its state, a fixed code for the kind of work, and
              the paths of up to five files it's changing in its working folder.
              Misty's code sets the codes and file paths, never a model, and the
              server drops anything that isn't in that form. The server passes
              the file paths on without storing them. Each time an agent's state
              or kind of work changes, it adds a line with the agent's name and
              the two codes to the space's activity log. When someone mentions an
              agent in a channel, its reply is kept in that channel like any
              message, readable by the channel's members: what was asked, the
              agent's reply, one line per step written by Misty's code, and what
              the agent made. Conversations in an agent's own channels are
              described below. Raw tool output leaves the computer that ran it
              only as part of a turn in an agent channel. An artifact an agent
              saves is stored like any other and marked with the agent that saved it.
            </>,
            <>
              <strong className="font-medium text-foreground">Agent channels:</strong>{" "}
              you talk to an agent in a space's agent channels, in threads that
              everyone who can see the channel reads or that only the people
              added to them read. Each thread's messages, each turn of the agent
              with its steps and the pictures they took, the engine's session,
              the messages waiting for the next turn, and the thread's working
              folder are stored on the server you use. Only the members of the
              agent's project who can see the channel can read them, which the
              server checks on every request, and the server encrypts them in
              its database with a key only it holds. They aren't end-to-end
              encrypted, so on Misty Cloud we can technically access them. The
              server also stores who sent each message, who ran each turn, and
              when. While a turn runs, its steps are passed on to the people in
              the thread and not stored. Every turn still runs on the computer of the person
              who sent the message, with their own engine, and our servers never
              receive the model calls. Secrets such as keys and credentials, and
              installed dependencies, stay in the working folder on the computer
              that made them. An agent's reply to a mention in a text channel is
              kept in that channel, as described above.
            </>,
            <>
              <strong className="font-medium text-foreground">Billing details:</strong>{" "}
              if you subscribe to a paid plan, Stripe collects your payment
              card and billing address, and uses the address to work out sales
              tax or VAT. We receive your email address and Stripe's records of
              your subscription, such as its status, billing date, and any
              refunds or disputes, never the full card number.
            </>,
            <>
              <strong className="font-medium text-foreground">Support messages:</strong>{" "}
              anything you send us by email.
            </>,
          ]}
        />
        <LegalSubheading>Information created when you use Misty</LegalSubheading>
        <LegalList
          items={[
            <>
              <strong className="font-medium text-foreground">Usage:</strong>{" "}
              the storage you use, and how many spaces you have and how
              many people are in them, which we need to apply your plan's
              limits. Web search is done by your engine on your computer, so
              search terms never reach us.
            </>,
            <>
              <strong className="font-medium text-foreground">Sessions:</strong>{" "}
              for each device you sign in on, its name, its system and app
              version, when it was last used, and a fingerprint of the key it
              signs in with. We use them to keep you signed in, to show you
              where you're signed in, and to tell you when a new device signs
              in. If you turn on two-factor authentication, we keep your
              authenticator key, encrypted, and your backup codes, only as
              hashes.
            </>,
            <>
              <strong className="font-medium text-foreground">Technical data:</strong>{" "}
              IP address, device and app version, and request logs that our
              servers and network provider record when Misty connects to them.
              We use these to keep Misty working and secure.
            </>,
          ]}
        />
        <p>
          We don't intentionally collect sensitive information such as health,
          religious, or financial account data. Don't put it in Misty unless you
          need to. If you do, it's treated as Your Content.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "Encryption and security",
    inShort:
      "Spaces, including agent channels and a project's artifacts, are stored on the server you use, and calls pass through it. None of this is end-to-end encrypted, so on Misty Cloud we can technically access it. Encryption in transit, access checks and, for what's stored, encryption at rest protect it. Your keys stay on your computer.",
    body: (
      <>
        <LegalTable
          columns={["Data", "How it's protected", "Can Misty read it?"]}
          rows={[
            [
              "Spaces: messages, projects and their tasks, and agents' definitions",
              "Encrypted in transit (TLS); stored on the server you use",
              "Yes. Needed for search, previews, sharing, and export",
            ],
            [
              "A project's artifacts and every version, its agents' notes to each other, and the shared documents of its apps",
              "Encrypted in transit (TLS); readable only by the project's members, checked by the server on every request; files are kept in storage encrypted at rest",
              "Yes. Needed to store, version and open them for the project's members",
            ],
            [
              "What a space shows of your agents: names, state and work codes, file paths, and its activity log",
              "Encrypted in transit (TLS). File paths are passed on and not stored. The names and codes in the log are stored with the space",
              "Yes. Needed to show the space's members what agents are doing",
            ],
            [
              "An agent's replies to mentions in a channel: what was asked, the reply, one line per step, and what was made",
              "Encrypted in transit (TLS); stored with the space",
              "Yes. Needed to show them to the space's members",
            ],
            [
              "Agent channels: each thread's messages, the agent's turns with their steps and raw tool output, engine sessions, waiting messages, each thread's working folder, and each agent's memory",
              "Encrypted in transit (TLS); readable only by the members of the agent's project who can see the channel, checked by the server on every request; messages, turns, sessions and waiting messages are encrypted in the database with a key only the server holds, and working folders are kept in storage encrypted at rest. Live turns are passed on and not stored",
              "Yes. The server holds the key, so we can technically access them, but we only do so for the reasons below",
            ],
            [
              "Calls",
              "Encrypted in transit between each computer and the server, which passes them on to the people in the call; not end-to-end encrypted. Nothing is kept",
              "Yes. The server passes them on, so we could technically access a call while it's happening",
            ],
            [
              "AI requests and web searches",
              "Sent from your computer by your engine straight to its provider, encrypted in transit (TLS)",
              "No. They don't pass through Misty, but the provider handling them can read them",
            ],
            [
              "Your engines' sign-ins and provider keys, and sign-ins for apps you connect",
              "Kept on your computer, in your system keychain",
              "No. They're never sent to our servers",
            ],
            [
              "Your sessions",
              "Each is bound to a key made on your device, kept in its keychain or your browser, which never leaves it; we keep only a fingerprint of the key. Access lasts minutes and renews itself, and a session ends after 30 days unused and 90 days at most",
              "We see your sessions' details, never the device keys",
            ],
            [
              "Database backups",
              "Encrypted before storage",
              "Only to restore service",
            ],
          ]}
        />
        <p>
          Because space content, agent channels, a project's artifacts, what a
          space shows of its agents, their replies to mentions, and calls are not
          end-to-end encrypted, we (and anyone who gained unauthorized access to
          our systems) could technically access them on Misty Cloud. Anyone with access to your computer could
          read the agent channels and working folders it has opened. We only access what we hold when needed to
          run the service, fix a problem you report, prevent abuse, or comply
          with the law.
        </p>
        <p>
          We use reasonable technical and organizational measures to protect
          your information, including encryption, access controls, and
          separated backups. No system is perfectly secure, and we can't
          guarantee your information will never be accessed, lost, or changed
          without permission. If a breach affects your personal information, we
          will notify you and the authorities as the law requires. Sections 14
          and 15 of our <LegalLink to="/terms#disclaimers">Terms of Service</LegalLink>{" "}
          explain how the risk of these events is allocated.
        </p>
      </>
    ),
  },
  {
    id: "use",
    title: "How we use information",
    inShort: "To run Misty, keep things secure, and talk to you.",
    body: (
      <LegalList
        items={[
          "to provide Misty: spaces, sharing, search, and showing the people in a space its agents and what they are doing;",
          "to create and manage your account;",
          "to send service emails, such as sign-in and security notices and important changes;",
          "to send product update emails, only if you choose to receive them;",
          "to prevent fraud, abuse, and security incidents, and to enforce our Terms;",
          "to fix bugs and improve Misty, using the technical data and support messages described above;",
          "to comply with legal obligations.",
        ]}
      />
    ),
  },
  {
    id: "ai",
    title: "AI features",
    inShort:
      "Agents and AI run on your computer, which sends what each request needs straight to the provider you chose, on your own account or key.",
    body: (
      <>
        <p>
          Misty hosts no model. Apart from Core, below, it doesn't supply
          model access. The AI is your own: an engine such as Claude Code, Codex, or
          Antigravity, signed in with your own account or a provider key you
          set up for it. Agents run on your computer, and your engine sends the
          content needed for each request straight to its provider. Depending
          on what you ask, this can include your prompt, the thread so far, files
          on your computer or in a project's artifacts, and web pages and
          screenshots from your agents' browser.
        </p>
        <p>
          Provider keys stay on your computer, in your system keychain, and are
          handed only to the engine they're for. An engine you sign in to keeps
          its own sign-in on your computer. No Misty server, Misty Cloud included, receives them. The provider processes your content under the terms
          you accepted with it, and it bills you directly. Check its policy on
          training and data retention. We don't train AI models on your
          content.
        </p>
        <p>
          Core, Misty's own assistant, is the one exception. When you ask Core
          something, the server your space is on sends what the request needs
          (your message, Core's instructions and memory, and the recent
          conversation) to OpenRouter, which passes it to the model you picked.
          When you dictate to Core, your voice goes from your computer straight
          to ElevenLabs, with a short-lived permission the server gives it. On
          Misty Cloud these are our providers; on a server you run yourself,
          they're the providers whose keys you set on it. The server records
          what each Core request cost, not what it said.
        </p>
        <p>
          Agents can use apps you connect. You connect an app through its own
          sign-in, on its maker's page, and its tokens stay in your computer's
          keychain. They don't pass through our servers.
        </p>
        <p>
          Only the content needed for the feature you use is sent. If you don't
          want content processed by AI providers, don't use AI features on it,
          and don't add it to spaces where other members use AI.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who we share information with",
    inShort:
      "Only the service providers we need to run Misty, the people you share spaces with, and the authorities when legally required.",
    body: (
      <>
        <p>
          We use the following service providers. They may only process your
          information on our behalf to provide their service.
        </p>
        <LegalTable
          columns={["Provider", "Purpose", "Data involved"]}
          rows={[
            [
              "Cloudflare",
              "Website hosting, network security, file storage (R2)",
              "Technical data, stored files, encrypted backups",
            ],
            [
              "OVHcloud",
              "Hosts the Misty Cloud server and its database",
              "Account data and content",
            ],
            ["Mailjet", "Sending account email, such as setup keys, sign-in links, and space invitations", "Name, email address, email content"],
            [
              "Stripe",
              "Payments and tax for paid plans",
              "Email address, billing details, payment card",
            ],
            ["OpenRouter", "Answering Core, Misty's own assistant, on Misty Cloud", "What you ask Core and the context sent with it"],
            ["ElevenLabs", "Live transcription for Core on Misty Cloud, if you use it", "Your voice while you dictate to Core"],
            ["Google", "Sign in with Google, if you use it", "Name, email, profile picture"],
          ]}
        />
        <p>
          The services you choose yourself, such as your AI provider or an app
          you connect, aren't our service providers. Your computer
          talks to them directly on your own account, under their terms, as
          section 5 explains.
        </p>
        <p>We also share information:</p>
        <LegalList
          items={[
            "with the members of any space you share content with, including what that space shows of your agents;",
            "when required by law, such as a valid subpoena or court order, or when needed to protect someone's safety or our rights. Where allowed, we will tell you first;",
            "with a successor if Misty is transferred to a company we form or to a buyer. The successor must honor this policy, and we will notify you.",
          ]}
        />
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and local storage",
    inShort:
      "We only use what's needed to sign you in and remember your settings, so there's no cookie banner.",
    body: (
      <>
        <p>
          Our website and web app use only the cookies and browser storage
          strictly needed for them to work. We don't use advertising, analytics,
          or social-media cookies.
        </p>
        <LegalTable
          columns={["Name", "Type", "Purpose", "How long"]}
          rows={[
            [
              "Session cookies",
              "Cookie (first-party)",
              "Keep you signed in and protect your session",
              "Until you sign out or the session expires",
            ],
            [
              "misty-dpop",
              "IndexedDB",
              "Hold this browser's sign-in key, which can't be copied out, so your session works only in this browser",
              "Until you clear this site's data",
            ],
            [
              "misty-scroll-positions",
              "Session storage",
              "Restore your scroll position when you go back",
              "Until you close the tab",
            ],
            [
              "misty.google-sign-in",
              "Session storage",
              "Finish a Google sign-in started in this tab",
              "Until the sign-in finishes or you close the tab",
            ],
          ]}
        />
        <p>
          Because these are strictly necessary, privacy laws such as the EU
          ePrivacy Directive and UK PECR don't require a consent banner for
          them. If we ever add non-essential cookies, we will ask for your
          consent first and update this section.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep information",
    inShort:
      "While your account is open. After you delete it, it's removed 30 days later.",
    body: (
      <>
        <LegalList
          items={[
            "Account details and content: while your account is open.",
            "Spaces and files you delete: kept for 30 days, then removed.",
            "Agent channels: their threads, turns and working folders stay with the space until they're deleted there. A copy your computer opened stays on it until you delete it there.",
            "Agents in a space: an agent's definition, memory, and replies in channels stay with the space until they're deleted there. Its lines in the activity log stay with the space.",
            "After you delete your account: it's removed after 30 days. Then we delete your personal information or permanently anonymize it so it can't be linked to you.",
            "After a paid plan ends, whether cancelled or unpaid: the account and its spaces keep their data on the Free plan. To delete your account and its data, use your account settings or write to us.",
            "Backups: deleted data can remain in encrypted backups for up to 30 more days until they're overwritten.",
            "Content in spaces: content you added to a space other people still use stays with that space, attributed to a deleted user.",
            "Emails we send: our record of each one, with its address, is removed 30 days after it's sent.",
            "Server logs: kept for a limited period for security and troubleshooting.",
            "Billing records: kept as long as tax and accounting law requires, which can be up to 7 years.",
            "Support emails: kept as long as needed to help you and for our records.",
          ]}
        />
      </>
    ),
  },
  {
    id: "rights",
    title: "Your choices and rights",
    inShort:
      "You can see, correct, and delete your data, ask us for a copy, and turn off product update emails.",
    body: (
      <>
        <LegalList
          items={[
            `Get a copy: email ${supportEmail} from your account email and we'll send you a copy of your account data.`,
            "Correct: update your name, email, and profile picture in Account Settings.",
            "Your agents: delete an agent you made, or a thread with it, in its space at any time. Lines it already added to the activity log stay with the space.",
            "Delete: delete your account in Account Settings → Profile. You will first need to hand off or delete spaces you own that have other members.",
            "Opt out: turn off product update emails in Account Settings, or use the unsubscribe link in any email.",
          ]}
        />
        <p>
          Depending on where you live, you may also have the right to access,
          correct, delete, or receive a portable copy of your personal
          information, to restrict or object to how we process it, and to
          withdraw consent at any time. Email{" "}
          <LegalEmail address={supportEmail} /> from your account email to make
          a request. We will respond within 30 days, or sooner if your local law
          requires. We may need to verify your identity first. We won't treat
          you differently for exercising your rights.
        </p>
        <p>
          If you're in the EEA, UK, or Switzerland, you can also complain to
          your local data protection authority.
        </p>
      </>
    ),
  },
  {
    id: "legal-bases",
    title: "Legal bases (EEA and UK)",
    body: (
      <>
        <p>
          If you are in the EEA or UK, we process your personal information on
          these bases:
        </p>
        <LegalList
          items={[
            "Contract: to provide Misty under our Terms.",
            "Legitimate interests: to keep Misty secure, prevent abuse, and send essential service messages, balanced against your rights.",
            "Consent: for product update emails. You can withdraw consent at any time.",
            "Legal obligation: to respond to lawful requests.",
          ]}
        />
      </>
    ),
  },
  {
    id: "us-rights",
    title: "U.S. state privacy rights",
    body: (
      <>
        <p>
          Residents of California and other U.S. states with privacy laws have
          the rights described in section 9. In the past 12 months we have
          collected these categories of personal information, for the purposes
          in section 4: identifiers (name, email, IP address); internet
          activity limited to your use of Misty; commercial information, if you
          subscribe to a paid plan (your plan and payment history); and content
          you choose to store.
        </p>
        <p>
          We do not sell personal information or share it for cross-context
          behavioral advertising, and we have not done so in the past 12 months.
          We don't use sensitive personal information to infer characteristics
          about you. Since we don't sell or share data, there's nothing to opt
          out of, but we still honor Global Privacy Control signals. You can use
          an authorized agent to make a request on your behalf.
        </p>
      </>
    ),
  },
  {
    id: "transfers",
    title: "International transfers",
    body: (
      <p>
        Misty is operated from the United States, and our service providers may
        process information in the United States and other countries. When we
        transfer personal information from the EEA, UK, or Switzerland, we rely
        on our providers' Standard Contractual Clauses or other lawful transfer
        mechanisms.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        Misty is not directed at children under 13, or under 16 in the EEA and
        UK, and we don't knowingly collect their personal information. If we
        learn we have, we will delete the account and its data. If you believe a
        child is using Misty, contact <LegalEmail address={supportEmail} />.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy. We will change the "Last updated" date above,
        and if a change is material we will notify you by email or in Misty
        before it takes effect. We won't use information we already collected in
        a materially different way without your consent.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        Misty is operated by {operatorDescription}, who is responsible for your
        personal information (the "controller" under GDPR). Questions or
        requests: <LegalEmail address={supportEmail} />. See also our{" "}
        <LegalLink to="/terms">Terms of Service</LegalLink>.
      </p>
    ),
  },
];

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy policy"
      intro={
        <p className="text-page leading-7 text-muted-foreground">
          This policy explains what information Misty collects, why, who we
          share it with, and the choices you have. It applies to the Misty app,
          this website, and Misty Cloud. A self-hosted Misty server is run by
          its operator, not Misty, and that operator handles the data on it.
        </p>
      }
      highlights={[
        "We don't sell your data, show ads, or use advertising trackers.",
        "Neither our website nor the app has analytics or crash reporting.",
        "Agents' model calls go from your computer only to your engine's provider, and every agent turn runs on the computer of whoever asked. Core's requests go through your server to OpenRouter. A space keeps its agents, their memory, their agent channels, and their replies in channels.",
        "Spaces, agent channels included, are stored on the server you use, and calls pass through it. None of it is end-to-end encrypted. Your sign-ins are bound to your devices.",
        "Misty hosts no model and never sees your engines' keys. On Misty Cloud, Core is the only AI we charge for.",
        "If you subscribe to a paid plan, Stripe handles your card. We never see the full number.",
        "You can delete your account anytime in Account Settings, or email us for a copy of your data.",
      ]}
      sections={sections}
    />
  );
}
