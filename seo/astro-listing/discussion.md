Title: Enterprised: deploy guide for Astro (static sites)

Hi Astro docs team. We run Enterprised (https://enterprised.app/), a platform for building and hosting websites, web apps and online stores. We have added a way to publish a static Astro site with two commands:

    npm run build
    npx enterprised deploy

The command finds `dist/`, signs the user in through the browser the first time, and publishes the files. Pages, a custom `404.html` and clean URLs work as Astro builds them. On-demand rendering (an adapter or `output: "server"`) is not supported, and the command warns about it. We list the service as `supports: ['static']`.

Our guide is here: https://docs.enterprised.app/docs/developers/deploy-an-astro-site

We know you are selective about new third-party guides. Could you tell us whether there is enough interest to add a minimal stub page under `guides/deploy/` (a logo and a link to our guide, in the same format as the recent BitHut and InstaPods stubs)? We would maintain our own guide and keep the stub accurate. If it is too early for the Astro docs, we are happy to wait and keep our guide on our own site.
