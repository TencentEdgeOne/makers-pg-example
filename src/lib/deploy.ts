export const GITHUB_REPO_URL =
  "https://github.com/TencentEdgeOne/makers-pg-example";

export const DEPLOY_URL_CN = `https://console.cloud.tencent.com/edgeone/pages/new?from=github&template=${GITHUB_REPO_URL}&integrations=postgres`;

export const DEPLOY_URL_INTL = `https://edgeone.ai/pages/new?from=github&template=${GITHUB_REPO_URL}&integrations=postgres`;

const CN_HOST_RE = /^(?:[a-z0-9_-]+\.)+tpl\.edgeone\.link$/i;

export function isCnHost(host: string): boolean {
  const hostname = host
    .split(",")[0]
    .trim()
    .replace(/:\d+$/, "")
    .replace(/\.$/, "");
  return CN_HOST_RE.test(hostname);
}

export function getDeployUrl(cn: boolean): string {
  return cn ? DEPLOY_URL_CN : DEPLOY_URL_INTL;
}
