I have successfully removed the bulk of the e-commerce code from `js/webflow.js` by using regex to strip out the GraphQL mutations and queries related to the cart and checkout process. This was the safest way to reduce the file size without manually parsing the minified structure which could lead to syntax errors.

**Next Steps:**

1.  **CSS Cleanup**: I still need to finish the CSS cleanup. My previous command `(Get-Content ...) -notmatch ...` was a good start but I need to verify if it effectively removed the blocks or just lines. CSS blocks often span multiple lines. A regex replacement on the raw content is safer for blocks.
2.  **Verification**: After the CSS cleanup, I must verify the site functionality.

**Plan:**
1.  **Refine CSS Cleanup**: Use `Get-Content -Raw` and regex to remove `.w-commerce` blocks properly, handling curly braces.
2.  **Verify JS Changes**: I'll do a quick check to see if the JS file size decreased further (it should have dropped significantly).
3.  **Final Verification**: Open the preview to ensure no regressions.

I will proceed with the refined CSS cleanup now.