const isPublicBuild = process.env.ELEVENTY_ENV !== 'development';

export default {
  layout: 'post.njk',
  eleventyComputed: {
    isArchived: data => data.archived ?? (Boolean(data.originalPostId) && !data.track),
    permalink: data => data.draft && isPublicBuild ? false : `/posts/${data.page.fileSlug}/`,
    eleventyExcludeFromCollections: data => Boolean(data.draft && isPublicBuild),
    articleSchema({ site, page, title, description, updated, thumbnail }) {
      const url = new URL(page.url, site.url).href;
      return {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        '@id': url + '#article',
        mainEntityOfPage: url,
        headline: title,
        description,
        inLanguage: 'ko',
        author: { '@type': 'Person', name: site.author, url: site.authorUrl },
        datePublished: page.date.toISOString(),
        ...(updated && { dateModified: new Date(updated).toISOString() }),
        ...(thumbnail && { image: new URL(thumbnail, site.url).href })
      };
    }
  }
};
