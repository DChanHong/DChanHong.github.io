export default function (config) {
  const dateFormat = new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric', month: 'long', day: 'numeric', timeZone: 'Asia/Seoul'
  });
  config.addPassthroughCopy('src/assets');
  config.addPassthroughCopy('src/favicon.ico');
  config.addFilter('jsonLd', data => JSON.stringify(data).replace(/</g, '\\u003c'));
  config.addFilter('dateLabel', value => dateFormat.format(new Date(value)));
  config.addFilter('isoDate', value => new Date(value).toISOString());
  config.addFilter('displayTitle', title => title.replace(/^\[AI (Agent|에이전트)\]\s*/i, ''));
  config.addFilter('categories', posts => [...new Set(posts.map(post => post.data.category))]);
  config.addFilter('archivePosts', posts => posts.filter(post => post.data.isArchived));
  config.addFilter('currentPosts', posts => posts.filter(post => !post.data.isArchived));
  config.addFilter('inTrack', (posts, id) => posts.filter(post => post.data.track === id));
  config.addCollection('articles', api => api.getFilteredByGlob('src/posts/*.md')
    .filter(post => !post.data.draft || process.env.ELEVENTY_ENV === 'development')
    .sort((a, b) => b.date - a.date));
  return {
    dir: { input: 'src', includes: '_includes', data: '_data', output: '_site' },
    markdownTemplateEngine: false, htmlTemplateEngine: 'njk'
  };
}
