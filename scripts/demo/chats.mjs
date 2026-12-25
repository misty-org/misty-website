/** Who the demo is about, the workspaces they have, and what they talked about with their agents. */
export const people = [
  {
    name: "Ana",
    username: "ana",
    email: "ana@mistysys.com",
    computer: "Ana's MacBook",
    workspaces: [
      {
        name: "misty",
        chats: [
          {
            engine: "claude",
            title: "What happens when my laptop is closed?",
            turns: [
              [
                "wait what happens if i send something to a bot and my laptop is closed",
                "It waits. The job stays on the computer you picked and starts when that computer is back online.",
              ],
              [
                "ok so it doesn't just move to another one?",
                "No. You can send it to another computer yourself, but Misty never moves it for you.",
              ],
              ["good. that's how i want it", "Then there's nothing to change. It already works that way."],
            ],
          },
          {
            engine: "codex",
            title: "Explain Keep and Undo to me",
            turns: [
              [
                "how does keep and undo work when an agent edits my files",
                "The edit is saved right away, so tests can run on it. You then see each change in the file and choose Keep or Undo.",
              ],
              [
                "and if i'm typing in the same file?",
                "Both get merged. You only have to choose when you and the agent changed the same lines.",
              ],
            ],
          },
        ],
      },
      {
        name: "misty-ui",
        chats: [
          {
            engine: "claude",
            title: "Which bot looks do we have?",
            turns: [
              [
                "how many looks do we have for bots right now",
                "Nine. They're all little shapes with eyes: orbs, squircles, a cloud, a gumdrop, a pillow and a drop.",
              ],
              ["which one is the pink one", "The gumdrop."],
              ["cute. let's use that one for the website", "Good pick. It's easy to spot next to the teal and blue ones."],
            ],
          },
        ],
      },
      {
        name: "misty-website",
        chats: [
          {
            engine: "claude",
            title: "Make the agents part simpler",
            turns: [
              [
                "how about this. for the agents part we just show a real chat, nothing fancy",
                "I like that. One window, one short chat, and people get it right away.",
              ],
              [
                "yeah and no small cards. it looks like a template",
                "Agreed. I'd keep one line above the window and let the picture do the rest.",
              ],
              ["ok let's do that", "On it. I'll start with the headline, then we can look at it together."],
            ],
          },
          {
            engine: "codex",
            title: "Check the prices",
            turns: [
              [
                "what are the prices on the site right now",
                "Plus is $8 a month or $80 a year. Pro is $20 a month or $200 a year.",
              ],
              ["perfect", "Both yearly prices work out to two months free, if you want to say that on the page."],
            ],
          },
        ],
      },
    ],
  },
  {
    name: "Mark",
    username: "mark",
    email: "mark@mistysys.com",
    computer: "Mark's MacBook",
    workspaces: [
      {
        name: "misty-server",
        chats: [
          {
            engine: "claude",
            title: "Do we keep people's files?",
            turns: [
              [
                "when i open a file from my other computer does the server keep a copy",
                "No. It passes through the server and is never stored there.",
              ],
              [
                "and the other computer can still say no?",
                "Yes. Each request is for one computer, and that computer checks its own access first.",
              ],
              ["ok good. just wanted to be sure", "Makes sense. It's worth saying on the website too."],
            ],
          },
          {
            engine: "codex",
            title: "New device sign in",
            turns: [
              [
                "i signed in on a new laptop and it's asking me to confirm it. is that right",
                "Yes. A new device can't read anything until you confirm it on one you already trust.",
              ],
              ["what about the very first one", "The first one is trusted on its own, since there's nothing else to confirm it with."],
            ],
          },
        ],
      },
      {
        name: "misty-cli",
        chats: [
          {
            engine: "claude",
            title: "Start the server on my laptop",
            turns: [
              [
                "what do i run to get the server going locally",
                "Run `misty server up`. It starts everything and tells you when it's ready.",
              ],
              ["and to stop it", "`misty server down`. Your data stays unless you ask it to delete that too."],
              ["nice, that's easy", "That's the idea."],
            ],
          },
        ],
      },
      {
        name: "misty",
        chats: [
          {
            engine: "codex",
            title: "Can the phone run agents?",
            turns: [
              [
                "can i start an agent from my phone",
                "Yes. You send the message from your phone, and one of your computers does the work.",
              ],
              ["so the phone never runs it", "Right. The phone shows you the chat and lets you answer. The agent stays on your computer."],
              ["ok that's all i needed", "Anytime."],
            ],
          },
        ],
      },
    ],
  },
];
