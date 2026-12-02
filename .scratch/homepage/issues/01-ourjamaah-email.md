# Set up an @ourjamaah.org email on Fastmail

Status: resolved
Type: task

The homepage's "Get involved" and "help build this" links need a contact address. Nothing in
`../brand/ACCOUNTS.md` is live for this yet.

## Steps

1. In Fastmail, add `ourjamaah.org` as a domain and create the address `salam@ourjamaah.org`.
2. In Cloudflare DNS for `ourjamaah.org`, add the MX, SPF, DKIM and DMARC records Fastmail lists.
   Cloudflare Email Routing can't run on the same domain at the same time; use one or the other.
3. Send and receive a test message.
4. Add the address to `../brand/ACCOUNTS.md` (Email row → Active) and to `COPY.md` if it should
   appear in bios.

## Watch out

- Our Jamaah must not depend on one person. A personal Fastmail account is fine to start; note in
  the password manager who can get in, and plan a second admin or a shared mailbox later.

## Answer

Done 2026-12-02. `ourjamaah.org` added to Fastmail with `salam@ourjamaah.org`, and every other
address at the domain goes to the same inbox (Fastmail's "sent to me" catch-all). MX, DKIM (3
CNAMEs, not proxied), SPF and a monitor-only DMARC (`p=none`) added in Cloudflare DNS; Fastmail's
check shows all green. A test to a made-up address arrived in the inbox. `../brand/ACCOUNTS.md`
Email row updated (not committed in the brand repo).
