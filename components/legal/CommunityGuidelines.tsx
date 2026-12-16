import LegalChrome from './LegalChrome'
import styles from './legal.module.css'

const terms = '/legal/terms-of-use'
const privacy = '/legal/privacy-policy'
const mail = 'mailto:admin@immi.community'

export default function CommunityGuidelines() {
  return (
    <LegalChrome kicker="community guidelines">
      <h1>Welcome to immi – a space for thoughtful updates and meaningful connection.</h1>

      <p>
        To ensure a safe, respectful, and productive environment for all users, we’ve established these Community Guidelines. By using immi, you agree to follow these rules in addition to our [<a href={terms}>Terms of Use</a> and <a href={privacy}>Privacy Policy</a>].
      </p>

      <h2>1. Respectful Communication</h2>
      <p>
        We expect users to treat others with courtesy and respect. That means: no hate speech, harassment, or personal attacks. No discrimination based on race, ethnicity, gender, sexual orientation, religion, nationality, or disability.
      </p>

      <h2>2. Authenticity & Transparency</h2>
      <p>
        Use your real identity or a consistent, honest persona. Don’t impersonate others. Disclose affiliations or sponsorships clearly, especially in updates that promote products, services, or causes.
      </p>

      <h2>3. Quality and Relevance</h2>
      <p>
        We encourage thoughtful, well-written updates that offer value. Please avoid: spam or low-effort content, misleading headlines or clickbait, and excessive self-promotion or affiliate links without context.
      </p>

      <h2>4. No Harmful or Illegal Content</h2>
      <p>Do not publish or share anything that:</p>
      <ul className={styles.bullets}>
        <li>Promotes violence, self-harm, or dangerous behavior.</li>
        <li>Contains illegal content or solicits unlawful activities.</li>
        <li>Violates intellectual property rights (e.g., plagiarized work or unlicensed images).</li>
      </ul>
      <p>
        Zero Tolerance for Child Sexual Abuse and Exploitation (CSAE) immi has a strict, zero-tolerance policy against any content that constitutes or promotes Child Sexual Abuse and Exploitation (CSAE). This includes, but is not limited to, the creation, distribution, or sharing of Child Sexual Abuse Material (CSAM).
      </p>
      <p>
        Any violation of this specific policy will result in immediate content removal, permanent account suspension, and referral to law enforcement and relevant child safety authorities
      </p>

      <h2>5. Respect Privacy</h2>
      <p>
        Do not share private information about others (e.g., phone numbers, addresses, private emails) without explicit permission.
      </p>
      <p>
        Respect other’s privacy – do not misuse contact information or export data without consent.
      </p>

      <h2>6. Reporting Violations</h2>
      <p>
        If you see something that violates these guidelines, please report the update using the in-app feature. We will review all cases to determine what action is necessary. Similarly, you may block individuals that do not follow these guidelines. We will review accounts that have been blocked or reported numerous times.
      </p>
      <p>
        Additionally, you may report misconduct to <strong><a href={mail}>admin@immi.community</a></strong>. We review reports carefully and may take action including content removal, account suspension, or bans.
      </p>

      <h2>7. Enforcement</h2>
      <p>
        Violations of these guidelines may result in: removal of content, temporary or permanent suspension of your account, referral to legal authorities in cases involving criminal activity.
      </p>
      <p>
        We reserve the right to moderate and enforce these guidelines at our discretion to protect the safety and integrity of the community.
      </p>

      <h2>8. Feedback Welcome</h2>
      <p>
        We’re committed to evolving these guidelines as our community grows. If you have feedback or suggestions, reach out to us at <strong><a href={mail}>admin@immi.community</a></strong>
      </p>

      <p>Thank you for contributing to a positive and welcoming community on immi.</p>
    </LegalChrome>
  )
}
