const SECTIONS = [
  {
    title: 'Information We Collect',
    body: 'We collect information you provide directly to us, such as your name, email address, and profile information when you create an account. We also collect usage data, including pages visited, features used, and interactions within the app.',
  },
  {
    title: 'How We Use Your Information',
    body: 'We use the information we collect to provide, maintain, and improve our services; send you technical notices and support messages; respond to your comments and questions; and monitor and analyze trends and usage.',
  },
  {
    title: 'Data Storage & Security',
    body: 'All data is encrypted in transit using TLS and at rest using AES-256 encryption. We implement industry-standard security measures and regularly audit our systems to protect your personal information.',
  },
  {
    title: 'Sharing of Information',
    body: 'We do not sell, trade, or rent your personal information to third parties. We may share information with service providers who assist us in operating our platform, provided they agree to keep it confidential.',
  },
  {
    title: 'Cookies & Tracking',
    body: 'We use localStorage and session storage to maintain your preferences such as language and theme. We do not use third-party tracking cookies or advertising networks.',
  },
  {
    title: 'Push Notifications',
    body: 'If you enable push notifications, we store your FCM device token to deliver alerts. You can revoke permission at any time via your browser or device settings.',
  },
  {
    title: 'Data Retention',
    body: 'We retain your account data for as long as your account is active. If you delete your account, we will permanently remove your data within 30 days, except where we are required to retain it by law.',
  },
  {
    title: 'Your Rights',
    body: 'You have the right to access, correct, or delete your personal data at any time. You may also request a copy of the data we hold about you. Submit requests via a support ticket or the Contact page.',
  },
  {
    title: 'Changes to This Policy',
    body: 'We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy and updating the "last updated" date below.',
  },
]

export default function PrivacyPolicyPage() {
  return (
    <div className="px-4 pt-5 pb-10 space-y-5">
      <div className="space-y-1">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600">
          Last updated
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">May 14, 2025</p>
      </div>

      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
        This Privacy Policy describes how PWA Galaxy ("we", "us", or "our") collects, uses, and protects your personal information when you use our application.
      </p>

      {SECTIONS.map((s) => (
        <div key={s.title}>
          <p className="text-sm font-semibold text-slate-800 dark:text-white mb-1.5">{s.title}</p>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{s.body}</p>
        </div>
      ))}

      <div className="pt-4 border-t border-slate-100 dark:border-white/5">
        <p className="text-xs text-slate-400 dark:text-slate-600">
          If you have any questions about this Privacy Policy, please contact us at{' '}
          <span className="text-primary-600 dark:text-primary-400">privacy@pwagalaxy.dev</span>
        </p>
      </div>
    </div>
  )
}
