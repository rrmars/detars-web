#!/bin/sh
# DeTars installer for macOS (Apple silicon).
#   curl -fsSL https://get.detars.xyz/install.sh | sh
# Reads the published stable manifest, downloads the notarized DMG (GitHub,
# then the mirror if GitHub is unreachable), checks its SHA-256 and copies
# DeTars.app into /Applications (or ~/Applications when /Applications is not
# writable). Nothing else on the system is changed.
set -eu

say() { printf '%s\n' "$*"; }
fail() { printf 'DeTars install: %s\n' "$*" >&2; exit 1; }

[ "$(uname -s)" = "Darwin" ] || fail "this installer is for macOS. For Windows, download the setup from https://detars.xyz/download/"
[ "$(uname -m)" = "arm64" ] || fail "this build is for Apple silicon (M-series) Macs; Intel is not available yet."

tmp=$(mktemp -d "${TMPDIR:-/tmp}/detars-install.XXXXXX")
# Mount on the system's own per-user temp volume: hdiutil cannot mount onto
# some external/ownerless volumes even when TMPDIR points there.
mnt=$(mktemp -d "$(getconf DARWIN_USER_TEMP_DIR 2>/dev/null || echo /tmp)/detars-mnt.XXXXXX")
cleanup() { hdiutil detach "$mnt" -quiet >/dev/null 2>&1 || true; rmdir "$mnt" 2>/dev/null || true; rm -rf "$tmp"; }
trap cleanup EXIT INT TERM

fetch() { curl -fL --proto '=https' --connect-timeout 20 --retry 3 --retry-delay 2 "$@"; }

say "Checking the latest DeTars release..."
fetch -s -o "$tmp/manifest.json" "https://get.detars.xyz/manifest.json" \
  || fetch -s -o "$tmp/manifest.json" "https://github.com/rrmars/detars-releases/releases/latest/download/detars-update-stable.json" \
  || fail "could not read the release manifest. Check your network and try again."

field() { plutil -extract "$1" raw -o - "$tmp/manifest.json"; }
version=$(field version)
i=0
while :; do
  plat=$(field "artifacts.$i.platform" 2>/dev/null) || fail "no macOS build listed in the manifest."
  arch=$(field "artifacts.$i.arch")
  [ "$plat" = "macos" ] && [ "$arch" = "arm64" ] && break
  i=$((i + 1))
done
file=$(field "artifacts.$i.fileName")
sha=$(field "artifacts.$i.sha256")
url=$(field "artifacts.$i.downloadUrl")

say "Downloading DeTars $version ($file)..."
dmg="$tmp/$file"
ok=0
for src in "https://get.detars.xyz/mac/$version?via=github" "https://get.detars.xyz/mac/$version?via=mirror" "$url" "https://hk.gh-proxy.org/$url"; do
  if fetch -# -C - -o "$dmg" "$src"; then ok=1; break; fi
  say "That route did not finish; trying the next one..."
done
[ "$ok" = 1 ] || fail "download failed on every route. Try again later or download from https://detars.xyz/download/"

got=$(shasum -a 256 "$dmg" | awk '{print $1}')
[ "$got" = "$sha" ] || fail "checksum mismatch (expected $sha, got $got). The file was not installed."
say "Checksum verified."

mkdir -p "$mnt"
hdiutil attach "$dmg" -nobrowse -readonly -quiet -mountpoint "$mnt" || fail "could not open the disk image."
[ -d "$mnt/DeTars.app" ] || fail "DeTars.app not found in the disk image."

if [ -n "${DETARS_INSTALL_DIR:-}" ]; then dest="$DETARS_INSTALL_DIR"; mkdir -p "$dest"
elif [ -d "$HOME/Applications/DeTars.app" ]; then dest="$HOME/Applications"   # update the copy already in use
elif [ -w /Applications ]; then dest=/Applications
else dest="$HOME/Applications"; mkdir -p "$dest"; fi
if [ -d "$dest/DeTars.app" ] && pgrep -xq DeTars; then
  fail "DeTars is running. Quit it first (DeTars menu > Quit), then run this command again. Your existing copy was not changed."
fi
rm -rf "$dest/DeTars.app.installing"
ditto "$mnt/DeTars.app" "$dest/DeTars.app.installing"
rm -rf "$dest/DeTars.app"
mv "$dest/DeTars.app.installing" "$dest/DeTars.app"

say "DeTars $version installed in $dest. Open it from Launchpad or run: open -a DeTars"
