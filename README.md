# Payneandcompany
A website for a Commercial Real Estate Development Company in Colorado Springs
www.payneandcompany.net

## Updating the For Lease section

Every space on the site is listed in **`listings.js`**. Instructions are at the top of that file.

- **Add a space:** copy an existing `{ ... }` block, paste it into the list, and change the details.
- **Photos:** upload them to the `images/` folder, then list them under `photos`. The first one is the cover photo.
  With no photos, the card shows a "Photos coming soon" panel.
- **Mark a space leased:** set `status: "Leased"`. To take a space off the site, delete its block or add `hidden: true`.
- **Filter buttons** (Retail / Office / …) are created from the `type` of each space.

Each space has its own link you can share, e.g. `payneandcompany.net/#space-2105-templeton-gap`.
