const SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    body: 'By accessing or using PWA Galaxy, you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use the application.',
  },
  {
    title: '2. Use of the Service',
    body: 'You agree to use this service only for lawful purposes and in a way that does not infringe the rights of others. You must not misuse our service by knowingly introducing malicious code or attempting to gain unauthorized access to any part of the system.',
  },
  {
    title: '3. Account Responsibility',
    body: 'You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. Notify us immediately of any unauthorized use of your account.',
  },
  {
    title: '4. Intellectual Property',
    body: 'The application and its original content, features, and functionality are owned by PWA Galaxy and are protected under applicable intellectual property laws. The source code is released under the MIT License.',
  },
  {
    title: '5. User Content',
    body: 'You retain ownership of content you submit through the application. By submitting content, you grant us a limited license to use it solely for the purpose of providing the service.',
  },
  {
    title: '6. Termination',
    body: 'We reserve the right to suspend or terminate your access to the service at any time if you violate these terms. You may terminate your account at any time by contacting support.',
  },
  {
    title: '7. Disclaimer of Warranties',
    body: 'The service is provided on an "as is" basis without warranties of any kind. We do not guarantee that the service will be uninterrupted, secure, or error-free.',
  },
  {
    title: '8. Limitation of Liability',
    body: 'To the maximum extent permitted by law, PWA Galaxy shall not be liable for any indirect, incidental, or consequential damages arising out of your use or inability to use the service.',
  },
  {
    title: '9. Changes to Terms',
    body: 'We reserve the right to modify these terms at any time. Continued use of the service after changes constitutes your acceptance of the new terms.',
  },
  {
    title: '10. Governing Law',
    body: 'These terms shall be governed by and construed in accordance with applicable laws. Any disputes shall be resolved through the appropriate legal channels.',
  },
]

export default function TermsPage() {
  return (
    <div className="px-4 pt-5 pb-10 space-y-5">
      <div className="space-y-1">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600">
          Last updated
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">May 14, 2025</p>
      </div>

      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
        Please read these Terms and Conditions carefully before using PWA Galaxy. These terms govern your access to and use of the application.
      </p>

      {SECTIONS.map((s) => (
        <div key={s.title}>
          <p className="text-sm font-semibold text-slate-800 dark:text-white mb-1.5">{s.title}</p>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{s.body}</p>
        </div>
      ))}

      <div className="pt-4 border-t border-slate-100 dark:border-white/5">
        <p className="text-xs text-slate-400 dark:text-slate-600">
          Questions about these Terms? Contact us at{' '}
          <span className="text-primary-600 dark:text-primary-400">legal@pwagalaxy.dev</span>
        </p>
      </div>
    </div>
  )
}
