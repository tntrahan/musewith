// Types for Cloudflare's built-in email module, used to email affiliation requests
// (worker/index.ts). Cloudflare provides the module at run time.
declare module "cloudflare:email" {
  export class EmailMessage {
    constructor(from: string, to: string, raw: string);
    readonly from: string;
    readonly to: string;
  }
}
