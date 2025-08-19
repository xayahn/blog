import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';

export default function Home() {
return (
<Layout home>
<Head>
<title>{siteTitle}</title>
</Head>
<section className={utilStyles.headingMd}>
<p>Hello, I am Cyrus Josh D. Layug, a college student in University of the Assumption. My hobbies are playing games, sports and music. My favourite music is Binata by Ghetto Gecko. Sinigang na baboy is my favourite food. And i see myself as a software devloper or a cybersecurity analyst in the next 5 years,</p>
<p>
(This is a sample website - you’ll be building a site like this on{' '}
<a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
</p>
</section>
</Layout>
);
}