YEAR OF THE GOAT WISHING TREE, for Cloudflare (free, no domain needed)

Everyone who opens your link shares the same tree.

THE EASY WAY, IN YOUR BROWSER
1. On GitHub, press Fork to make your own copy of this repository.
2. In the Cloudflare dashboard, open Workers & Pages and check "Your subdomain". Press
   Change if you don't want that name in your address.
3. Press Create application, choose GitHub, sign in, and pick your copy.
4. Fill in the settings. The name must be exactly this, or the build fails:
      Project name:     wishing-tree
      Build command:    (leave empty)
      Deploy command:   npx wrangler deploy
      Root directory:   cloudflare
   Press Save and Deploy.
5. Open the new wishing-tree app, then Settings, then Variables and Secrets, then Add.
   Type: Secret. Name: KEEPER_PASSWORD. Value: your own password, 12 characters or more.
   Press Deploy.
6. Open the address it shows, and hang a wish.
After that, any change you save on GitHub goes live by itself. Wishes are kept.

THE OTHER WAY, WITH COMMANDS
These steps are for a Mac. On Windows, use PowerShell instead of Terminal.

1. MAKE A FREE CLOUDFLARE ACCOUNT
   Sign up at https://dash.cloudflare.com/sign-up and confirm your email.

2. CHOOSE YOUR PUBLIC NAME FIRST
   In the Cloudflare dashboard, open Workers & Pages. Find "Your subdomain" and press
   Change. Pick something neutral, such as mytree2027. Everyone sees it in your address:
   wishing-tree.mytree2027.workers.dev
   Check it even if one is already filled in, because it may contain your own name.

3. INSTALL NODE.JS
   Download the LTS version from https://nodejs.org and install it. You need 22.19 or newer.

4. OPEN THIS FOLDER IN TERMINAL
   Open Terminal, type cd and a space, drag this folder into the window, press Enter.

5. PUT IT ONLINE
   Run these one at a time:

      npm install
      npx wrangler login
      npm run go-live

   The second one opens your browser. Press Allow. The last one prints your address.

6. SET YOUR PASSWORD
      npm run set-password

   Type a password of 12 characters or more, and press Enter. It's stored at Cloudflare,
   not in this folder or in the page, so nobody can find it by viewing the source.

7. TRY IT
   Open your address, hang a wish, and check that you can see it on another phone.

SEND PERSONAL GREETINGS
Press the small red packet button at the top right, type their name and yours, and press
Copy link. Switch the page to Chinese first if they read Chinese. They see a red packet
with their name on it, then the tree. The names are only inside the link.

REMOVE A BAD WISH
Open your address with /#keeper at the end and type your password. Press Delete, then
"Sure?". After 8 wrong passwords you're locked out for an hour, and so is everyone else
on the same internet connection. People can remove their own wish from the same device.

CHANGE THE SETTINGS
Open src/settings.js to change the first wish, add blocked words, or make every new wish
wait for you (checkFirst: true). Then run npm run go-live again. Wishes are kept.
The first wish is only used the very first time, so change it before step 5.

KEEP A COPY OF THE WISHES
Open your address with /api at the end and save that page. It holds the newest 500.

GOOD TO KNOW
- Don't change "name" in wrangler.jsonc once you're live. That starts a new, empty tree.
- The free plan has a daily limit. If you ever hit it, wishes stop loading until 8am
  Malaysia time. Family and a community group shouldn't get near it.
- Cloudflare can't email you about new wishes in this version.

WHAT IT STORES
The wish, the name, the design and the time. To stop spam it also keeps a scrambled form
of the sender's IP address, cleared after an hour the next time someone writes.
