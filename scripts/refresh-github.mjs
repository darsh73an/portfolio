import { rename, writeFile } from "node:fs/promises";

const handle = process.argv[2] ?? "darsh73an";
if (!/^[a-z\d-]{1,39}$/i.test(handle))
  throw new Error("Invalid GitHub handle.");

const endpoint = `https://github.com/users/${handle}/contributions`;
const options = { signal: AbortSignal.timeout(25_000) };
const [calendar, account] = await Promise.allSettled([
  fetch(endpoint, options).then(async (response) => {
    if (!response.ok)
      throw new Error(`GitHub calendar returned ${response.status}`);
    return response.text();
  }),
  fetch(`https://api.github.com/users/${handle}`, options).then(
    async (response) => {
      if (!response.ok)
        throw new Error(`GitHub profile returned ${response.status}`);
      return response.json();
    },
  ),
]);

if (calendar.status === "rejected") throw calendar.reason;

const data = calendar.value;
const tooltips = new Map(
  Array.from(
    data.matchAll(
      /for="(contribution-day-component-[^"]+)"[^>]*>((?:No|[\d,]+) contributions?) on /g,
    ),
    ([, id, text]) => [
      id,
      text.startsWith("No")
        ? 0
        : Number(text.split(" ")[0].replaceAll(",", "")),
    ],
  ),
);
const days = Array.from(
  data.matchAll(
    /data-date="(\d{4}-\d{2}-\d{2})" id="(contribution-day-component-[^"]+)" data-level="([0-4])"/g,
  ),
  ([, date, id, level]) => ({
    date,
    level: Number(level),
    count: tooltips.get(id),
  }),
).sort((left, right) => left.date.localeCompare(right.date));
const firstDay = days[0];
const lastDay = days.at(-1);
if (
  !firstDay ||
  !lastDay ||
  days.length < 350 ||
  days.some(
    (day, index) =>
      day.count === undefined ||
      (index > 0 &&
        Date.parse(day.date) - Date.parse(days[index - 1].date) !== 86_400_000),
  )
) {
  throw new Error(
    "GitHub returned an incomplete or unrecognized contribution calendar. The previous snapshot is preserved.",
  );
}

const snapshot = {
  source: `https://github.com/${handle}`,
  endpoint,
  fetchedAt: new Date().toISOString(),
  publicRepositories:
    account.status === "fulfilled" &&
    account.value.login?.toLowerCase() === handle.toLowerCase() &&
    Number.isInteger(account.value.public_repos)
      ? account.value.public_repos
      : null,
  days,
};
const output = new URL("../lib/github-snapshot.json", import.meta.url);
const temp = new URL("../lib/github-snapshot.json.tmp", import.meta.url);
await writeFile(temp, JSON.stringify(snapshot) + "\n");
await rename(temp, output);
console.log(
  `Saved ${days.length} GitHub contribution days through ${lastDay.date}.`,
);
