<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Document screens take an id in the URL and must show the 404 page for an unknown id, so a bad link never renders an empty card.
- All sample document values live in `src/lib/documents.ts` and are the only source for card screens, QR payloads and tests — one place to change a name or number.
- Wallet tiles use their own colour tokens (`--wallet-id`, `--wallet-licence`) instead of the promo header colours, because white text needs WCAG AA contrast while the marketing graphic keeps the reference's exact tones.
- QR codes render through `react-qr-code` (SVG, safe for server rendering); do not add a canvas-based QR library.
- Keep interactive wallet document views separate from the fixed-size promo phone artwork so document controls work at native screen sizes without altering the reference graphic.
- The official-style interface must always identify itself as an unofficial demo and must not offer government authentication, issuance or verification, because all documents are fictional.
