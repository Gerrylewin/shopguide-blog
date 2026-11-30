# ShopGuide Blog

[![Blog](https://img.shields.io/badge/blog-blog.yourshopguide.com-blue)](https://blog.yourshopguide.com)
[![Shopify App](https://img.shields.io/badge/Shopify-App%20Store-green)](https://apps.shopify.com/shopguide)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

> The official blog for ShopGuide - Transforming Shopify stores with Agentic Commerce powered by AI agents.

## About ShopGuide

**ShopGuide** is an AI-powered e-commerce platform that revolutionizes how Shopify stores interact with customers. Unlike traditional chatbots, ShopGuide uses **AI Agents**—autonomous digital employees capable of executing complex tasks, making real-time decisions, and driving actual conversions.

### What is Agentic Commerce?

Agentic Commerce represents the next evolution of e-commerce customer interaction. Instead of passive chatbots that can only answer questions, AI Agents:

- **Use tools** - Integrate directly with Shopify APIs (Catalog, Cart, Checkout)
- **Take action** - Create carts, apply discounts, process orders autonomously
- **Learn and optimize** - Built-in A/B testing and analytics for continuous improvement
- **Drive revenue** - Transform conversations into conversions, not just support tickets

## Blog Features

This blog covers everything you need to know about:

- 🤖 **Agentic Commerce** - The future of AI-powered e-commerce
- 🛍️ **Shopify Optimization** - Strategies for maximizing store performance
- 📊 **AI Agents vs Chatbots** - Understanding the fundamental differences
- 🎯 **Conversion Optimization** - Data-driven approaches to increase sales
- 🔌 **Integrations** - How ShopGuide connects with your favorite Shopify apps
- 📈 **E-commerce Trends** - Insights into the evolving landscape of online retail

## Key Topics

### AI Agents vs Chatbots

Learn why traditional chatbots are becoming obsolete and how AI Agents represent the future of customer interaction. Our articles dive deep into:

- The technical differences between chatbots and agents
- Real-world use cases and performance metrics
- How tool-use capabilities transform customer experiences

### Shopify Integration

Discover how ShopGuide leverages Shopify's native capabilities:

- **Shopify Catalog API** - Real-time product data and inventory
- **Universal Cart** - Persistent shopping carts across channels
- **Checkout Kit** - Embedded checkout experiences
- **Customer Integration** - Personalized experiences based on purchase history

### Integrations

ShopGuide integrates seamlessly with popular Shopify apps:

- **Rivyo** & **Judge.me** - Review management and social proof
- **Klaviyo** - Email marketing and automation
- **Smile.io** - Loyalty and rewards programs
- **Alia** - Personalization engines

## ShopGuide Shopify App

### Features

- ✅ **AI-Powered Conversations** - GPT-4 trained specifically for e-commerce
- ✅ **Real-Time Product Recommendations** - Personalized suggestions based on customer intent
- ✅ **Cart Integration** - Create, modify, and finalize carts directly in chat
- ✅ **24/7 Customer Support** - Reduce support tickets by up to 80%
- ✅ **A/B Testing** - Built-in experimentation and optimization
- ✅ **Analytics Dashboard** - Track conversion rates, AOV, and engagement metrics
- ✅ **Multi-Language Support** - Automatic translation in 50+ languages
- ✅ **API & Webhooks** - Integrate with your existing tech stack

### Pricing Plans

- **Intern** - $49.99/month (up to 5,000 visitors/month)
- **Employee** - $199.99/month (up to 20,000 visitors/month)
- **Manager** - $499.99/month (up to 50,000 visitors/month)

All plans include a **14-day free trial** with full access to A/B testing capabilities.

### Installation

1. Visit the [Shopify App Store](https://apps.shopify.com/shopguide)
2. Click "Add app" on the ShopGuide listing
3. Review permissions and click "Install app"
4. Follow the setup guide in your ShopGuide dashboard

For detailed installation instructions, visit our [documentation](https://docs.yourshopguide.com/docs/getting-started/installation-setup).

## Tech Stack

This blog is built with:

- **[Next.js 15](https://nextjs.org/)** - React framework with App Router
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe development
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Contentlayer](https://www.contentlayer.dev/)** - Content management for MDX
- **[MDX](https://mdxjs.com/)** - Markdown with JSX components
- **[Vercel](https://vercel.com/)** - Hosting and deployment

## Getting Started

For complete setup instructions, environment variables, newsletter configuration, customizations, and troubleshooting, see the **[Complete Setup Guide](docs/SETUP.md)**.

### Quick Start

```bash
# Clone the repository
git clone https://github.com/Gerrylewin/shopguide-blog.git

# Navigate to the project directory
cd shopguide-blog

# Install dependencies
yarn install

# Start the development server
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to view the blog.

### Contributing a blog post

Before pushing a new or edited post, run the same gates the Vercel build runs first:

```bash
yarn format
node ./scripts/check-blog-hero-unique.mjs
node ./scripts/check-blog-titles.mjs
```

- Every post hero image (frontmatter `images:`) must use a unique Unsplash photo ID. A duplicate ID fails the whole deploy, even if the post itself looks fine.
- Titles have to read like a person wrote them. The title check fails the deploy on the "Bottleneck / Crisis / Dilemma" formula, spec-pair openers, round-number SKU counts, and stock hype words. A colon on a real integration or feature title is fine. See `AGENTS.md`.
- Open a pull request to `main` for every post branch. PR Checks runs both gates in GitHub Actions, where the log is readable; the Vercel failure email carries no log excerpt. Web/API pushes bypass the husky pre-commit hook, so do not rely on it alone.

### Important Documentation

- 📘 **[Complete Setup & Configuration Guide](docs/SETUP.md)** - All setup instructions, environment variables, newsletter system, customizations, and troubleshooting
- 📝 **[README.md](README.md)** - Project overview and quick start (you are here)

## Project Structure

```
shopguide-blog/
├── app/                    # Next.js app directory
│   ├── api/               # API routes (newsletter, feed)
│   ├── blog/              # Blog pages and routing
│   ├── about/             # About page
│   └── layout.tsx         # Root layout
├── components/            # React components
├── data/                  # Content and configuration
│   ├── blog/             # Blog posts (MDX files)
│   ├── authors/          # Author information
│   └── siteMetadata.js   # Site configuration
├── docs/                 # Documentation
│   └── SETUP.md          # Complete setup guide
├── lib/                  # Utility libraries
│   ├── newsletter-storage.ts
│   └── rss-email-sender.ts
├── layouts/              # Page layouts
├── public/               # Static assets
└── scripts/              # Build scripts
```

## Contributing

We welcome contributions! If you'd like to contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Resources

- 📖 [ShopGuide Documentation](https://docs.yourshopguide.com)
- 🛍️ [Shopify App Store Listing](https://apps.shopify.com/shopguide)
- 🌐 [ShopGuide Website](https://www.yourshopguide.com)
- 📧 [Contact Support](mailto:support@yourshopguide.com)

## Social Media

- 🐦 [Twitter](https://x.com/iliveoffgrid)
- 💼 [LinkedIn](https://www.linkedin.com/company/theshopguide)
- 📷 [Instagram](https://www.instagram.com/shopguide_ai/)

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

Built with the [Tailwind Nextjs Starter Blog](https://github.com/timlrx/tailwind-nextjs-starter-blog) template.

---

**Made with ❤️ by the ShopGuide team**

For questions or support, visit [blog.yourshopguide.com](https://blog.yourshopguide.com) or contact us at [support@yourshopguide.com](mailto:support@yourshopguide.com).
