# Tao in Digital company website

## Purpose

Introduce Tao in Digital (TiD) and its work in English and Chinese. Visitors should be able to learn about TiD’s mission, get in touch, and subscribe.

## Brand and content

Use the logo files in `logo/` and match the website’s color palette to the logo. Use **Tao in Digital** as the English name and **易初始数** as the Chinese name.

## Slogan — What people remember
Technology serves humanity. Wisdom guides technology.


## Background
The rapid advancement of emerging technologies—including generative AI, autonomous systems, quantum computing, brain–computer interfaces, advanced robotics, blockchain, and decentralized systems—is profoundly transforming how we live, work, learn, interact, and make decisions. Yet technological progress alone does not guarantee a more meaningful life. Technology is inherently neutral, and its impact depends on how we choose to develop and use it. When misused, even the most powerful innovations can lead to unintended and undesirable consequences.

We believe that a better life rests on two complementary pillars: **technological advancement and inner cultivation**. Technological advancement enables greater efficiency, higher productivity, and material abundance, while inner cultivation nurtures the peace, strength, and wisdom we need to live well.

### Mission — What we do
**Tao in Digital** was founded to bridge the gap between technological progress and the pursuit of a healthier, happier, and wiser life.

We integrate modern digital technologies with traditional knowledge and practices for the body and mind, empowering people for healthier, happier, and wiser lives.

We aim to make inner cultivation more accessible, engaging, and relevant to everyday life, by creating digital tools, resources, and communities that transcend geographical, linguistic, cultural, and generational boundaries, empowering people to learn, practice, share, and grow together.

### Vision — The future we envision

A world where technological advancement and inner cultivation go hand in hand, material abundance is accompanied by inner fulfillment, and innovation and tradition enrich one another.

### Approach

We create models, contents, and tools that help us:

- Make traditional knowledge easy to access and enjoyable to share across languages, generations, and cultures.
- Encourage self-cultivation and give people incentives to build communities.
- Connect students with teachers, learners with masters, and individuals with organizations.
- Create online and physical spaces where people can learn, share, and practice together.
- Train professionals and practitioners.

## Landing page

Build the landing page in `src/pages/index.astro` using the shared layout and card components. Include the company logo and name, the mission and approach, and two clearly labeled actions:

- **Get in touch** gives visitors a way to contact TiD.
- **Subscribe** gives visitors a way to sign up for updates.

Display the following information in the footer:

- [info@taoin.digital](mailto:info@taoin.digital)
- Locations: 
    - Canada
    - Hong Kong
    - China
- Copyright © 2026 Tao in Digital. All rights reserved.

## Navigation and localization

Provide English and Chinese versions of the website. Each page must link to its counterpart in the other language. Use a shared layout with a top navigation menu linking to all pages and a simple footer.

## Implementation requirements

| Component | File | Requirements |
| --- | --- | --- |
| Shared layout | `src/layouts/Layout.astro` | Render the top navigation, page content, and footer. |
| Card | `src/components/Card.astro` | Accept `title`, `description`, `image`, and `alt` props. Use `alt` as the image’s alternative text. |
| Countdown | `src/components/Countdown.jsx` | Build a React component that displays days, hours, minutes, and seconds remaining. Update it every second. |
| Card filter | `src/components/CardFilter.jsx` | Build a React component that initially displays all cards and a button for each tag. When a visitor selects a tag, show only cards with that tag. |

Style cards with layered, rounded borders, soft shadows, subtle gradients, bold headings, and generous spacing. Preserve TiD’s brand colors and illustrations.

## Open questions

- Where should **Get in touch** and **Subscribe** lead?
- Where should the countdown appear, what date and time should it count down to, and what should it display when it ends?
- Which cards and tags should the filter use, and where should it appear?
