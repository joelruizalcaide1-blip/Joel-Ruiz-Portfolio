# Joel Ruiz Portfolio — Mobile v27

This is the Vite/React version of the portfolio. The desktop layout is kept unchanged; mobile adjustments are isolated in the mobile override CSS files.

## Run in VS Code

1. Open this project folder in VS Code.
2. Open the integrated terminal.
3. Run `npm install` (this installs the required `lenis` module and the other dependencies).
4. Run `npm run dev`.
5. Open the local Vite URL shown in the terminal.

### Lenis

The project explicitly depends on `lenis` version `1.3.17`, and Vite is configured to pre-bundle it. Several of the generated Framer components import Lenis directly, so `npm install` must be run before starting the site.
