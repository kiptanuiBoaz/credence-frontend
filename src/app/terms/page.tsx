import type { Metadata } from "next";
import Link from "next/link";
import { Typography } from "@mui/material";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service | Credence",
  description:
    "Terms governing use of the Credence creator research and verification platform.",
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="LEGAL"
      title="Terms of Service"
      summary="These terms govern access to Credence, including creator discovery, organization workspaces, invitations, shortlists, audits, and identity verification."
      effectiveDate="15 December 2026"
      sections={[
        {
          title: "1. Agreement and eligibility",
          children: (
            <Typography component="p">
              By creating an account or using Credence, you agree to these terms
              and the <Link href="/privacy">Privacy Policy</Link>. You must be
              legally able to enter into this agreement and provide accurate
              account information. An organization administrator is responsible
              for the activity of members invited to that workspace.
            </Typography>
          ),
        },
        {
          title: "2. Accounts and security",
          children: (
            <>
              <Typography component="p">
                You are responsible for safeguarding your credentials and for
                activity performed through your account. You must use email
                verification and any additional authentication controls
                requested by Credence. Notify us promptly if you suspect
                unauthorized access.
              </Typography>
              <Typography component="p">
                We may suspend accounts that present security, fraud, abuse,
                legal, or platform-integrity risks. Do not share accounts,
                bypass access controls, or access another organization&apos;s
                data.
              </Typography>
            </>
          ),
        },
        {
          title: "3. Organization workspaces and permissions",
          children: (
            <Typography component="p">
              Workspace data is isolated by organization. Administrators control
              invitations and member access within that organization. A
              workspace member may use data only for the role, client
              relationship, permissions, and lawful purpose for which access was
              granted.
            </Typography>
          ),
        },
        {
          title: "4. Creator profiles, audits, and data coverage",
          children: (
            <>
              <Typography component="p">
                Creator profiles, audience figures, reach estimates, findings,
                and audit outputs may be self-reported, incomplete, historical,
                or based on limited public evidence. Connected handles do not by
                themselves prove ownership or authorize access to a social
                account.
              </Typography>
              <Typography component="p">
                Audit findings are decision-support information and require
                human review. They do not establish wrongdoing, guarantee
                authenticity, or replace professional, legal, employment, or
                compliance advice. Coverage, timestamps, and source provenance
                must be considered before relying on any result.
              </Typography>
            </>
          ),
        },
        {
          title: "5. KYC and identity verification",
          children: (
            <Typography component="p">
              Creators submitting KYC information must have authority to provide
              the identity details and documents. Submission does not guarantee
              approval. Credence may request updated information, reject
              incomplete submissions, or restrict verification-dependent
              features when information cannot be validated.
            </Typography>
          ),
        },
        {
          title: "6. Social accounts and third-party providers",
          children: (
            <Typography component="p">
              Social sign-in is provided through third-party identity providers.
              Their own terms and privacy practices apply. Provider
              availability, scopes, rate limits, APIs, and permitted uses may
              change. Credence does not promise that every listed provider or
              data source will remain available.
            </Typography>
          ),
        },
        {
          title: "7. Acceptable use",
          children: (
            <>
              <Typography component="p">You may not:</Typography>
              <Typography component="ul">
                <li>
                  collect, scrape, or export data outside authorized APIs,
                  permissions, or licenses;
                </li>
                <li>
                  harass, impersonate, profile unlawfully, discriminate, or use
                  the service for unlawful surveillance;
                </li>
                <li>
                  introduce malware, probe security controls, or interfere with
                  service availability;
                </li>
                <li>
                  misrepresent audit findings, platform metrics, verification
                  status, or data provenance;
                </li>
                <li>
                  sell or redistribute restricted provider data without
                  permission.
                </li>
              </Typography>
            </>
          ),
        },
        {
          title: "8. Your content and permissions",
          children: (
            <Typography component="p">
              You retain rights in content you submit. You grant Credence the
              limited permission needed to host, process, secure, display,
              audit, and operate that content for the service. You represent
              that you have the rights and lawful basis to submit it and that
              your content does not infringe others&apos; rights.
            </Typography>
          ),
        },
        {
          title: "9. Availability and changes",
          children: (
            <Typography component="p">
              We may update, limit, or discontinue features while improving
              security, compliance, or functionality. Beta and unreleased
              capabilities may be incomplete or unavailable. We aim to avoid
              service disruption but do not guarantee uninterrupted or
              error-free operation.
            </Typography>
          ),
        },
        {
          title: "10. Termination and retention",
          children: (
            <Typography component="p">
              You may stop using Credence and request account or workspace
              deletion, subject to legal, security, fraud-prevention, and
              data-retention obligations. We may suspend or terminate access for
              material violations. Some records may remain in secure backups for
              a limited period before automated deletion.
            </Typography>
          ),
        },
        {
          title: "11. Liability and contact",
          children: (
            <Typography component="p">
              To the extent permitted by law, Credence is not liable for
              decisions made from incomplete third-party data, provider outages,
              or unverified creator metrics. Nothing in these terms limits
              liability that cannot lawfully be excluded. Contact
              privacy@credence.social for legal, privacy, or account questions.
            </Typography>
          ),
        },
      ]}
    />
  );
}
