import type { ActionDone } from "./action-done";
import type { ActionNotice } from "./action-notice";
import type { ActionSearchParams } from "./action-search-params";

const doneMessages: Record<ActionDone, string> = {
  stopped: "Gig delivery is stopped.",
  cleared: "Gig delivery is on again.",
  funded: "The campaign is funded.",
  approved: "The campaign is approved and can serve.",
  paused: "The campaign is paused.",
  resumed: "The campaign is serving again.",
  ended: "The campaign has ended and what was left of its budget went back to the brand.",
  brandCreated: "The brand is added.",
  brandCategorySet: "The brand's category is saved. Publishers blocking that category stop seeing its gigs.",
  publisherCreated: "The publisher is added.",
  appCreated: "The app is added. Add a placement and an API key next.",
  placementCreated: "The placement is added.",
  placementPaused: "The placement is paused. It gets no gigs from the next ad request on.",
  placementResumed: "The placement is live again.",
  brandBlocked: "That brand's gigs won't show in this publisher's apps.",
  brandUnblocked: "That brand's gigs can show in this publisher's apps again.",
  ownBrandBlocked: "That brand's gigs won't show in your apps from the next request on.",
  ownBrandUnblocked: "That brand's gigs can show in your apps again.",
  ownCategoryBlocked: "Gigs from that category won't show in your apps from the next request on.",
  ownCategoryUnblocked: "Gigs from that category can show in your apps again.",
  keyRevoked: "The API key is revoked. Apps still using it get errors from now on.",
  campaignCreated: "The campaign is saved as a draft. Fund it, then approve it.",
  userDisabled: "The user's token stopped working.",
  notificationsRead: "Everything here is marked read for you. Your teammates keep their own.",
  announcementPosted: "The announcement is posted and shows on their dashboards now.",
  ticketOpened: "Your ticket is open. Mobtale's team is told and replies here.",
  ticketReplied: "Your reply is added.",
  ticketClosed: "The ticket is closed. A new reply opens it again.",
  teamRoleSet: "Their role is changed. It applies to what they do next.",
  teammateDisabled: "They're signed out and can't sign in again.",
  passwordChanged: "Your password is changed. Other devices are signed out.",
  payoutProfileSaved: "Your payment profile is saved. Your team and Mobtale were told it changed.",
};

const errorHints: Record<string, string> = {
  NOT_CONFIRMED: "Tick the confirmation box first.",
  INVALID_AMOUNT: "Enter an amount in rupees, with at most two decimals.",
  INVALID_REASON: "Give a reason of up to 500 characters.",
  INVALID_NAME: "Give a name of 1 to 120 characters.",
  INVALID_PLATFORM: "Pick Android, iOS or web.",
  INVALID_GIG_TYPES: "Tick at least one gig type.",
  INVALID_ENVIRONMENT: "Pick sandbox or live.",
  INVALID_BRAND: "Pick a brand from the list.",
  INVALID_CATEGORY: "Pick a category from the list.",
  INVALID_PUBLISHER: "Pick a publisher from the list.",
  INVALID_ROLE: "Pick a role.",
  INVALID_USER_NAME: "Give a name of 1 to 100 characters.",
  INVALID_PRICE: "Enter the price per view in rupees, with at most two decimals.",
  INVALID_REWARD: "Enter the reward as a whole number of credits.",
  INVALID_DAILY_BUDGET: "Leave the daily cap empty or enter rupees, with at most two decimals.",
  INVALID_START: "Pick when the campaign starts.",
  INVALID_END: "Leave the end empty or pick a valid date and time.",
  INVALID_PLACEMENTS: "Tick at least one placement.",
  INVALID_CREATIVE:
    "The video needs a length in seconds, an https thumbnail and 1 to 5 https renditions with different heights.",
  INVALID_POLL: "The poll needs a question, 2 to 6 different options and a time limit of at most 300 seconds.",
  INVALID_URL: "Enter an https address.",
  WEBHOOKS_OFF: "Webhooks are switched off on this API, so nothing changed. Set its webhook signing key first.",
  WEBHOOKS_NOT_ON: "Webhooks aren't switched on for Mobtale yet, so nothing changed. Mobtale's team can turn them on.",
  NETWORK_ERROR: "The API didn't answer. Nothing may have changed; reload to check.",
  AUDIT_UNAVAILABLE: "The audit log is down, so nothing changed. Try again shortly.",
  CAMPAIGN_STATE_CONFLICT: "The campaign's status doesn't allow that. Reload to see where it stands.",
  BUDGET_EXHAUSTED: "The budget doesn't cover one engagement. Fund the campaign first.",
  IDEMPOTENCY_CONFLICT: "This form was already used with another amount. Reload to fund again.",
  FORBIDDEN: "Your role can't do that.",
  NOT_FOUND: "That doesn't exist any more. Reload to check.",
  INVALID_ANNOUNCEMENT: "Pick who sees it, and give a title of up to 120 characters and a message of up to 4,000.",
  INVALID_TICKET:
    "Give a subject of up to 150 characters, pick a topic and describe the problem in up to 5,000 characters.",
  INVALID_MESSAGE: "Write a reply of 1 to 5,000 characters.",
  INVALID_EMAIL: "Enter an email address like name@example.com.",
  INVALID_PASSWORD: "Pick a password of 10 to 128 characters.",
  PASSWORDS_DIFFER: "The two new passwords weren't the same.",
  WRONG_PASSWORD: "Your current password wasn't right.",
  EMAIL_TAKEN: "Someone already signs in with that email.",
  LAST_OWNER: "Every account keeps at least one owner. Make someone else an owner first.",
  TEAM_STATE_CONFLICT: "That doesn't apply to this person now. Reload to see where they stand.",
  READ_ONLY: "Viewers can look but not change anything. An owner can give you the editor role.",
  INVALID_ACCOUNT_HOLDER: "Give the account holder's name as the bank has it, 2 to 120 characters.",
  INVALID_ADDRESS: "Give the registered address, 10 to 300 characters.",
  INVALID_ACCOUNT_NUMBER: "The account number should be 9 to 18 digits.",
  ACCOUNT_NUMBERS_DIFFER: "The two account numbers weren't the same.",
  INVALID_IFSC: "The IFSC should be 4 letters, a 0 and 6 letters or digits, like ABCD0123456.",
  INVALID_PAN: "The PAN should be 5 letters, 4 digits and a letter, like ABCDE1234F.",
  INVALID_GSTIN: "Leave the GSTIN empty, or give the 15 characters that carry the same PAN.",
  PAYOUT_PROFILE_OFF: "Payment profiles aren't switched on for Mobtale yet, so nothing was saved.",
  PAYOUT_DETAILS_UNREADABLE:
    "The saved details can't be opened with the current key. Ask the publisher to enter them again.",
};

// The query string is user-editable, so only well-formed codes and ids are shown.
const codePattern = /^[A-Z_]{1,64}$/;
const requestIdPattern = /^[A-Za-z0-9_-]{1,64}$/;

export function readActionNotice(params: ActionSearchParams): ActionNotice | undefined {
  if (params.done && Object.hasOwn(doneMessages, params.done)) {
    return { tone: "success", text: doneMessages[params.done as ActionDone] };
  }
  if (!params.error || !codePattern.test(params.error)) return undefined;
  const hint =
    (Object.hasOwn(errorHints, params.error) ? errorHints[params.error] : undefined) ?? "That didn't go through.";
  const request = params.requestId && requestIdPattern.test(params.requestId) ? `, request ${params.requestId}` : "";
  return { tone: "danger", text: `${hint} (${params.error}${request})` };
}
