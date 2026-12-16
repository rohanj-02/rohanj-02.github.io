import {
	SITE_DATE_CREATED,
	SITE_DATE_MODIFIED,
	SITE_URL,
	experience,
	profile,
	publications,
	socials,
} from '@/data/site';
import { isPlaceholder } from '@/lib/placeholder';
import { absoluteUrl, truncateMetaDescription } from '@/lib/seo';
import { ProjectSlug } from '@/types/project';

export type JsonLdObject = {
	'@context': 'https://schema.org';
	'@graph': Record<string, unknown>[];
};

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const IMAGE_EXT_RE = /\.(webp|jpe?g|png|gif)$/i;
const YEAR_RE = /\b(19|20)\d{2}\b/;

const KNOWN_PROGRAMMING_LANGUAGES: Record<string, string> = {
	python: 'Python',
	javascript: 'JavaScript',
	typescript: 'TypeScript',
	java: 'Java',
	'c++': 'C++',
	c: 'C',
	'c#': 'C#',
	go: 'Go',
	rust: 'Rust',
	ruby: 'Ruby',
	php: 'PHP',
	swift: 'Swift',
	kotlin: 'Kotlin',
	scala: 'Scala',
	r: 'R',
	matlab: 'MATLAB',
	sql: 'SQL',
	shell: 'Shell',
	bash: 'Bash',
	dart: 'Dart',
	julia: 'Julia',
	cuda: 'CUDA',
};

function clean(value?: string): string | undefined {
	if (!value) return undefined;
	const trimmed = value.trim();
	if (!trimmed || isPlaceholder(trimmed)) return undefined;
	return trimmed;
}

function extractYear(value?: string): string | undefined {
	const cleaned = clean(value);
	if (!cleaned) return undefined;
	const match = cleaned.match(YEAR_RE);
	return match ? match[0] : undefined;
}

function resolveProgrammingLanguages(project: ProjectSlug): string[] {
	const explicit = (project.programmingLanguage || [])
		.map(lang => clean(lang))
		.filter((lang): lang is string => Boolean(lang));
	if (explicit.length > 0) {
		return Array.from(new Set(explicit));
	}

	const inferred: string[] = [];
	for (const tech of project.technologies || []) {
		const cleaned = clean(tech);
		if (!cleaned) continue;
		const canonical = KNOWN_PROGRAMMING_LANGUAGES[cleaned.toLowerCase()];
		if (canonical && !inferred.includes(canonical)) {
			inferred.push(canonical);
		}
	}
	return inferred;
}

function buildCompactPersonNode(): Record<string, unknown> {
	return {
		'@type': 'Person',
		'@id': PERSON_ID,
		name: profile.name,
		url: SITE_URL,
	};
}

function buildPublicationAuthors(authors: string): Record<string, unknown>[] {
	const parsed = authors
		.split(',')
		.map(name => clean(name))
		.filter((name): name is string => Boolean(name));

	if (parsed.length === 0) {
		return [{ '@id': PERSON_ID }];
	}

	const profileNameLower = profile.name.trim().toLowerCase();
	return parsed.map(name =>
		name.toLowerCase() === profileNameLower
			? { '@id': PERSON_ID }
			: { '@type': 'Person', name }
	);
}

function buildPersonNode(): Record<string, unknown> {
	const sameAs = Array.from(
		new Set(
			socials
				.filter(s => s.kind !== 'email' && /^https?:\/\//i.test(s.href))
				.map(s => s.href)
		)
	);

	const disambiguatingDescription = clean(profile.disambiguatingDescription);
	const alternateName = [...profile.alternateNames];

	const uiuc = experience.find(e => e.org.includes('Illinois'));
	const iiitd = experience.find(e => e.org.includes('IIIT Delhi'));
	const goldman = experience.find(e => e.org.includes('Goldman Sachs'));
	const railtec = experience.find(e => e.org.includes('RailTEC'));

	const affiliation: Record<string, unknown>[] = [];
	if (uiuc) {
		affiliation.push({
			'@type': 'CollegeOrUniversity',
			name: uiuc.org,
			...(uiuc.orgUrl ? { url: uiuc.orgUrl } : {}),
		});
	}
	if (railtec) {
		affiliation.push({
			'@type': 'Organization',
			name: railtec.org,
			...(railtec.orgUrl ? { url: railtec.orgUrl } : {}),
			...(uiuc
				? {
						parentOrganization: {
							'@type': 'CollegeOrUniversity',
							name: uiuc.org,
							...(uiuc.orgUrl ? { url: uiuc.orgUrl } : {}),
						},
					}
				: {}),
		});
	}

	const alumniOf: Record<string, unknown>[] = [];
	if (iiitd) {
		alumniOf.push({
			'@type': 'CollegeOrUniversity',
			name: iiitd.org,
			...(iiitd.orgUrl ? { url: iiitd.orgUrl } : {}),
		});
	}
	if (goldman) {
		alumniOf.push({
			'@type': 'Organization',
			name: goldman.org,
			...(goldman.orgUrl ? { url: goldman.orgUrl } : {}),
		});
	}

	return {
		'@type': 'Person',
		'@id': PERSON_ID,
		name: profile.name,
		givenName: 'Rohan',
		familyName: 'Jain',
		...(alternateName.length > 0 ? { alternateName } : {}),
		url: SITE_URL,
		mainEntityOfPage: { '@id': `${SITE_URL}/#webpage` },
		image: absoluteUrl('/images/rohan-portrait-v7.jpg'),
		jobTitle: 'Master of Computer Science Student & Software Engineer',
		description: profile.description,
		...(disambiguatingDescription ? { disambiguatingDescription } : {}),
		email: `mailto:${profile.email}`,
		address: {
			'@type': 'PostalAddress',
			addressLocality: 'Urbana',
			addressRegion: 'IL',
			addressCountry: 'US',
		},
		...(affiliation.length > 0 ? { affiliation } : {}),
		...(alumniOf.length > 0 ? { alumniOf } : {}),
		knowsAbout: [
			'AI Systems',
			'LLM Evaluation',
			'Natural Language Processing',
			'Robot Learning',
			'Computer Vision',
			'Software Engineering',
			'Python',
			'PyTorch',
			'Hugging Face',
			'React',
			'Java',
			'Spring Boot',
			'AWS',
		],
		sameAs,
	};
}

function buildWebSiteNode(): Record<string, unknown> {
	return {
		'@type': 'WebSite',
		'@id': WEBSITE_ID,
		url: SITE_URL,
		name: profile.name,
		description: profile.description,
		inLanguage: 'en-US',
		author: { '@id': PERSON_ID },
	};
}

function buildPublicationNodes(): Record<string, unknown>[] {
	return publications.map((pub, idx) => {
		const primaryLink = pub.links[0]?.href;
		const otherLinks = pub.links.slice(1).map(l => l.href);
		const datePublished = clean(pub.datePublished);
		return {
			'@type': 'ScholarlyArticle',
			'@id': `${SITE_URL}/#publication-${idx + 1}`,
			name: pub.title,
			headline: pub.title,
			description: pub.summary,
			isPartOf: {
				'@type': 'PublicationVolume',
				name: pub.venue,
			},
			author: buildPublicationAuthors(pub.authors),
			...(datePublished ? { datePublished } : {}),
			...(primaryLink ? { url: primaryLink } : {}),
			...(otherLinks.length > 0 ? { sameAs: otherLinks } : {}),
		};
	});
}

export function buildHomeJsonLd(pageTitle: string): JsonLdObject {
	return {
		'@context': 'https://schema.org',
		'@graph': [
			buildWebSiteNode(),
			buildPersonNode(),
			{
				'@type': 'ProfilePage',
				'@id': `${SITE_URL}/#webpage`,
				url: SITE_URL,
				name: pageTitle,
				description: profile.description,
				dateCreated: SITE_DATE_CREATED,
				dateModified: SITE_DATE_MODIFIED,
				isPartOf: { '@id': WEBSITE_ID },
				mainEntity: { '@id': PERSON_ID },
			},
			...buildPublicationNodes(),
		],
	};
}

export function buildProjectsJsonLd(
	projects: ProjectSlug[],
	pageTitle: string,
	pageDescription: string
): JsonLdObject {
	const pageUrl = absoluteUrl('/projects');
	const listId = `${pageUrl}#itemlist`;

	return {
		'@context': 'https://schema.org',
		'@graph': [
			buildWebSiteNode(),
			buildCompactPersonNode(),
			{
				'@type': 'CollectionPage',
				'@id': `${pageUrl}#webpage`,
				url: pageUrl,
				name: pageTitle,
				description: pageDescription,
				isPartOf: { '@id': WEBSITE_ID },
				author: { '@id': PERSON_ID },
				mainEntity: { '@id': listId },
			},
			{
				'@type': 'ItemList',
				'@id': listId,
				name: `Projects by ${profile.name}`,
				numberOfItems: projects.length,
				itemListElement: projects.map((project, index) => ({
					'@type': 'ListItem',
					position: index + 1,
					name: project.name,
					url: absoluteUrl(`/projects/${project.slug}`),
					description: truncateMetaDescription(
						clean(project.summary) || project.description
					),
				})),
			},
			{
				'@type': 'BreadcrumbList',
				'@id': `${pageUrl}#breadcrumb`,
				itemListElement: [
					{
						'@type': 'ListItem',
						position: 1,
						name: 'Home',
						item: SITE_URL,
					},
					{
						'@type': 'ListItem',
						position: 2,
						name: 'Projects',
						item: pageUrl,
					},
				],
			},
		],
	};
}

export function buildProjectDetailJsonLd(project: ProjectSlug): JsonLdObject {
	const pageUrl = absoluteUrl(`/projects/${project.slug}`);
	const github = clean(project.github);
	const website = clean(project.website);
	const summary = clean(project.summary);
	const description = truncateMetaDescription(summary || project.description);
	const validImages = (project.images || [])
		.filter(img => IMAGE_EXT_RE.test(img))
		.map(img => absoluteUrl(img));
	const docs = (project.docs || []).map(doc => ({
		'@type': 'DigitalDocument',
		url: absoluteUrl(doc),
	}));
	const technologies = (project.technologies || []).filter(Boolean);
	const dateCreated = extractYear(project.year);
	const programmingLanguage = github
		? resolveProgrammingLanguages(project)
		: [];

	const workNode: Record<string, unknown> = {
		'@type': github ? 'SoftwareSourceCode' : 'CreativeWork',
		'@id': `${pageUrl}#work`,
		name: project.name,
		url: pageUrl,
		description,
		author: { '@id': PERSON_ID },
		isPartOf: { '@id': WEBSITE_ID },
		...(dateCreated ? { dateCreated } : {}),
		...(github ? { codeRepository: github } : {}),
		...(programmingLanguage.length > 0 ? { programmingLanguage } : {}),
		...(website ? { sameAs: website } : {}),
		...(validImages.length === 1
			? { image: validImages[0] }
			: validImages.length > 1
				? { image: validImages }
				: {}),
		...(technologies.length > 0 ? { keywords: technologies } : {}),
		...(docs.length > 0 ? { associatedMedia: docs } : {}),
	};

	return {
		'@context': 'https://schema.org',
		'@graph': [
			buildWebSiteNode(),
			buildCompactPersonNode(),
			workNode,
			{
				'@type': 'BreadcrumbList',
				'@id': `${pageUrl}#breadcrumb`,
				itemListElement: [
					{
						'@type': 'ListItem',
						position: 1,
						name: 'Home',
						item: SITE_URL,
					},
					{
						'@type': 'ListItem',
						position: 2,
						name: 'Projects',
						item: absoluteUrl('/projects'),
					},
					{
						'@type': 'ListItem',
						position: 3,
						name: project.name,
						item: pageUrl,
					},
				],
			},
		],
	};
}
