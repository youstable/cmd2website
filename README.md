<div align="center">

# YouStable AI Website Builder Prompt

**Turn a short business questionnaire into a complete, honest, ready-to-host five-page website — using any AI assistant that can write code.**

[![Powered by YouStable AI](https://img.shields.io/badge/Powered%20by-YouStable%20AI-0B5FFF?style=for-the-badge)](https://www.youstable.com/youdesign)
[![Version](https://img.shields.io/badge/version-2.0-1f2937?style=for-the-badge)](CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/license-MIT-16a34a?style=for-the-badge)](LICENSE)

[**Get the prompt**](PROMPT.md) · [**See an example**](examples/sample-input-photographer.md) · [**YouDesign by YouStable**](https://www.youstable.com/youdesign)

</div>

---

## What this is

A free, copy-and-paste prompt template from **[YouStable](https://www.youstable.com/youdesign)**. You fill in a short form about your business, paste it into an AI assistant, and the AI builds a full website: five pages, a working contact form, SEO setup and deployment instructions.

The prompt is written to stop the common problems with AI-built websites:

- ❌ Fake testimonials, made-up statistics and invented awards
- ❌ Contact forms that show "Message sent!" but send nothing
- ❌ Broken stock-photo links
- ❌ The same generic template for every business
- ❌ Output that cuts off halfway with "the other pages follow the same pattern"

## What you get

| Output | Details |
|---|---|
| **5 business pages** | Home, About, Services/Products, an industry page (portfolio, menu, listings, catalogue, case studies…) and Contact |
| **Utility pages** | Privacy policy, thank-you page, custom 404 page |
| **Working contact form** | PHP handler with SMTP (PHPMailer), spam protection, server-side validation and honest error messages |
| **WhatsApp, call & email buttons** | Click-to-chat with pre-filled messages, `tel:` and `mailto:` links |
| **SEO setup** | Unique titles and descriptions, Open Graph tags, LocalBusiness schema, `sitemap.xml`, `robots.txt` |
| **Accessibility** | Keyboard navigation, focus styles, form labels, contrast checks, reduced-motion support |
| **Multilingual support** | Any language, right-to-left layouts (Arabic, Urdu, Hebrew), language switcher for multi-language sites |
| **README for your site** | Checklist of everything to edit, image sizes needed, form setup and step-by-step hosting instructions |

**Tech stack:** HTML5, CSS, vanilla JavaScript and one PHP file. No frameworks, no build step, no database — it uploads straight to standard PHP shared hosting.

---

## Quick start

### 1. Copy the prompt
Open **[PROMPT.md](PROMPT.md)**, click the **Copy raw file** button (top right of the file view), and paste it into a text editor.

### 2. Fill in Part A — Business Information
Answer the 15 questions about your business. Leave anything blank that doesn't apply. **Do not delete Part B** — that's the instruction set for the AI.

> 💡 See a filled-in example: **[sample-input-photographer.md](examples/sample-input-photographer.md)**

### 3. Paste it into your AI assistant
Paste the full prompt (Part A + Part B) into an AI assistant that can write code. If the AI stops before all files are done, type **`continue`**.

### 4. Finish your site
Open the `README.md` the AI generates for your website and work through it:
1. Replace every `[[EDIT: …]]` placeholder with your real details.
2. Add your photos using the file names and sizes listed.
3. Set up the contact form email (SMTP).
4. Upload to your hosting.

---

## Tips for the best result

**The more real detail you give, the better the website.** The prompt forbids the AI from inventing facts, so thin input produces thin pages.

| Give the AI… | Instead of… |
|---|---|
| Each service with a one-line description | "We offer many services" |
| 3 specific reasons customers choose you | "Quality and trust" |
| Real testimonials with name and city | Nothing (the AI won't fake them — the section is simply left out) |
| Your own photos | Nothing (you'll get labelled placeholder slots to fill in later) |
| Your domain name | Nothing (canonical URLs and the sitemap will need editing later) |
| The ONE action you want visitors to take | "Contact us" |

**Choosing an AI assistant:**
- Tools that can **create files and ZIP downloads** give the smoothest experience.
- In chat-only tools, the AI outputs each file in a separate code block — copy each into a file with the shown name.
- Long outputs are normal. The prompt tells the AI to stop at a clean file boundary so you can type `continue`.

---

## Hosting your website

The generated site is built for **PHP shared hosting** such as [YouStable](https://www.youstable.com/youdesign). The general steps (your generated README has the full details):

1. Upload the contents of the `public_html/` folder using File Manager or FTP.
2. Copy `config.example.php` to `config.php` **one folder above** `public_html`, and fill in your email account's SMTP details.
3. Point your domain to the hosting and enable a free SSL certificate.
4. Send a test message through the contact form and open a missing URL to check the 404 page.

---

## Repository contents

```
.
├── README.md                              ← You are here
├── PROMPT.md                              ← The prompt template (copy this)
├── examples/
│   └── sample-input-photographer.md       ← A filled-in Part A example
├── CHANGELOG.md
└── LICENSE
```

---

## FAQ

<details>
<summary><strong>Is this free?</strong></summary>

Yes. The prompt is free to use, copy and modify under the MIT licence. You'll need your own access to an AI assistant and your own hosting.
</details>

<details>
<summary><strong>Will the AI invent reviews or statistics to make my site look better?</strong></summary>

It's instructed not to. Missing facts are either left out or marked as `[[EDIT: …]]` so you can fill them in. Always read through the generated site before publishing — you're responsible for what goes live.
</details>

<details>
<summary><strong>Why isn't my contact form working when I open the HTML file on my computer?</strong></summary>

The form needs a PHP server to send email. It works once uploaded to PHP hosting and `config.php` is filled in. Opened locally, it will show an honest error rather than a fake success message.
</details>

<details>
<summary><strong>Can I build a site in Hindi, Arabic or another language?</strong></summary>

Yes. Enter the language in question 9. For right-to-left languages the layout is mirrored automatically. You can request more than one language to get a language switcher.
</details>

<details>
<summary><strong>Can it build an online shop with payments?</strong></summary>

Not on its own. The prompt builds product catalogues with enquiry or WhatsApp order buttons. Real online payments need a payment gateway account — the generated README explains what's required.
</details>

<details>
<summary><strong>Can I remove the "Powered by YouStable AI" footer link?</strong></summary>

The prompt asks the AI to add a small footer credit linking to [YouDesign](https://www.youstable.com/youdesign). We'd appreciate you keeping it — it helps us keep this template free and maintained.
</details>

---

## Contributing

Found a case where the prompt produces a weak result? [Open an issue](../../issues) with the business type, the AI tool you used, and what went wrong. Pull requests that improve results across business types are welcome.

## Licence

[MIT](LICENSE) © YouStable

---

<div align="center">

**Built and maintained by [YouStable](https://www.youstable.com/youdesign)**

[YouDesign](https://www.youstable.com/youdesign) · [youstable.com](https://www.youstable.com)

</div>
