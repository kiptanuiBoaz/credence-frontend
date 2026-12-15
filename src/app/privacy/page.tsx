import type { Metadata } from "next";
import Link from "next/link";
import { Typography } from "@mui/material";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | Credence",
  description:
    "How Credence collects, uses, secures, and retains account, workspace, creator, and verification data.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="PRIVACY"
      title="Privacy Policy"
      summary="Credence processes personal data to operate secure creator-research workspaces, verify accounts, preserve provenance, and respect the permissions and boundaries of each organization."
      effectiveDate="15 December 2026"
      sections={[
        {
          title: "1. Information we collect",
          children: (
            <>
              <Typography component="p">
                We collect information you provide directly, including your
                email, password-derived authentication data, profile
                information, organization membership, creator profile details,
                public social handles, shortlist and audit content, invitations,
                and support requests.
              </Typography>
              <Typography component="p">
                Creators who request identity verification may provide legal
                name, date of birth, nationality, address, identification type,
                an ID-number fingerprint, consent, and identity-document files.
                Raw ID numbers are not retained or returned by the KYC API;
                submitted values are stored as server-keyed fingerprints.
              </Typography>
              <Typography component="p">
                We also receive technical information needed to operate and
                secure the service, such as session cookies, CSRF tokens, access
                logs, device/browser metadata, timestamps, and security events.
                We may receive profile and authentication information from
                social providers you explicitly choose.
              </Typography>
            </>
          ),
        },
        {
          title: "2. How we use information",
          children: (
            <>
              <Typography component="p">
                Credence uses information to create and authenticate accounts,
                verify email, send welcome or invitation messages, isolate
                organization data, provide creator discovery and profiles,
                maintain shortlists, record audit evidence, process KYC
                submissions, prevent abuse, and operate support and security
                workflows.
              </Typography>
              <Typography component="p">
                We use data provenance, collection timestamps, authorization
                context, and retention dates to explain where information came
                from and how it may be used. Audit findings are limited to
                available evidence and require human review.
              </Typography>
            </>
          ),
        },
        {
          title: "3. Social providers and public sources",
          children: (
            <Typography component="p">
              Social sign-in can use Google, Facebook, Instagram, X/Twitter, or
              LinkedIn when configured. The selected provider shares information
              under the permissions you approve. Their processing remains
              governed by their own privacy terms. A saved creator handle is not
              proof of account ownership and does not itself authorize provider
              analytics.
            </Typography>
          ),
        },
        {
          title: "4. Organization access and tenant isolation",
          children: (
            <Typography component="p">
              Organization-scoped records are available only to authenticated
              members with an applicable role and permission. Administrators can
              invite members and manage organization access. Creator KYC details
              remain private to the creator and authorized compliance reviewers
              and are not included in public discovery responses.
            </Typography>
          ),
        },
        {
          title: "5. Cookies and browser storage",
          children: (
            <Typography component="p">
              Credence uses essential Django session and CSRF cookies for
              authentication and request protection. A limited current-user
              snapshot may be stored in browser persistence to keep the account
              menu responsive, but credentials, passwords, and KYC secrets are
              never placed in Redux or browser storage. The server remains the
              source of truth and refreshes the user snapshot.
            </Typography>
          ),
        },
        {
          title: "6. Security",
          children: (
            <Typography component="p">
              Credence uses encryption in transit, authenticated sessions, CSRF
              protection, role and tenant checks, source provenance, secure
              secret storage, and least-privilege service permissions. No system
              is risk-free; contact us immediately at security@credence.social
              if you believe an account or service is compromised.
            </Typography>
          ),
        },
        {
          title: "7. Retention and deletion",
          children: (
            <>
              <Typography component="p">
                We retain information while an account or organization needs it,
                while required for security and legal obligations, and according
                to source/provider restrictions. Audit records include a
                retention deadline and can be purged after that deadline.
              </Typography>
              <Typography component="p">
                Deletion requests may be limited where records must be preserved
                for security, fraud prevention, legal claims, accounting, or
                regulatory obligations. Deleted data may remain in encrypted
                backups temporarily until the backup expires.
              </Typography>
            </>
          ),
        },
        {
          title: "8. Data rights and choices",
          children: (
            <Typography component="p">
              Depending on your location and applicable law, you may request
              access, correction, deletion, restriction, objection, portability,
              or withdrawal of consent. You may disconnect supported accounts,
              request a KYC correction, or ask an organization administrator to
              update workspace access. Send privacy requests to
              privacy@credence.social; we may verify identity before acting.
            </Typography>
          ),
        },
        {
          title: "9. International processing",
          children: (
            <Typography component="p">
              Service providers and infrastructure may process information in
              regions different from your own. Where required, we use
              appropriate safeguards and limit provider access to the purpose,
              permissions, and retention needed for the operation.
            </Typography>
          ),
        },
        {
          title: "10. Children and sensitive decisions",
          children: (
            <Typography component="p">
              Credence is not intended for children where parental consent is
              required by law. Do not use Credence to make solely automated
              high-impact decisions. Human reviewers must evaluate the
              reliability, lawful basis, context, and available evidence of any
              creator or audit information.
            </Typography>
          ),
        },
        {
          title: "11. Policy changes",
          children: (
            <Typography component="p">
              We may update this policy as features, providers, security
              controls, or legal requirements change. Material updates will be
              communicated through the service or another appropriate channel.
              Continued use after an effective date means you acknowledge the
              updated policy, subject to applicable law.
            </Typography>
          ),
        },
        {
          title: "12. Contact",
          children: (
            <Typography component="p">
              For access, correction, deletion, KYC, or privacy questions,
              contact privacy@credence.social. For security incidents, contact
              security@credence.social. The service terms are available at{" "}
              <Link href="/terms">/terms</Link>.
            </Typography>
          ),
        },
      ]}
    />
  );
}
