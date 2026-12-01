/**
 * How to probe an issued tracking URL. Default is HEAD.
 * Gen.new's referral path returns 404 to HEAD and 200 to GET (a server quirk),
 * so that URL is checked with GET. This is a per-URL allowlist; it does not
 * change the default for other programs.
 */
const GET_ONLY_AFFILIATE_URLS = ['https://gen.new/r/C3XulvleKgt0'] as const

export function affiliateUrlCheckMethod(url: string): 'GET' | 'HEAD' {
  const canonical = url.split('#')[0] ?? url
  const withoutQuery = canonical.split('?')[0] ?? canonical
  if ((GET_ONLY_AFFILIATE_URLS as readonly string[]).includes(canonical) || (GET_ONLY_AFFILIATE_URLS as readonly string[]).includes(withoutQuery)) {
    return 'GET'
  }
  return 'HEAD'
}
