import { Button, ColumnBrowser, Mark, StateMark, Surface, Text, type ColumnBrowserRow } from "@misty/ui";
import { FileText, Folder, HardDrive, Image, Laptop, Table2 } from "lucide-react";
import { Live } from "../Bento";
import { useTicks } from "../use_live";
import { Face } from "./demo";

const none = () => {};
const folder = (label: string): ColumnBrowserRow => ({ id: label, label, icon: <Folder />, folder: true });
const file = (label: string, icon = <FileText />): ColumnBrowserRow => ({ id: label, label, icon, folder: false });
const HOME = [folder("Shop"), folder("Photos"), folder("Taxes"), folder("Travel"), file("Ideas.md"), file("To do.md")];
const INSIDE: Record<string, ColumnBrowserRow[]> = {
  Shop: [folder("Launch"), file("Orders.csv", <Table2 />), file("Prices.csv", <Table2 />), file("Sizes.md"), file("Returns.md"), file("Logo.png", <Image />)],
  Photos: [file("Harbor.jpg", <Image />), file("Tide mug.jpg", <Image />), file("Lamp.jpg", <Image />), file("Blanket.jpg", <Image />), file("Team.jpg", <Image />)],
  Launch: [file("Plan.md"), file("Email.md"), file("Banner.png", <Image />), file("Guests.csv", <Table2 />), file("Prices.md")],
};
const PLACES = [
  ["This Mac", <Laptop key="mac" aria-hidden />], ["Mac mini", <HardDrive key="mini" aria-hidden />],
  ["Google Drive", <Mark key="drive" of="google-drive" size={16} aria-hidden />], ["Dropbox", <Mark key="dropbox" of="dropbox" size={16} aria-hidden />],
] as const;
/** Which place is open, then the folders opened in it. */
const TOUR: [number, string[]][] = [[0, ["Shop"]], [0, ["Shop", "Launch"]], [0, ["Shop", "Launch", "Plan.md"]], [1, ["Photos"]], [1, ["Photos", "Tide mug.jpg"]], [2, ["Shop"]], [2, ["Shop", "Launch"]]];

/** A walk through folders on this Mac, another computer and a cloud drive. */
export function FilesLive() {
  const [ref, tick] = useTicks<HTMLDivElement>(1000, 3);
  const [place, path] = TOUR[tick % TOUR.length];
  const columns = [HOME, ...path.flatMap(name => INSIDE[name] ? [INSIDE[name]] : [])]
    .map((rows, index) => ({ id: String(index), rows: index || !place ? rows : rows.slice(0, 5 - place), selected: path.slice(index, index + 1) }));
  return (
    <Live says="Files, with this Mac, another computer and two cloud drives in the sidebar, opening one folder after another.">
      <div ref={ref} className="live-files">
        <div>
          {PLACES.map(([name, icon], index) => (
            <Surface key={name} tone={index === place ? "active" : "none"} radius="lg">{icon}<Text size="control" tone={index === place ? "bright" : "default"}>{name}</Text></Surface>
          ))}
        </div>
        <ColumnBrowser label="Folders" columns={columns} onSelect={none} onOpen={none} />
      </div>
    </Live>
  );
}

const DRIVES = [["Google Drive", "google-drive"], ["OneDrive", "onedrive"], ["Dropbox", "dropbox"], ["S3", "aws"]] as const;

/** Cloud drives connecting one after another. */
export function DrivesLive() {
  const [ref, tick] = useTicks<HTMLDivElement>(900, 5);
  const step = tick % 9;
  return (
    <Live says="Google Drive, OneDrive, Dropbox and S3, each connected to Files.">
      <div ref={ref} className="live-cards live-drives">
        {DRIVES.map(([name, mark], index) => (
          <Surface key={name} tone={step > index ? "active" : "card"} edge="hairline" radius="xl" className="transition-colors duration-500">
            <Mark of={mark} size={28} aria-hidden />
            <span className="flex items-center gap-1"><Text size="control" weight="medium" tone="bright">{name}</Text>{step > index && <StateMark kind="online" />}</span>
          </Surface>
        ))}
      </div>
    </Live>
  );
}

/** An agent asks for a folder, and a person says yes. */
export function AskLive() {
  const [ref, tick] = useTicks<HTMLDivElement>(1300, 1);
  const step = tick % 5;
  return (
    <Live says="Claude Code asks to open the Photos folder, with buttons to say no or allow it.">
      <div ref={ref} className="live-pad">
        <div className="live-row">
          <Face who="Claude Code" />
          <Text size="control" weight="medium" tone="bright" className="flex-1">{step < 3 ? "Can I open your Photos folder?" : "Thanks, I’ll add them to the shop."}</Text>
          <StateMark kind={step < 3 ? "waiting" : "working"} />
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="quiet">Don’t allow</Button>
          <Button variant="primary">{step < 3 ? "Allow" : "Allowed"}</Button>
        </div>
      </div>
    </Live>
  );
}
