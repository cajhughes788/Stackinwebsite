export const LEGAL_TERMS_VERSION = "2026-11-11";
export const LEGAL_PRIVACY_VERSION = "2026-11-11";
export const LEGAL_CONSENT_VERSION = "2026-04-27";

export const LEGAL_EFFECTIVE_DATE = "04/27/2026";
export const LEGAL_LAST_UPDATED = "12/08/2026";
// Tracked separately from the Terms dates above — this revision only
// rewrites the Privacy Policy (to disclose Plaid, Stripe, AWS Textract,
// SendGrid, and the real data-retention mechanics), and the Terms text
// itself hasn't changed. Sharing one displayed date between both documents
// would have implied the Terms changed too.
export const PRIVACY_EFFECTIVE_DATE = "09/06/2026";
export const PRIVACY_LAST_UPDATED = "12/08/2026";
export const LEGAL_OWNER = "Optivium AI Solutions LLC";
export const LEGAL_CONSENT_SOURCE = "web-signup";

export const TERMS_PATH = "/terms";
export const PRIVACY_PATH = "/privacy";

export type LegalSection = {
  title: string;
  paragraphs: string[];
};

export const TERMS_PAGE_TITLE = "Terms and Conditions";
export const TERMS_PAGE_DESCRIPTION =
  "The terms for using 521: your account, subscriptions and billing, cancellations and refunds, connected bank accounts, and your responsibilities.";
export const TERMS_PAGE_INTRO =
  "These terms govern your access to and use of 521 and related services.";
export const TERMS_CLOSING_STATEMENT =
  "By using 521, you acknowledge that you have read and understood these Terms and Conditions, that 521 provides organizational and informational tools only, and that you are responsible for reviewing and verifying any output before relying on it.";

export const PRIVACY_PAGE_TITLE = "Privacy Policy";
export const PRIVACY_PAGE_DESCRIPTION =
  "How 521 collects, uses, and protects your information, including bank connections through Plaid, and how to delete your account and data.";
export const PRIVACY_PAGE_INTRO =
  "This page explains how 521 collects, uses, and protects information when you use our website and services.";

export const TERMS_SECTIONS: LegalSection[] = [
  {
    title: "1. Acceptance of These Terms",
    paragraphs: [
      "These Terms and Conditions govern your access to and use of 521 and any related websites, mobile applications, software, content, and services we provide. By clicking to accept, creating an account, downloading, accessing, subscribing to, or using 521, you agree to these terms. If you do not agree, do not use the app.",
    ],
  },
  {
    title: "2. Eligibility and Authority",
    paragraphs: [
      "You must be at least 18 years old and legally able to enter into a binding agreement to use 521. If you use 521 on behalf of a business, employer, or other entity, you represent that you have authority to bind that entity to these terms.",
    ],
  },
  {
    title: "3. What 521 Does",
    paragraphs: [
      "521 is a financial organization and income-tracking tool. Depending on your plan and device, features may include work-entry tracking, W-2 and independent income logging, bank transaction import, expense tracking, receipt capture, OCR-assisted data extraction, profit and loss summaries, paycheck and withholding estimates, pay stub generation, invoicing, in-person payments (Charge), online booking with deposits, calendar connections, reminders, workspace management, notifications, and premium features.",
      "521 is designed to help you organize information and run your business. It is not represented as an official bookkeeping system of record, payroll processor, payroll administrator, employer, employer-of-record, consumer reporting agency, bank, lender, money transmitter, payment processor, tax filing service, tax preparation service, or government reporting platform. Payments you accept through 521 are processed by Stripe, not by us (see section 8).",
    ],
  },
  {
    title: "4. No Tax, Legal, Accounting, Payroll, or Financial Advice",
    paragraphs: [
      "521 does not provide tax, legal, accounting, payroll, audit, investment, or financial advice, and no fiduciary, advisory, attorney-client, accountant-client, or similar professional relationship is created by your use of the app.",
      "Any estimates, categorizations, summaries, paycheck calculations, withholding projections, pay stubs, tax-related outputs, or other generated materials are for informational and organizational purposes only. You are responsible for getting advice from qualified professionals before relying on any output for taxes, payroll, accounting, wage-and-hour compliance, worker classification, employment verification, lending, housing, immigration, public benefits, insurance, or legal purposes.",
    ],
  },
  {
    title: "5. No Guarantee of Accuracy or Acceptance",
    paragraphs: [
      "521 depends on information from you, your device, and in some cases third-party services. You are solely responsible for ensuring your entries, imported records, expense details, rates, dates, tax profile information, and other inputs are accurate, complete, lawful, and current.",
      "You are also solely responsible for reviewing and verifying all outputs before using them. We do not guarantee that any estimate, calculation, category suggestion, report, reminder, or generated record will be accurate, complete, current, accepted by any employer, worker, accountant, lender, insurer, government agency, court, or other third party, or suitable for your intended purpose.",
    ],
  },
  {
    title: "6. Generated Records and Reports",
    paragraphs: [
      "Any pay stubs, summaries, reports, statements, profit and loss outputs, receipt extractions, tax estimates, or similar materials generated by 521 are based on user-supplied or third-party-supplied data and app logic. Unless we expressly state otherwise in writing, they are not official payroll records, certified accounting statements, audited financial statements, tax returns, government filings, or legal documents.",
      "You may not use 521 to create, submit, distribute, or present false, misleading, unauthorized, or deceptively altered documents or to misrepresent your identity, employment status, income, expenses, tax position, or business records.",
    ],
  },
  {
    title: "7. Automated Features, OCR, and Suggestions",
    paragraphs: [
      "Some 521 features may use automation, OCR, rules, heuristics, machine learning, or similar technologies to extract, suggest, classify, summarize, or generate information. These features are provided for convenience only and may make mistakes, omit information, or produce misleading or incomplete results.",
      "You remain responsible for checking and approving anything created or suggested by those features before relying on it.",
    ],
  },
  {
    title: "8. Invoicing, Charge, and Booking",
    paragraphs: [
      "Invoice payments, Charge payments, and booking deposits and balances are processed by Stripe, Inc. through a Stripe account that you connect and that belongs to you. To accept payments you must agree to Stripe's own terms, including the Stripe Connected Account Agreement, and your relationship with Stripe is governed by those terms. Funds are paid by your clients directly into your Stripe account; 521 never receives, holds, or transfers them, and we are not a party to any payment between you and your clients. Stripe's processing fees are set by Stripe.",
      "You are the seller in every transaction you take through 521. You are solely responsible for the goods and services you provide, your prices, invoices, taxes, receipts, tips, refunds, chargebacks and disputes, customer service, and complying with the consumer protection, payment, tipping, and tax laws that apply to your business.",
      "You set your own deposit amounts, cancellation cutoffs, and refund rules. 521 applies the rules you configure automatically, for example by refunding a deposit when a client cancels before your cutoff. You are responsible for making sure your policies are lawful, clearly disclosed to your clients, and set up the way you intend. We are not responsible for refunds issued or withheld because of the settings you chose.",
      "When you add clients or a client books with you, you are responsible for having the right to share their contact details with us and to contact them. 521 sends invoices, payment reminders, booking confirmations, updates, and reminders by email on your behalf. Messages you text from 521 are sent from your own phone and number. You may not use these features to send marketing, spam, or messages your clients have not agreed to receive.",
      "Suggestions that a bank deposit, such as a Venmo, Zelle, or check payment, has paid an invoice are suggestions only; an invoice is marked paid only after you confirm it. Availability shown on your booking page depends on the hours, rules, and calendar connections you set, and connected calendars may update with a delay. You are responsible for reviewing your bookings and records.",
    ],
  },
  {
    title: "9. Device Permissions, Notifications, and Location-Based Features",
    paragraphs: [
      "Certain features may request access to notifications, camera, photos, location, or other device permissions in order to provide receipt capture, reminders, geofence alerts, and similar functionality.",
      "If you enable those features, you authorize 521 to use the relevant permissions for those purposes. You acknowledge that reminders and location-based features may be delayed, inaccurate, incomplete, duplicated, or unavailable due to device settings, battery restrictions, operating system behavior, connectivity, third-party platform limitations, or disabled permissions. These features are convenience tools only and must not be relied on for safety-critical, payroll-critical, tax-critical, compliance-critical, or legal purposes.",
    ],
  },
  {
    title: "10. Offline Use, Local Storage, and Sync",
    paragraphs: [
      "Some 521 features may support caching, offline entry, delayed synchronization, or queued actions. Because of that, information shown on your device may temporarily differ from server data, and sync actions may be delayed, duplicated, partially applied, or fail altogether.",
      "You are responsible for confirming that important data has been entered, saved, and synchronized properly.",
      "You should keep your own backup copies of any information you consider important, including records you may need for tax, payroll, accounting, compliance, employment, or legal purposes.",
    ],
  },
  {
    title: "11. Accounts and Security",
    paragraphs: [
      "You are responsible for maintaining accurate account information, safeguarding your login credentials, and all activity that occurs under your account. You must notify us promptly if you suspect unauthorized use, credential compromise, or a security issue affecting your account or device. You may not share your account in a way that bypasses plan limits, security controls, or authorized-use restrictions.",
    ],
  },
  {
    title: "12. Limited License",
    paragraphs: [
      "Subject to your compliance with these terms, we grant you a limited, personal, non-exclusive, non-transferable, non-sublicensable, revocable license to use 521 for your internal lawful use during your authorized access period. 521 is licensed, not sold.",
    ],
  },
  {
    title: "13. Subscriptions, Billing, Trials, and App Stores",
    paragraphs: [
      "Certain features may require a paid subscription or paid upgrade. By subscribing, you authorize the charges, taxes, and renewal terms shown to you at purchase. Pricing, usage limits, feature availability, and renewal terms may vary by plan and may change prospectively as permitted by law.",
      "If your subscription renews automatically, it will continue until canceled in the applicable cancellation flow. Unless required by law or expressly stated by us, fees are non-refundable once charged, and canceling does not retroactively refund the current billing period. If you subscribe through Apple, Google, or another marketplace, billing and cancellation may be handled by that provider and may also be subject to its separate terms.",
      "Paid plans start with a 30-day free trial for new subscribers. You won't be charged during the trial; when it ends, your plan renews automatically at the price shown when you subscribed unless you cancel before the trial ends. A promotional code, where offered, replaces the trial with the promotion's terms (for example, a free first year) and is limited to the number of redemptions stated in the offer.",
      "If you subscribe in the 521 iPhone app, your subscription is sold and billed by Apple through your Apple ID. Payment is charged to your Apple ID when the free trial or promotional period ends, and the subscription renews automatically each month unless you turn off auto-renew at least 24 hours before the end of the current period. You can manage or cancel it in your device's Settings under your Apple ID, Subscriptions. Refunds for App Store purchases are handled by Apple under its policies. Deleting the app or your 521 account does not cancel an App Store subscription; you must cancel it with Apple.",
      "If you subscribe on our website, your subscription is billed by our payment processor, Stripe, and you can manage or cancel it from your account page. Unless required by law or expressly stated by us, fees are non-refundable once charged, and canceling stops future renewals without refunding the current period.",
      "Specific pricing, trial, renewal, cancellation, refund, and promotional terms shown to you at checkout, in your account settings, or in the applicable marketplace purchase flow will control to the extent they conflict with these general terms.",
    ],
  },
  {
    title: "14. App Stores and Device Platforms",
    paragraphs: [
      "If you download or access 521 through Apple's App Store, Google Play, or another app marketplace or device platform, you acknowledge that the platform provider is not a party to these terms and is not responsible for 521, its content, maintenance, support, or claims relating to 521, except to the extent required by applicable law or mandatory platform terms.",
      "Your use of 521 must also comply with the applicable platform's usage rules, terms, and technical limitations. To the extent permitted by law, applicable platform providers are third-party beneficiaries of this section and may enforce it against you.",
    ],
  },
  {
    title: "15. Privacy and Electronic Communications",
    paragraphs: [
      "Your use of 521 is also subject to our Privacy Policy. By using the app, you consent to the collection, use, storage, and processing of information as described in that policy and as reasonably necessary to operate, secure, support, maintain, and improve 521.",
      "You also agree that we may send you service-related notices and other legally required communications electronically, including through the app, by email, or by other reasonable digital means. You are responsible for keeping your email address and other contact information current.",
    ],
  },
  {
    title: "16. Your Content and Data",
    paragraphs: [
      "As between you and Optivium AI Solutions LLC, you retain ownership of the information and content you submit to 521. You grant us a worldwide, non-exclusive, royalty-free license to host, store, reproduce, process, format, transmit, and use that content only as necessary to operate, provide, secure, troubleshoot, support, improve, and enforce 521 and these terms.",
      "You represent that you have the rights, notices, and permissions needed to submit any data or content you provide, including information about other people, and that your submission and our permitted use of it will not violate any law or third-party rights.",
    ],
  },
  {
    title: "17. Feedback",
    paragraphs: [
      "If you send us suggestions, ideas, requests, or feedback about 521, you allow us to use that feedback without restriction or compensation to you.",
    ],
  },
  {
    title: "18. Prohibited Uses",
    paragraphs: [
      "You may not use 521 for any unlawful, fraudulent, deceptive, abusive, harmful, or unauthorized purpose. This includes attempting to access another user's data, interfering with app operations, submitting false information, reverse engineering the app, bypassing security or usage limits, reselling unauthorized access, scraping data, uploading malicious code, infringing intellectual property rights, or using 521 in violation of tax, payroll, employment, privacy, consumer protection, sanctions, export, or financial recordkeeping laws. It also includes accepting payments or booking appointments for goods or services that are illegal or that Stripe prohibits, harassing your clients, and using 521 to fabricate, falsify, or deceptively alter pay stubs, income records, receipts, tax-related information, or other documents, or to mislead employers, workers, lenders, landlords, insurers, regulators, courts, or government agencies.",
    ],
  },
  {
    title: "19. Third-Party Services and Content",
    paragraphs: [
      "521 may rely on or integrate with third-party services such as authentication, cloud hosting, notifications, app stores, analytics, payment processing, maps, OCR, or other service providers. We are not responsible for the availability, accuracy, security, legality, or terms of any third-party services, content, or products. Those providers may change, suspend, or discontinue their services at any time.",
    ],
  },
  {
    title: "20. Beta or Experimental Features",
    paragraphs: [
      "We may offer beta, preview, early access, or experimental features from time to time. Those features may be incomplete, unstable, changed, or removed at any time and are provided on an as-is basis with no special guarantees.",
    ],
  },
  {
    title: "21. Service Availability and Changes",
    paragraphs: [
      "We may modify, improve, restrict, suspend, or discontinue all or part of 521 at any time, with or without notice, to the extent permitted by law. We do not guarantee uninterrupted availability, continued support for any feature, or that 521 will be error-free, secure, or compatible with every device or operating system version.",
    ],
  },
  {
    title: "22. Suspension, Termination, and Account Deletion",
    paragraphs: [
      "We may suspend or terminate your access to 521, with or without notice, if we believe you violated these terms, created legal, financial, or security risk, failed to pay required fees, or used the app in a way that may harm us, other users, or third parties.",
      "You may request account deletion, subject to identity verification and any applicable legal, contractual, technical, fraud-prevention, billing, tax, security, or record-retention requirements. Deleting the app from your device does not necessarily cancel a subscription or delete your account or stored data.",
    ],
  },
  {
    title: "23. Intellectual Property",
    paragraphs: [
      "521, including its software, code, design, branding, interfaces, text, graphics, underlying technology, and related intellectual property, is owned by Optivium AI Solutions LLC or its licensors and is protected by law. Except for the limited rights expressly granted in these terms, no rights are granted to you.",
    ],
  },
  {
    title: "24. Disclaimer of Warranties",
    paragraphs: [
      "TO THE MAXIMUM EXTENT PERMITTED BY LAW, 521 IS PROVIDED \"AS IS\" AND \"AS AVAILABLE.\" WE DISCLAIM ALL WARRANTIES, WHETHER EXPRESS, IMPLIED, STATUTORY, OR OTHERWISE, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, NON-INFRINGEMENT, ACCURACY, SECURITY, AVAILABILITY, AND QUIET ENJOYMENT.",
      "WITHOUT LIMITING THE FOREGOING, WE DO NOT WARRANT THAT ANY DATA, ESTIMATE, CLASSIFICATION, GENERATED DOCUMENT, REMINDER, RECEIPT EXTRACTION, LOCATION-BASED FEATURE, SUBSCRIPTION FEATURE, SYNC PROCESS, OR THIRD-PARTY INTEGRATION WILL BE ACCURATE, COMPLETE, CURRENT, ACCEPTED BY THIRD PARTIES, ERROR-FREE, SECURE, OR UNINTERRUPTED.",
    ],
  },
  {
    title: "25. Limitation of Liability",
    paragraphs: [
      "TO THE MAXIMUM EXTENT PERMITTED BY LAW, OPTIVIUM AI SOLUTIONS LLC AND ITS AFFILIATES, OFFICERS, MEMBERS, EMPLOYEES, CONTRACTORS, LICENSORS, AND SERVICE PROVIDERS WILL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES, OR FOR ANY LOSS OF PROFITS, REVENUE, SAVINGS, TAX BENEFITS, BUSINESS OPPORTUNITY, GOODWILL, DATA, OR BUSINESS INTERRUPTION, ARISING OUT OF OR RELATING TO 521 OR THESE TERMS, WHETHER IN CONTRACT, TORT, NEGLIGENCE, STRICT LIABILITY, STATUTE, OR ANY OTHER LEGAL THEORY, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.",
      "TO THE MAXIMUM EXTENT PERMITTED BY LAW, OUR TOTAL AGGREGATE LIABILITY FOR ALL CLAIMS ARISING OUT OF OR RELATING TO 521 OR THESE TERMS WILL NOT EXCEED THE GREATER OF THE AMOUNT YOU PAID TO US FOR 521 IN THE TWELVE MONTHS BEFORE THE EVENT GIVING RISE TO THE CLAIM OR USD $100.",
    ],
  },
  {
    title: "26. Indemnification",
    paragraphs: [
      "You agree to defend, indemnify, and hold harmless Optivium AI Solutions LLC and its affiliates, officers, members, employees, contractors, licensors, and service providers from and against any claims, liabilities, damages, losses, judgments, fines, penalties, costs, and expenses, including reasonable attorneys' fees, arising out of or related to your use of 521, your data, your content, your violation of these terms, or your violation of any law or third-party rights.",
    ],
  },
  {
    title: "27. Dispute Resolution; Arbitration; Class Action Waiver",
    paragraphs: [
      "To the maximum extent permitted by law, you and Optivium AI Solutions LLC agree to try to resolve disputes informally first. Except for disputes that qualify for small claims court, disputes that are not resolved informally will be resolved on an individual basis through binding arbitration instead of in court before a judge or jury. The Federal Arbitration Act and federal arbitration law govern the interpretation and enforcement of this section. Unless applicable law requires otherwise, the arbitration will be administered by the American Arbitration Association under its applicable consumer arbitration rules, as modified by these terms.",
      "You and we each waive any right to participate in a class action, class arbitration, private attorney general action, or other representative proceeding. If applicable law does not allow arbitration or class action waiver for a particular claim, that claim will proceed only to the extent required by law and the remainder of this section will still apply as far as permitted.",
      "Nothing in this section prevents either party from seeking qualifying small claims relief or temporary or preliminary injunctive relief in a court of competent jurisdiction to protect intellectual property, confidential information, security, or data pending completion of arbitration.",
    ],
  },
  {
    title: "28. Governing Law",
    paragraphs: [
      "Except to the extent preempted by applicable federal law or otherwise required by mandatory law, these terms are governed by the laws of the State of Idaho, without regard to conflict-of-law rules. If a dispute is permitted to proceed in court rather than arbitration, you and we consent to the personal jurisdiction of the state and federal courts located in Idaho, subject to any non-waivable rights you may have under applicable law.",
    ],
  },
  {
    title: "29. Updates to These Terms",
    paragraphs: [
      "We may update these terms from time to time. If we make material changes, we may provide notice by updating the date above, posting updated terms in the app, emailing you, or using other reasonable means. Your continued use of 521 after updated terms become effective constitutes acceptance of the revised terms.",
    ],
  },
  {
    title: "30. Miscellaneous",
    paragraphs: [
      "These terms, together with any incorporated policies or additional terms presented to you, form the entire agreement between you and us regarding 521. If any provision is held unenforceable, the remaining provisions will remain in effect. Our failure to enforce any provision is not a waiver. We may assign these terms in connection with a merger, acquisition, corporate reorganization, or sale of assets. Except as expressly stated in these terms, there are no third-party beneficiaries. Sections that by their nature should survive termination will survive termination.",
    ],
  },
  {
    title: "31. Contact Information",
    paragraphs: [
      "Optivium AI Solutions LLC",
      "For support, legal notices, or terms-related questions, email support@the521app.com or use the form at the521app.com/support.",
    ],
  },
];

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    title: "Information we collect",
    paragraphs: [
      "We collect information you provide directly when you use 521, including your email address, phone number, account and workspace identifiers, subscription details, support messages, and other content you choose to enter into the app.",
      "Because 521 is designed for income and tax-related recordkeeping, we collect financial information you enter, such as income, expenses, deductions, tax profile information, pay period details, and related bookkeeping records.",
      "If you connect a bank account using Plaid, Plaid transmits certain account and transaction information to us on your behalf — such as account balances, transaction history, and merchant and category details — so that 521 can help you review and categorize that activity. We do not receive or store your online banking username or password; those credentials are entered directly with Plaid or your financial institution and are never shared with us. Plaid's own use of your information is governed by Plaid's End User Privacy Policy, available at plaid.com/legal. When we can’t otherwise suggest a category for a bank transaction, we may send the merchant’s business name and the bank’s category label to an AI service provider to suggest one; we do not send amounts, dates, account details, or information that identifies you.",
      "If you use receipt capture or upload features, we collect the photos you provide and information extracted from them (such as merchant name, date, and amount) to help create or organize expense records. Receipt images are processed using a third-party optical character recognition service to extract this information.",
      "If you subscribe to a paid plan, our payment processor collects and processes your payment card details directly; we do not receive or store your full card number. If you subscribe in the iPhone app, Apple processes the payment through your Apple ID and shares with us only the details of the subscription, such as the plan, its dates, whether it renews, and any refund, so that we can turn on and manage your access; we do not receive your payment details from Apple.",
      "If you use invoicing, we collect the information you enter about your clients, such as their names, email addresses, phone numbers, and billing details, along with your invoices, line items, payment terms, policies, and the branding you add, such as your logo and colors. We use this information to create your invoices, email them and any payment reminders you set up to your clients, and show your clients an invoice page where they can review and pay. If you choose to text an invoice, 521 opens your device's messaging app with your client's phone number and a link to the invoice filled in; the text is sent from your own phone and number, not by 521.",
      "If you use booking, we collect the services, prices, hours, days off, booking rules, location, cancellation policy, and booking page name you set up, along with the appointments you or your clients book. When a client books through your booking page or opens a confirmation link you send, we collect the information they enter, such as their name, email address, and phone number, and the details of their appointment, including confirmations, cancellations, reschedules, and a history of changes. We use this information to show your booking page, schedule and manage appointments, and email your clients confirmations, updates, and the reminders you set up. If a client has no email address, 521 can open your device's messaging app with a confirmation link or reminder filled in; the text is sent from your own phone and number, not by 521. When a client books through a Book now button on your website, we record that the booking came from your website so that 521 can show you where your bookings come from.",
      "If you add a private calendar link from Google, Apple, or Outlook Calendar to block busy times, 521 reads only the start and end times of the events in that calendar so that clients can't book over them. If you subscribe to your 521 appointments in another calendar app, that app retrieves your appointments through a private, read-only link.",
      "Invoice payments by card or bank transfer, payments you take with Charge, and appointment deposits and balances are processed by Stripe through your own connected Stripe account. Stripe collects your clients' card and bank details directly; we do not receive or store them. Stripe shares payment details with us, such as amounts, dates, tips, processing fees, refunds, and disputes, so that 521 can update your invoices, charges, and appointments, issue deposit refunds under your cancellation policy, and record the income and fees in your books. Your relationship with Stripe is governed by Stripe's own terms and privacy policy.",
      "If you have connected a bank account, we compare incoming bank transactions with your open invoices so that 521 can suggest when a payment, such as a Venmo, Zelle, or check deposit, has paid an invoice. A payment is marked as paid only after you confirm it.",
      "If you enable location-based features, reminders, or workplace tools, we collect precise location information and related saved location details, such as workplace coordinates or addresses, and link that information to your account or workspace.",
      "To deliver push notifications (such as alerts about new bank transactions to review, new bookings, and appointment changes), we collect a device notification token tied to your device and account.",
      "We automatically collect limited technical and usage information, such as app version, device type, and error or crash information, to help us maintain and improve the service.",
    ],
  },
  {
    title: "How we use information",
    paragraphs: [
      "We use collected information to provide the core functionality of 521, including account authentication, workspace management, income and expense tracking, invoicing and invoice payments, appointment booking, in-person charges, bank transaction review, pay and tax estimate features, receipt storage and processing, reminders, and customer support.",
      "We also use information to maintain security, detect and prevent misuse, troubleshoot issues, process user requests, send service-related notifications, and operate, improve, and support the reliability of the service.",
    ],
  },
  {
    title: "How data is linked to you",
    paragraphs: [
      "The information described in this policy may be linked to your identity through your account, workspace, or user identifier so that 521 can provide app functionality such as sign-in, saved records, invoices, appointments, bank transaction review, reminders, receipt management, support, and account recovery.",
      "We do not use the data described in this policy for third-party advertising tracking. We do not share your precise location, email address, financial information, bank transaction data, receipt uploads, client information, or support content with data brokers for targeted advertising.",
    ],
  },
  {
    title: "We do not sell your personal information",
    paragraphs: [
      "We do not sell your personal information, and we have not sold personal information in the preceding twelve months. We do not share your personal information with third parties in exchange for money or other valuable consideration.",
    ],
  },
  {
    title: "Third-party service providers",
    paragraphs: [
      "We share information with the following categories of service providers, only as needed for them to perform their function on our behalf and under obligations to protect your information:",
      "Plaid Inc. — to enable bank account connectivity and retrieve transaction and account data you authorize us to access.",
      "Payment processing providers (including Stripe) — to process subscription payments and billing, and to process the invoice payments, charges, and appointment deposits and balances your clients pay through your own connected Stripe account.",
      "Apple Inc. — to sell and bill subscriptions bought in the iPhone app through the App Store. Apple's own use of information is governed by its privacy policy, available at apple.com/legal/privacy.",
      "Cloud infrastructure providers (including Google Cloud Platform and Firebase) — for hosting, databases, authentication, file storage, and push notification delivery.",
      "Optical character recognition and document-processing providers (including Amazon Web Services) — to extract information from receipt images you upload.",
      "AI service providers (including Anthropic) — to suggest expense categories for bank transactions, using only the merchant’s business name and the bank’s category label.",
      "Email delivery providers (including SendGrid) — to send account, billing, and support-related emails, and to deliver the invoices, payment reminders, and booking confirmations, updates, and reminders sent to your clients.",
      "We may also disclose information when required by law, to respond to valid legal requests, to enforce our terms, or to protect the rights, safety, and security of 521, our users, or others.",
    ],
  },
  {
    title: "Your privacy choices and rights",
    paragraphs: [
      "Regardless of where you live, we offer all users the following choices with respect to their information: the right to request access to the personal information we hold about you, the right to request correction of inaccurate information, and the right to request deletion of your account and associated information, subject to the retention exceptions described below.",
      "You will not be discriminated against, and your access to 521 will not be degraded, for exercising any of these choices. To exercise any of these rights, contact us using the information in the Contact section below.",
    ],
  },
  {
    title: "Data retention",
    paragraphs: [
      "We retain information for as long as your account remains active, in order to provide 521's core functionality.",
      "If you request deletion of your account and do not have an active paid subscription, your data is deleted promptly upon request.",
      "If you have an active paid subscription at the time you request deletion, deletion is scheduled to occur once your current paid period ends, and is then completed automatically, typically within about 24 hours of that date.",
      "If you disconnect a linked bank account without deleting your entire account, that connection is revoked immediately, independent of your account's overall status.",
      "We may retain limited records, such as a log that a deletion request was made and completed, after other data has been deleted, solely to demonstrate compliance with this policy.",
    ],
  },
  {
    title: "Data security",
    paragraphs: [
      "We use industry-standard measures to protect your information, including encryption of data in transit using TLS, encryption of data at rest, and additional application-level encryption of the credentials used to maintain your bank connection. Access to your data within 521 is restricted to the specific account or workspace it belongs to.",
      "No method of transmission or storage is completely secure, and we cannot guarantee absolute security.",
    ],
  },
  {
    title: "Children's privacy",
    paragraphs: [
      "521 is not directed to, and is not intended for use by, children under the age of 13. We do not knowingly collect personal information from children under 13. If we learn that we have collected personal information from a child under 13, we will take steps to delete that information.",
    ],
  },
  {
    title: "Privacy policy updates",
    paragraphs: [
      "We may update this Privacy Policy from time to time. If we make material changes, we will revise the date on this page and, where appropriate, take additional steps to notify users.",
    ],
  },
  {
    title: "Contact",
    paragraphs: [
      "If you have questions about this policy or your information, or want to exercise any of the choices above, email support@the521app.com or use the form at the521app.com/support.",
    ],
  },
];
