import type { Metadata } from 'next'
import Link from 'next/link'
import { MarketingPage, PageIntro } from '@/components/marketing/site-shell'
import { GITHUB_URL } from '@/lib/marketing-content'

export const metadata: Metadata = {
  title: 'About — Commerce OS',
  description: 'Commerce OS is an open-source operating system for commerce teams, made by ABATA AI Private Limited in Bangalore, India.',
  alternates: { canonical: '/about' },
}

const link = 'text-[#F3EDE4] underline decoration-white/30 underline-offset-4 hover:decoration-white'

export default function AboutPage() {
  return (
    <MarketingPage>
      <main>
        <PageIntro eyebrow="About" title="Made by ABATA in Bangalore." body="Commerce OS is an open-source operating system for commerce teams. It is in private beta." />
        <div className="mx-auto max-w-3xl space-y-6 px-4 py-12 text-sm leading-7 text-[#D5CFC6] sm:px-6">
          <p>Commerce OS puts orders, inventory, finance, campaigns, and an AI workforce in one organisation. Agents prepare work. A person approves anything consequential before it leaves the building.</p>
          <p>It is built by ABATA AI Private Limited, a DPIIT-recognised startup based in Bangalore, Karnataka, India.</p>
          <p>The source is public under the MIT License at <a className={link} href={GITHUB_URL}>{GITHUB_URL}</a> and can be self-hosted.</p>
          <p>
            See <Link className={link} href="/product">the product</Link>, <Link className={link} href="/security">how control and approvals work</Link>, or <Link className={link} href="/contact">get in touch</Link>.
          </p>
        </div>
      </main>
    </MarketingPage>
  )
}
