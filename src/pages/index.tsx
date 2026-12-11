import Head from 'next/head';
import Hero from '@/components/Hero/Hero';
import AboutMe from '@/components/AboutMe/AboutMe';
import Experience from '@/components/Experience/Experience';
import Research from '@/components/Research/Research';
import ProjectSection from '@/components/Projects/ProjectSection';
import Contact from '@/components/Contact/Contact';
import { ProjectSlug } from '@/types/project';
import { getFeaturedProjects } from '@/lib/projects';
import { profile } from '@/data/site';

export async function getStaticProps() {
	return { props: { data: getFeaturedProjects() } };
}

export default function Home({ data: projects }: { data: ProjectSlug[] }) {
	return (
		<>
			<Head>
				<title>{`${profile.name} | AI systems, NLP and software engineering`}</title>
			</Head>
			<Hero />
			<AboutMe />
			<ProjectSection projects={projects} seeAll title="Selected Work" />
			<Research />
			<Experience />
			<Contact />
		</>
	);
}
