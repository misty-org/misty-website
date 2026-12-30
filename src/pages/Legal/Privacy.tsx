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
          "Your agents' model calls never reach our servers. They go from your computer straight to your engine's provider. Section 2 explains what the server keeps about your agents.",
        ]}
      />
    ),
  },
  {
    id: "collect",
    title: "Information we collect",
    inShort:
      "Your account details and the devices you sign in on, what you put in your spaces, your Bots, a list of your workspaces, your agent chats, the memory you save, and basic technical data needed to run the service.",
    body: (
      <>
        <LegalSubheading>Information you give us</LegalSubheading>
        <LegalList
          items={[
            <>
              <strong className="font-medium text-cream-bright">Account details:</strong>{" "}
              your name, email address, password (stored only as a secure
              hash), and profile picture if you add one. If you sign in with
              Google, we receive your name, email address, and profile picture
              from Google.
            </>,
            <>
              <strong className="font-medium text-cream-bright">Your spaces:</strong>{" "}
              the messages, direct messages, projects and tasks, artifacts (with
              every version kept until someone deletes it), shared workspaces
              and their agent chats, memory shared with
              the space, and other material you or your agents add to a space.
              Only people in the space can open them, and a direct message or
              private channel only the people in it, which the server checks on
              every request. They aren't end-to-end encrypted. While you're in a
              space, its members can see that you're there, when you're typing,
              and where in the space you are, such as a voice channel, but never
              what's inside it. We don't store that. Calls run through the
              server you use, encrypted in transit but not end-to-end, so on
              Misty Cloud we could technically access a call while it's
              happening. Nothing of a call is kept. Your screen is shared only
              when you start sharing it.
            </>,
            <>
              <strong className="font-medium text-cream-bright">Your agents:</strong>{" "}
              Your Bots and personal agents belong to you, not to a space, and
              their chats are private to your account by default. They run on
              your computer. So you can read and continue your chats on your
              other devices, the server keeps each Bot's name and picture, the
              names of your workspaces and their Git branches and folder paths,
              and your agent chats: the title, engine, status and computer of
              each, what you and the agent wrote, and the steps it took, which
              can include command output and parts of files. Before a chat is
              uploaded, your computer removes passwords and keys it recognizes,
              strips paths outside the chat's folder, and shortens long output.
              It can't recognize every secret, so keep them out of your chats.
              You can explicitly share a Build chat view-only with chosen people
              in one space (off by default, and you can end it at any time; Bot,
              helper, and page chats can't be shared). Sharing a Build chat
              strips local paths, outside file names, and recognized secrets
              from older and new turns; viewers can read it and copy it into
              their own agent, never write in it or control your agent, and it
              never enters the space's memory or search. Any copy a viewer makes
              stays in their own account. If a Build chat runs in its own VM,
              you can also let chosen people of that space work in it (off by
              default). What they write, steer, stop, or approve there is stored
              with their name and the time and shown to everyone the chat is
              shared with, along with who is looking at it and typing. Their
              messages use your agent account, and a preview of the app they
              build passes through our server to them without being stored. In
              a shared workspace, everyone in it
              can read its chats and queue messages to run on their own
              computer; only the sender answers what their agent asks unless the
              sender turns on teammate answers to plain questions for that
              workspace (permission requests, secrets, and plans always stay
              with the sender). When someone asks one of your Bots something in
              a space, the server keeps its draft reply for you, and the reply
              you post is kept in that channel like any message.
            </>,
            <>
              <strong className="font-medium text-cream-bright">Memory:</strong>{" "}
              what you or your agents save to memory is stored on the server you
              use as plain text. Private memory can be opened only by your
              account. Memory you share with a space can be read by its members
              and by the Bots they use there.
            </>,
            <>
              <strong className="font-medium text-cream-bright">Billing details:</strong>{" "}
              if you subscribe to a paid plan, Stripe collects your payment
              card and billing address, and uses the address to work out sales
              tax or VAT. We receive your email address and Stripe's records of
              your subscription, such as its status, billing date, and any
              refunds or disputes, never the full card number.
            </>,
            <>
              <strong className="font-medium text-cream-bright">Support messages:</strong>{" "}
              anything you send us by email.
            </>,
          ]}
        />
        <LegalSubheading>Information created when you use Misty</LegalSubheading>
        <LegalList
          items={[
            <>
              <strong className="font-medium text-cream-bright">Usage:</strong>{" "}
              the storage you use, and how many spaces you have and how
              many people are in them, which we need to apply your plan's
              limits. Web search is done by your engine on your computer, so
              search terms never reach us.
            </>,
            <>
              <strong className="font-medium text-cream-bright">Sessions:</strong>{" "}
              for each device you sign in on, its name, its system and app
              version, when it was last used, and a fingerprint of the key it
              signs in with. We use them to keep you signed in, to show you
              where you're signed in, and to tell you when a new device signs
              in. If you turn on two-factor authentication, we keep your
              authenticator key, encrypted, and your backup codes, only as
              hashes.
            </>,
            <>
              <strong className="font-medium text-cream-bright">Technical data:</strong>{" "}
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
      "Spaces, agent chats and memory are stored on the server you use, and calls pass through it. None of this is end-to-end encrypted, so on Misty Cloud we can technically access it. Encryption in transit and access checks protect it. Your keys stay on your computer.",
    body: (
      <>
        <LegalTable
          columns={["Data", "How it's protected", "Can Misty read it?"]}
          rows={[
            [
              "Spaces: messages, direct messages, projects and tasks, artifacts and every version, shared workspaces and their chats, and shared memory",
              "Encrypted in transit (TLS); stored on the server you use and readable only by the people who can open them there, checked on every request",
              "Yes. Needed for search, previews, sharing, and export",
            ],
            [
              "Your private memory, your Bots, and the list of your workspaces",
              "Encrypted in transit (TLS); stored on the server you use and readable only by your account, checked on every request",
              "Yes. Needed to show them on your other devices",
            ],
            [
              "Your agent chats",
              "Encrypted in transit (TLS); stored on the computer they run on and on the server you use. Readable only by your account by default, or by chosen people in one space when you explicitly share a Build chat, checked on every request",
              "Yes. Needed to show them on your other devices and to anyone you share a Build chat with",
            ],
            [
              "Calls",
              "Encrypted in transit between each computer and the server, which passes them on to the people in the call; not end-to-end encrypted. Nothing is kept",
              "Yes. The server passes them on, so we could technically access a call while it's happening",
            ],
            [
              "AI requests and web searches",
              "Sent from your computer by your engine straight to its provider, encrypted in transit (TLS)",
              "No. The requests don't pass through Misty, but the provider handling them can read them. What's said in the chat is stored as described above",
            ],
            [
              "Your engines' sign-ins, provider keys, voice keys, and sign-ins for the apps and MCP servers you connect",
              "Kept on your computer. Keys and sign-ins you give Misty are in your system keychain",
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
          Because spaces, agent chats, memory, and calls are not end-to-end encrypted, we (and
          anyone who gained unauthorized access to our systems) could
          technically access them on Misty Cloud. Anyone with access to your
          computer could read the agent chats and folders on it. We only access what we hold when needed to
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
          "to provide Misty: spaces, sharing, search, and your agents and memory on each of your devices;",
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
          Misty hosts no model and supplies no
          model access. The AI is your own: an engine such as Claude Code, Codex, or
          Antigravity, signed in with your own account or a provider key you
          set up for it. Agents run on your computer, and your engine sends the
          content needed for each request straight to its provider. Depending
          on what you ask, this can include your prompt, the chat so far, saved memory, files
          on your computer or in a space's artifacts, and web pages and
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
          Buddy can listen, look at your screen, and act on your computer when
          you allow it. It understands speech and speaks on your computer by
          default. What you ask, and the pictures of your screen it needs, go to
          your engine's provider. If you add your own key for a cloud voice,
          such as OpenAI or ElevenLabs, your computer sends the text of Buddy's
          replies straight to that provider.
        </p>
        <p>
          Agents can use the apps and MCP servers you connect. You connect one
          through its own sign-in, on its maker's page, and its tokens stay in
          your computer's keychain. They don't pass through our servers.
        </p>
        <p>
          Only the content needed for the feature you use is sent. If you don't
          want content processed by AI providers, don't use AI features on it,
          don't add it to spaces where other members use AI, and don't share a
          Build chat containing it.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who we share information with",
    inShort:
      "Only the service providers we need to run Misty, the people you share spaces or Build chats with, and the authorities when legally required.",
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
            "with the members of any space you share content with, including what your agents post there and the chats of any shared workspace, and with the chosen people in a space you explicitly share a Build chat with view-only;",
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
            "Your agent chats: while your account is open, or until you delete them. If you shared a Build chat view-only, ending the share, leaving the space, or deleting the chat or your account ends viewers' access right away, though any copy a viewer already made stays in their own account.",
            "Your Bots, workspaces and private memory: while your account is open, or until you delete them.",
            "Memory shared with a space: it stays with the space until it's withdrawn there.",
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
            `Get a copy: in the Misty app, open Settings, then Profile, and export your data, or email ${supportEmail} from your account email.`,
            "Correct: update your name, email, and profile picture in Account Settings.",
            "Your agents: stop sharing a Build chat or letting someone work in it, or delete a Bot, a chat, or anything saved to memory in Misty at any time. Ending a share or deleting a shared Build chat removes viewers' access right away, though any copy they already made stays in their own account; what an agent already posted in a space stays with the space.",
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
          subscribe to a paid plan (your plan and payment history); and the
          content you store in Misty, including your agent chats.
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
      lastUpdated={legalInfo.privacyUpdated}
      intro={
        <p className="text-body text-cream-muted">
          This policy explains what information Misty collects, why, who we
          share it with, and the choices you have. It applies to the Misty app,
          this website, and Misty Cloud. A self-hosted Misty server is run by
          its operator, not Misty, and that operator handles the data on it.
        </p>
      }
      highlights={[
        "We don't sell your data, show ads, or use advertising trackers.",
        "Neither our website nor the app has analytics or crash reporting.",
        "Agents run on your own computers, and their model calls go straight to your engine's provider. The server you use stores your chats, Bots, and memory so you can open them on your other devices; personal chats stay private unless you explicitly share a Build chat view-only in a space.",
        "Spaces, agent chats and memory are stored on the server you use, and calls pass through it. None of it is end-to-end encrypted. Your sign-ins are bound to your devices.",
        "Misty hosts no model and never sees your engines' keys.",
        "If you subscribe to a paid plan, Stripe handles your card. We never see the full number.",
        "You can delete your account anytime in Account Settings, or email us for a copy of your data.",
      ]}
      sections={sections}
    />
  );
}
