# Dexuan Zhao - Academic Homepage

Visit [Dexuan Zhao's academic homepage (赵得轩)](https://dexuanzhao.github.io/) for publications, research projects and a CV.

The site uses Academic Pages / Minimal Mistakes. The original MIT license is retained.

## Edit content

- `_pages/about.md`: biography and research interests
- `_data/news.yml`: add a date and a one-sentence update. The latest three appear on the homepage and the complete list appears at `/news/`.
- `_data/research.yml`: publication authors, equal contributions, acceptance information, figure, code, and ongoing manuscripts
- `_includes/education-list.html`: schools, dates, and institutional marks on the Education and CV pages
- `_data/honors.yml`: verified team awards
- `_pages/contact.md`: public contact information
- `images/dexuan-zhao.jpg`: original portrait supplied by the owner
- `assets/documents/dexuan-zhao-cv.pdf`: downloadable English CV

## Publish a blog post

1. Copy the [reading note](_drafts/reading-note.md) or [experiment log](_drafts/experiment-log.md) template.
2. Edit the title, the one-sentence `excerpt`, and the body in Chinese or English. Choose a short slug for the address.
3. Save the finished file as `_posts/YYYY-MM-DD-slug.md`, using its publication date, and commit it to `master`. GitHub Pages will add the post to [Blog](https://dexuanzhao.github.io/blog/) in reverse chronological order.

For example, `_posts/2026-12-10-exposure-fusion.md` would open at `/blog/2026/12/10/exposure-fusion/`.

## Preview locally

Install Ruby 3.3+, then run `bundle install` and `bundle exec jekyll serve --config _config.yml,_config.local.yml`.

## GitHub Pages

The homepage is published from [dexuanzhao/dexuanzhao.github.io](https://github.com/dexuanzhao/dexuanzhao.github.io) at [dexuanzhao.github.io](https://dexuanzhao.github.io/).
Publishing uses **Settings > Pages > Source > GitHub Actions**.
The included workflow builds on pushes to either `master` or `main`.

No submission manuscripts or raw award certificates are included in the public website.
