---
name: preview-local-site
description: Preview a static HTML/CSS/JS site (or any local web project) in the Browser pane when the project lives under a macOS-protected folder — Documents, Desktop, Downloads, iCloud Drive. Use this whenever the user asks to preview, check, view, or "see if it works" for a site/project under one of those folders, or when a plain file:// open or a Browser-pane dev server against that folder renders unstyled/broken (missing CSS, missing images, 404s for files that clearly exist on disk). Also use proactively any time you're about to preview a project and `pwd`/the project path starts with ~/Documents, ~/Desktop, ~/Downloads, or an iCloud Drive path — don't wait for it to fail first if you already know the path is protected.
---

# Preview a local site trapped under a protected folder

## Why this is needed

macOS's TCC privacy system protects `~/Documents`, `~/Desktop`, `~/Downloads`, and iCloud Drive from being read by sandboxed helper processes — even when your own shell has full access to them. The Browser pane's `preview_start` tool runs its dev server through such a helper. The result: `python3 -m http.server --directory ~/Documents/some-project` starts fine and even answers `curl` from a normal terminal, but every request the Browser pane itself makes 404s, because the sandboxed process silently can't list or read the directory.

The fix isn't a permission you can grant mid-session — it's to serve a copy of the project from a location the helper can already read: the session's scratchpad directory.

## Steps

1. **Confirm the project path is actually protected.** If it's under `~/Documents`, `~/Desktop`, `~/Downloads`, or iCloud Drive, assume this workaround is needed — don't waste a round-trip finding out the hard way, though it's a fine confirmation signal if you already tried and got unstyled/404 results.

2. **Copy the project into scratchpad.** Use the session's scratchpad directory (given in your system prompt) as the parent, and copy into a subfolder named after the project:
   ```bash
   mkdir -p "<scratchpad>/<project-name>-preview"
   cp -R "<source-project-dir>/." "<scratchpad>/<project-name>-preview/"
   ```
   This copy is a **disposable preview snapshot**, not the source of truth. Never edit files in the copy — always edit the originals under Documents/Desktop/Downloads, then re-run step 2 to refresh the preview before re-checking.

3. **Point `.claude/launch.json` at the copy.** `preview_start` reads named configs from `.claude/launch.json` in the current working directory. Create the file if it doesn't exist, or add a config block if it does — don't clobber other entries already there:
   ```json
   {
     "version": "0.0.1",
     "configurations": [
       {
         "name": "<project-name>-preview",
         "runtimeExecutable": "python3",
         "runtimeArgs": ["-m", "http.server", "4173", "--directory", "<scratchpad>/<project-name>-preview"],
         "port": 4173
       }
     ]
   }
   ```
   Pick a port (4173 is a reasonable default); if it's already taken by another config or a stale server, pick another free port (4174, 4175, ...) rather than fighting over one.

4. **Start the preview and check for a stale server first.** Call `preview_list` — if a server for this config name is already running (e.g. left over from a previous edit of `launch.json`), stop it with `preview_stop` before starting again, since editing `launch.json` doesn't restart an already-running server on that port. Then call `preview_start` with the config `name`.

5. **Verify it actually rendered, not just that it returned 200.** A styled-but-broken page and an unstyled black-text page are both "successful" HTTP responses. Screenshot the page and visually confirm styling/images loaded. Then check `read_console_messages` (errors only) and `read_network_requests` for real 404s/failures — but discount stale entries left over from your own earlier navigation attempts (e.g. a `/index.html` 404 from before you fixed a routing issue is noise, not a bug in the site).

## When re-previewing after edits

The user will edit files in the original Documents/Desktop/Downloads location, not the scratchpad copy. Before re-checking, re-run the `cp -R` from step 2 to refresh the snapshot — the running `http.server` will pick up the new files immediately since it just serves whatever's on disk at request time, no restart needed.
