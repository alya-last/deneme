// "width:10px;height:10px" biçimindeki metni React stil nesnesine çevirir.
export function css(text = '') {
  return Object.fromEntries(
    String(text).split(';').filter(Boolean).map(rule => {
      const [key, ...rest] = rule.split(':');
      return [key.trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase()), rest.join(':').trim()];
    })
  );
}
