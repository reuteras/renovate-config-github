// Renovate postUpgradeTask for remnux-tools (see .github/workflows/renovate.yml).
// After Renovate has bumped ARKIME_VERSION in bin/common.sh, write the SHA-256
// digests GitHub publishes for that release's .deb packages to
// files/arkime.sha256. Runs in the repo being updated. Standard library only.

const fs = require("node:fs");

const VERSION_FILE = "bin/common.sh";
const CHECKSUM_FILE = "files/arkime.sha256";

async function main() {
    const text = fs.readFileSync(VERSION_FILE, "utf8");
    const version = /^ARKIME_VERSION="(\d+\.\d+\.\d+)"$/m.exec(text)?.[1];
    if (!version) {
        throw new Error(`${VERSION_FILE} has no valid ARKIME_VERSION`);
    }
    if (!fs.existsSync(CHECKSUM_FILE)) {
        throw new Error(`${CHECKSUM_FILE} does not exist`);
    }

    const url = `https://api.github.com/repos/arkime/arkime/releases/tags/v${version}`;
    const headers = { Accept: "application/vnd.github+json" };
    // Optional: raises the API rate limit (set in renovate.yml)
    const token = process.env.SCRIPTS_GITHUB_TOKEN;
    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }
    const res = await fetch(url, {
        headers,
        signal: AbortSignal.timeout(30000),
    });
    if (!res.ok) {
        throw new Error(`${url}: HTTP ${res.status}`);
    }
    const { assets } = await res.json();

    const prefix = `arkime_${version}-`;
    const lines = [];
    for (const { name, digest } of assets) {
        if (!name.startsWith(prefix) || !/^[\w.-]+\.deb$/.test(name)) {
            continue;
        }
        const sha = /^sha256:([0-9a-f]{64})$/.exec(digest ?? "")?.[1];
        if (!sha) {
            throw new Error(`no valid SHA-256 digest for ${name}`);
        }
        lines.push({ name, sha });
    }
    if (lines.length === 0) {
        throw new Error(`no Arkime packages found for ${version}`);
    }

    lines.sort((a, b) => (a.name < b.name ? -1 : 1));
    fs.writeFileSync(
        CHECKSUM_FILE,
        lines.map(({ name, sha }) => `${sha}  ${name}\n`).join(""),
    );
    console.log(`${CHECKSUM_FILE}: ${lines.length} packages for ${version}`);
}

main().catch((err) => {
    console.error(err.message);
    process.exit(1);
});
