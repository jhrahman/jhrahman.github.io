import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import './Activities.css';

type Group = 'testing' | 'apps' | 'other';

const groups: { id: Group; label: string }[] = [
    { id: 'testing', label: 'Testing and automation' },
    { id: 'apps', label: 'Apps and tools' },
    { id: 'other', label: 'Web and networking' },
];

interface Project {
    group: Group;
    title: string;
    tech: string;
    demo: string;
    demoLabel?: string;
    image: string;
    description?: string;
    logoPreview?: boolean;
    graphicPreview?: boolean;
}

const Activities = () => {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    const projects: Project[] = [
        {
            group: 'apps',
            title: 'Expat: Windows Habits on macOS',
            tech: 'Swift, macOS, Menu Bar App, Accessibility API, Universal Binary',
            demo: 'https://github.com/jhrahman/expat',
            demoLabel: 'View on GitHub →',
            image: `${import.meta.env.BASE_URL}images/expat-logo.png`,
            description: 'Windows habits on macOS: hover to focus, window snapping, a window switcher and more.',
            logoPreview: true
        },
        {
            group: 'apps',
            title: 'CaptureDeck: Screenshots and Screen Recording',
            tech: 'Swift, macOS, Screen Recording, OCR, Menu Bar App',
            demo: 'https://github.com/jhrahman/CaptureDeck',
            demoLabel: 'View on GitHub →',
            image: `${import.meta.env.BASE_URL}images/capturedeck-logo.svg`,
            description: 'Native macOS app for screenshots, screen recording and annotation, with OCR and redaction. No account, no analytics.',
            logoPreview: true
        },
        {
            group: 'apps',
            title: 'TokenBar: Claude & Codex Usage Tracker',
            tech: 'Swift, SwiftUI, macOS, Menu Bar App, Usage Analytics',
            demo: 'https://github.com/jhrahman/TokenBar',
            demoLabel: 'View on GitHub →',
            image: `${import.meta.env.BASE_URL}images/tokenbar-logo.png`,
            description: 'Mac menu bar app showing Claude and Codex usage limits, reset times, and API cost.',
            logoPreview: true
        },
        {
            group: 'apps',
            title: 'Neurvo: Jira-Style Ticket Tracker',
            tech: 'Ruby on Rails, OpenProject, Kanban, Docker, Issue Tracking',
            demo: 'https://jhrahman.github.io/neurvo/',
            demoLabel: 'View Demo →',
            image: `${import.meta.env.BASE_URL}images/neurvo-logo.svg`,
            description: 'Free, self-hosted Jira alternative for dev, QA, and DevOps teams, built on OpenProject.',
            logoPreview: true
        },
        {
            group: 'testing',
            title: 'Dockerized Playwright CI/CD Automation Framework',
            tech: 'Playwright, TypeScript, Docker, GitHub Actions, Allure Report, GitHub Pages',
            demo: 'https://github.com/jhrahman/dockerized-playwright-project',
            demoLabel: 'View on GitHub →',
            image: `${import.meta.env.BASE_URL}images/tech-dockerized-playwright.svg`,
            description: 'GitHub Actions → Docker → Playwright → Allure → Pages, with retries and Discord alerts.',
            graphicPreview: true
        },
        {
            group: 'testing',
            title: 'Playwright API Testing',
            tech: 'Playwright, TypeScript, REST APIs, JSON, Restful Booker API',
            demo: 'https://github.com/jhrahman/playwright-api-testing',
            demoLabel: 'View on GitHub →',
            image: `${import.meta.env.BASE_URL}images/tech-playwright-api.svg`,
            description: 'REST API suite covering GET, POST, PATCH, PUT, DELETE, and header validation, driven by JSON test data.',
            graphicPreview: true
        },
        {
            group: 'testing',
            title: 'PostgreSQL Database Testing',
            tech: 'PostgreSQL, SQL, psql, Data Validation, Referential Integrity, GitHub Actions, GitHub Pages',
            demo: 'https://github.com/jhrahman/postgresql-database-testing',
            demoLabel: 'View on GitHub →',
            image: `${import.meta.env.BASE_URL}images/tech-postgresql-testing.svg`,
            description: '11 SQL test cases on an e-commerce schema checking integrity, business rules, duplicates, and payment reconciliation.',
            graphicPreview: true
        },
        {
            group: 'testing',
            title: 'AI-Automated Testing for Peoplix',
            tech: 'Playwright MCP, Playwright Agents, Claude Code, RBAC, CRUD Testing',
            demo: 'https://github.com/jhrahman/peoplix-e2e-tests',
            demoLabel: 'View on GitHub →',
            image: `${import.meta.env.BASE_URL}images/tech-peoplix-ai-testing.svg`,
            description: 'Claude Code + Playwright MCP auto-generate regression tests covering auth, RBAC, and CRUD features.',
            graphicPreview: true
        },
        {
            group: 'testing',
            title: 'Playwright Page Object Model Framework',
            tech: 'Playwright, TypeScript, Page Object Model, E2E Testing',
            demo: 'https://github.com/jhrahman/playwright-page-object-model',
            demoLabel: 'View on GitHub →',
            image: `${import.meta.env.BASE_URL}images/tech-playwright-pom.svg`,
            description: 'Page Object Model framework for an e-commerce demo, with reusable page classes for login, listing, and checkout.',
            graphicPreview: true
        },
        {
            group: 'apps',
            title: 'Applywise: AI Powered Job Match Platform',
            tech: 'AI, Client-Side Architecture, Privacy-First, Multi-Provider Fallback',
            demo: 'https://github.com/jhrahman/applywise',
            demoLabel: 'View on GitHub →',
            image: `${import.meta.env.BASE_URL}images/applywise-logo.svg`,
            description: 'Privacy-first, client-side AI job matcher. Resumes and keys never leave the browser.',
            logoPreview: true
        },
        {
            group: 'apps',
            title: 'Peoplix: HR Management SaaS',
            tech: 'Next.js, TypeScript, Supabase, RBAC, Testability-First Design',
            demo: 'https://github.com/jhrahman/peoplix',
            demoLabel: 'View on GitHub →',
            image: `${import.meta.env.BASE_URL}images/peoplix-app-icon.png`,
            description: 'Full-stack HR SaaS with RBAC, attendance, leave management, and audit logs.',
            logoPreview: true
        },
        {
            group: 'other',
            title: 'Basic e-commerce website',
            tech: 'HTML, CSS, JavaScript, Bootstrap',
            demo: 'https://jhrahman.github.io/laurels/',
            image: `${import.meta.env.BASE_URL}images/project1.jpg`,
            description: 'Responsive e-commerce storefront built with Bootstrap, HTML, CSS, and vanilla JavaScript.'
        },
        {
            group: 'other',
            title: 'CRUD Operation Web Application',
            tech: 'Google script, HTML, CSS, JavaScript',
            demo: 'https://jtv-pc.netlify.app/',
            image: `${import.meta.env.BASE_URL}images/project2.png`,
            description: 'CRUD web app backed by Google Apps Script, with HTML, CSS, and JavaScript for the interface.'
        },
        {
            group: 'other',
            title: 'Internal Office Network Topology',
            tech: 'DHCP, VLAN, VTP, InterVLAN Routing, IP Routing, Static Route, SSH, Switching, Standard ACL and Extended ACL',
            demo: 'https://drive.google.com/file/d/1u0W54EIry-97U9iHSsNJhHDFw84spU95/view?usp=sharing',
            image: `${import.meta.env.BASE_URL}images/project3.png`,
            description: 'Enterprise network design with VLAN segmentation, InterVLAN routing, SSH, and ACL-based traffic control.'
        },
        {
            group: 'apps',
            title: 'ShiftMate - Automated Team Roster',
            tech: 'HTML5, CSS3, JavaScript, Vanilla JS, GitHub Actions, Discord Webhook API, GitHub API',
            demo: 'https://jhrahman.github.io/shiftmate/',
            image: `${import.meta.env.BASE_URL}images/project4.png`,
            description: 'Automated team roster using GitHub Actions, Vanilla JS, and Discord Webhooks for shift notifications.'
        }
    ];

    // The filter lives in the URL, so a filtered view can be shared and survives Back.
    const [searchParams, setSearchParams] = useSearchParams();
    const activeGroup = groups.find((g) => g.id === searchParams.get('type'))?.id ?? null;
    const shown = activeGroup ? projects.filter((p) => p.group === activeGroup) : projects;
    const showGroup = (group: Group | null) => setSearchParams(group ? { type: group } : {}, { replace: true });
    const closeRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!selectedProject) return;
        // Move focus into the dialog, and give it back to the card on close.
        const opener = document.activeElement as HTMLElement | null;
        closeRef.current?.focus();

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setSelectedProject(null);
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            opener?.focus({ preventScroll: true });
        };
    }, [selectedProject]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.05
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.4 }
        }
    };

    return (
        <motion.div
            className="page activities-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="container">
                <motion.h1
                    className="page-title gradient-text"
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                >
                    My Activities
                </motion.h1>

                <div className="project-filters" role="group" aria-label="Filter projects">
                    {[{ id: null, label: 'All' }, ...groups].map((g) => (
                        <button
                            key={g.label}
                            type="button"
                            className="project-filter"
                            aria-pressed={activeGroup === g.id}
                            onClick={() => showGroup(g.id)}
                        >
                            {g.label}
                            <span>{g.id ? projects.filter((p) => p.group === g.id).length : projects.length}</span>
                        </button>
                    ))}
                </div>

                <motion.div
                    className="projects-grid"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {shown.map((project) => (
                        <motion.div
                            key={project.title}
                            className="project-card glass-effect"
                            variants={itemVariants}
                            whileHover={{ y: -10 }}
                        >
                            <div
                                className={`project-image-wrapper${project.logoPreview ? ' logo-preview' : ''}${project.graphicPreview ? ' graphic-preview' : ''}`}
                                onClick={() => setSelectedProject(project)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        setSelectedProject(project);
                                    }
                                }}
                                role="button"
                                tabIndex={0}
                                aria-label={`View larger preview of ${project.title}`}
                            >
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    loading="lazy"
                                    className="project-image"
                                />
                                <div className="project-image-overlay">
                                    <i className="fas fa-magnifying-glass-plus view-icon" aria-hidden="true"></i>
                                </div>
                            </div>

                            <div className="project-content">
                                <h3 className="project-title">{project.title}</h3>
                                {project.description && (
                                    <p className="project-description">{project.description}</p>
                                )}
                                <div className="project-tech-container">
                                    {project.tech.split(', ').map((tech, i) => (
                                        <span key={i} className="tech-badge">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                <a
                                    href={project.demo}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="project-demo-btn"
                                    aria-label={`${(project.demoLabel ?? 'View Demo').replace(' →', '')}: ${project.title}`}
                                >
                                    {project.demoLabel ?? 'View Demo →'}
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* Image Modal */}
            {selectedProject && (
                <motion.div
                    className="image-modal-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setSelectedProject(null)}
                >
                    <motion.div
                        className={`image-modal-content${selectedProject.logoPreview ? ' logo-preview' : ''}`}
                        role="dialog"
                        aria-modal="true"
                        aria-label="Project image preview"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            ref={closeRef}
                            className="image-modal-close"
                            onClick={() => setSelectedProject(null)}
                            aria-label="Close preview"
                        >
                            ✕
                        </button>
                        {selectedProject.logoPreview ? (
                            <div className="logo-preview-frame">
                                <img src={selectedProject.image} alt={selectedProject.title} />
                            </div>
                        ) : (
                            <img className="preview-image" src={selectedProject.image} alt={selectedProject.title} />
                        )}
                        <p className="image-modal-caption">{selectedProject.title}</p>
                    </motion.div>
                </motion.div>
            )}
        </motion.div>
    );
};

export default Activities;
