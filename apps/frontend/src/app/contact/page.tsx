import type { Metadata } from 'next'
import Link from 'next/link'
import { MarketingPage, PageIntro } from '@/components/marketing/site-shell'
import { CONTACT_EMAIL, GITHUB_URL } from '@/lib/marketing-content'

export const metadata: Metadata = {
  title: 'Contact — Commerce OS',
  description: 'Email the Commerce OS team, request a demo, or report an issue on GitHub.',
  alternates: { canonical: '/contact' },
}

const link = 'text-[#F3EDE4] underline decoration-white/30 underline-offset-4 hover:decoration-white'

export default function ContactPage() {
  return (
    <MarketingPage>
      <main>
        <PageIntro eyebrow="Contact" title="Talk to the team." body="Commerce OS is operated by ABATA. Email is the fastest way to reach us." />
        <div className="mx-auto max-w-3xl space-y-6 px-4 py-12 text-sm leading-7 text-[#D5CFC6] sm:px-6">
          <p>Email: <a className={link} href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
          <p>Want a walkthrough? <Link className={link} href="/demo">Request a demo</Link>.</p>
          <p>Found a bug or want a feature? Open an issue at <a className={link} href={`${GITHUB_URL}/issues`}>{GITHUB_URL}/issues</a>.</p>
          <p>Location: Bangalore, Karnataka, India.</p>
        </div>
      </main>
    </MarketingPage>
  )
}
