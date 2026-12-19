import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './About.css';
import RecommendationsCarousel from '../components/RecommendationsCarousel';

// Staggered reveal for the hero intro (greeting, then the bio paragraph) -
// runs on every mount, so it plays the same whether this is a fresh visit
// or a client-side navigation back to /about. delayChildren starts it just
// after the hero card itself begins fading in (that one's delayed 0.2s),
// so the two overlap into one continuous cascade instead of a dead pause
// followed by a second, disconnected-feeling animation.
const heroTextContainerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
};

const heroTextItemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

const identityTags = [
    { icon: 'fa-vial', label: 'Sr. SQA Engineer' },
    { icon: 'fa-robot', label: 'Automation Builder' },
    { icon: 'fa-diagram-project', label: 'DevOps Enthusiast' },
    { icon: 'fa-headset', label: 'Support Specialist' },
    { icon: 'fa-lightbulb', label: 'Problem Solver' },
    { icon: 'fa-seedling', label: 'Adaptive Learner' },
];

const About = () => {
    const [age, setAge] = useState(0);
    const [tagIndex, setTagIndex] = useState(0);
    // The current role starts open; older ones stay folded to keep the page short.
    const [openRoles, setOpenRoles] = useState<number[]>([0]);
    const toggleRole = (index: number) =>
        setOpenRoles((open) => (open.includes(index) ? open.filter((i) => i !== index) : [...open, index]));

    useEffect(() => {
        const birthDate = new Date('1998-01-13');
        const today = new Date();
        let calculatedAge = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            calculatedAge--;
        }
        setAge(calculatedAge);
    }, []);

    useEffect(() => {
        const id = setInterval(() => {
            setTagIndex((i) => (i + 1) % identityTags.length);
        }, 2800);
        return () => clearInterval(id);
    }, []);

    const skillCategories = [
        {
            category: 'Test Automation & QA',
            icon: 'fa-vial',
            items: ['Playwright (UI & API)', 'Playwright Agents (Planner, Generator, Healer)', 'E2E Testing', 'Page Object Model', 'Functional Testing', 'Regression Testing', 'Smoke Testing', 'Sanity Testing', 'Retesting', 'Manual Testing', 'Exploratory Testing', 'Defect Management', 'BugBug (AI-assisted automation)']
        },
        {
            category: 'CI/CD & Containers',
            icon: 'fa-diagram-project',
            items: ['GitHub Actions', 'Jenkins', 'GitHub', 'Docker', 'Docker Compose']
        },
        {
            category: 'API & Performance Testing',
            icon: 'fa-plug',
            items: ['REST APIs', 'Postman', 'JMeter', 'k6']
        },
        {
            category: 'Security Testing',
            icon: 'fa-shield-halved',
            items: ['OWASP ZAP', 'OWASP Top 10']
        },
        {
            category: 'Cross-Platform Testing',
            icon: 'fa-display',
            items: ['Web', 'Android', 'iOS', 'Apple TV', 'Android TV']
        },
        {
            category: 'Defect & Production Support',
            icon: 'fa-bug',
            items: ['Root Cause Analysis', 'Production Issue Triage', 'Application Troubleshooting']
        },
        {
            category: 'Cloud & Monitoring',
            icon: 'fa-cloud',
            items: ['AWS (S3, EC2, IAM, CloudWatch, DynamoDB, Cognito)', 'Datadog']
        },
        {
            category: 'Methodologies',
            icon: 'fa-arrows-spin',
            items: ['Agile (Scrum)', 'SDLC', 'STLC']
        },
        {
            category: 'Databases & SQL',
            icon: 'fa-database',
            items: ['SQL', 'PostgreSQL (psql)', 'DBeaver']
        },
        {
            category: 'Programming',
            icon: 'fa-code',
            items: ['TypeScript', 'JavaScript']
        },
        {
            category: 'AI-Assisted Tools',
            icon: 'fa-robot',
            items: ['Claude Code', 'GitHub Copilot', 'Google Antigravity (Agentic IDE)', 'ChatGPT (Codex)']
        },
        {
            category: 'Domain Experience',
            icon: 'fa-satellite-dish',
            items: ['OTT Platforms', 'Broadcast & Streaming Operations', 'Content Management Systems']
        },
        {
            category: 'Collaboration',
            icon: 'fa-people-group',
            items: ['Jira', 'Confluence', 'Slack']
        }
    ];

    const experiences = [
        {
            period: 'November, 2026 - Present',
            title: 'Senior SQA Engineer',
            company: 'Neural Soft Limited',
            application: {
                label: 'Application',
                name: 'Enterprise ERP & HRMS Systems',
                description: 'Working on enterprise-grade custom ERP and HRMS applications designed to streamline business operations, workforce management, and organizational processes. The systems support various business functions through integrated modules and configurable workflows.'
            },
            responsibilities: [
                'Analyze business requirements, technical specifications, and user stories to define test strategies, identify potential risks, and ensure adequate test coverage',
                'Design and execute structured test plans and test cases covering functional, integration, regression, exploratory, and end-to-end testing across ERP and HRMS modules',
                'Develop and maintain scalable web automation frameworks using Playwright, TypeScript, and Page Object Model (POM), improving regression coverage and test maintainability',
                'Perform REST API testing using Postman, validating endpoints, authentication, request/response handling, error scenarios, and business logic',
                'Execute database validation using SQL, verifying data integrity, transactional accuracy, and consistency across interconnected modules',
                'Conduct performance and load testing using k6 to evaluate response times, system stability, and application behavior under concurrent user loads',
                'Manage the complete defect lifecycle through Jira, including bug investigation, severity assessment, root cause analysis, retesting, and regression validation',
                'Collaborate with developers, product stakeholders, and cross-functional teams throughout Agile sprints, contributing to release readiness, quality improvements, and continuous refinement of QA processes'
            ]
        },
        {
            period: 'September, 2026 - October, 2026',
            title: 'Senior SQA Engineer',
            company: 'Government of Sint Maarten, Kingdom of the Netherlands',
            application: {
                label: 'Project',
                name: 'eSXM | Citizen Portal & Admin Portal',
                description: 'A centralized government web application that enables citizens of Sint Maarten to access essential government services through a single platform. Comprising Citizen and Admin Portals, it integrates with third-party government offices and services including Civil Registry, Qmatic, and COCI, with key services such as NID registration, certificate issuance, and sole proprietorship registration.'
            },
            responsibilities: [
                'Prepared and executed test plans, test cases, and scenarios covering functional, integration, regression, smoke, and end-to-end testing',
                'Performed manual testing of Citizen and Admin Portals, covering business workflows, data validation, user permissions, and cross-browser compatibility',
                'Developed and maintained Playwright automation scripts using TypeScript and the Page Object Model (POM) for end-to-end and regression testing',
                'Conducted API and third-party integration testing to verify data exchange and workflows across external government systems',
                'Designed and executed performance and load tests using k6 to evaluate application stability, responsiveness, and scalability',
                'Managed defects in Jira, including bug reporting, prioritization, retesting, and regression validation in collaboration with developers',
                'Worked closely with developers, business analysts, and project stakeholders throughout the SDLC and Agile lifecycle, supporting requirement reviews, release validation, and QA sign-off'
            ]
        },
        {
            period: 'January, 2024 - September, 2026',
            title: 'Technical Support Associate | Software QA & Tech Support',
            company: 'Craftsmen Limited',
            application: {
                label: 'Application',
                name: 'Vimond VIA | OTT & Content Management Platform',
                description: 'Worked on a cloud-based SaaS platform for OTT streaming and digital content management, serving international media organizations including TV 2, TV4, Thomson Reuters, Comcast, Foxtel, and TV Media.'
            },
            responsibilities: [
                'Review business requirements, user stories, and acceptance criteria to identify testable requirements, edge cases, and risks',
                'Design and execute functional and regression test cases across cloud-based SaaS applications',
                'Validate REST APIs using Postman, verifying payloads, status codes, authentication, and business logic',
                'Execute cross-platform testing across Web, Android, iOS, Apple TV, and Android TV',
                'Built automated regression suites with BugBug, reaching ~90% coverage and cutting regression testing time from 5 days to 2',
                'Investigate production issues through log analysis and root cause analysis using Datadog and AWS CloudWatch'
            ]
        },
        {
            period: 'December, 2022 - January, 2024 (1 Year)',
            title: 'IT & Broadcast Engineer',
            company: 'Jamuna Television Ltd, a concern of Jamuna Group',
            application: {
                label: 'Applications',
                name: 'AVECO | Octopus Newsroom | Haivision',
                description: 'Worked with broadcast, newsroom, and media technology applications in a live television broadcasting environment, supporting application functionality, operational workflows, and technical troubleshooting.'
            },
            responsibilities: [
                'Monitored servers, networks, and system health across enterprise infrastructure supporting 500+ users',
                'Triaged and resolved critical L1/L2 technical incidents across Windows, Linux, and macOS environments',
                'Supported disaster recovery operations and ensured data backup integrity for business continuity'
            ],
            sections: [
                {
                    heading: 'Software Quality Assurance & Application Testing',
                    points: [
                        'Conducted User Acceptance Testing (UAT) and functional validation to ensure application behavior aligned with operational requirements',
                        'Validated application workflows and system functionality across newsroom and broadcast operations',
                        'Identified, reproduced, documented, and reported application defects and functional inconsistencies',
                        'Performed retesting and fix verification in collaboration with technical teams and software vendors',
                        'Collaborated with end users and technical stakeholders to investigate issues and improve application reliability'
                    ]
                },
                {
                    heading: 'IT Support & Operations',
                    points: [
                        'Provided application-level technical support and troubleshooting for broadcast and newsroom systems',
                        'Investigated application, system, and integration issues affecting broadcast workflows',
                        'Coordinated with internal technical teams and software vendors to resolve incidents and maintain operational continuity'
                    ]
                }
            ]
        },
        {
            period: 'November, 2021 - November, 2022 (1.1 Year)',
            title: 'BO & E',
            company: 'T Sports, a concern of Bashundhara Group',
            responsibilities: [
                'Maintained broadcast continuity by proactively monitoring workflows and transmission quality',
                'Managed ingest and archive workflows for seamless media operations with high accuracy and consistency'
            ]
        }
    ];

    const education = [
        {
            period: '2016 - 2020',
            degree: 'B.Sc in Electrical and Electronic Engineering',
            institution: 'North South University, Dhaka'
        },
        {
            period: '2014 - 2015',
            degree: 'Higher Secondary School Certificate',
            institution: 'Birshreshtha Noor Mohammad Public College, Dhaka'
        },
        {
            period: '2010 - 2012',
            degree: 'Secondary School Certificate',
            institution: 'Comilla Modern High School, Comilla'
        }
    ];

    const certifications: {
        year?: string;
        title: string;
        issuer: string;
        link?: string;
    }[] = [
        {
            year: '2026',
            title: 'The Complete Software Testing Bootcamp',
            issuer: 'Udemy',
            link: 'https://www.udemy.com/certificate/UC-9c7cdd45-f43c-46fd-a5e8-8c0a2655888f/'
        },
        {
            year: '2024',
            title: 'AWS Cloud Technical Essentials',
            issuer: 'Amazon Web Services',
            link: 'https://coursera.org/verify/NUK7RYKTU75D'
        },
        {
            year: '2025',
            title: 'SQL Basics',
            issuer: 'HackerRank',
            link: 'https://www.hackerrank.com/certificates/3798371304ba'
        },
        {
            year: '2023',
            title: 'Cisco Certified Network Associate (CCNA)',
            issuer: 'CSL Training',
            link: 'https://drive.google.com/file/d/1y6uIAJnzUEjZVBqYzGaNmVTRVWqnyeGF/view?usp=sharing'
        },
        {
            year: '2020 - 2021',
            title: 'Crash Course on Python',
            issuer: 'Google',
            link: 'https://coursera.org/share/7b38e5f7887f951f528684e2935cbcc1'
        },
        {
            year: '2022',
            title: 'IT Support Specialization',
            issuer: 'Google',
            link: 'https://coursera.org/share/83eee8cdbc24c97596a2ea628a23911a'
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.5 }
        }
    };

    return (
        <motion.div
            className="page about-page"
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
                    About Me
                </motion.h1>

                <motion.div
                    className="about-hero-card glass-effect"
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -4 }}
                >
                    <div className="about-photo-frame">
                        <div
                            className="about-photo-media"
                            style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/about/portrait.webp)` }}
                        >
                            <img
                                src={`${import.meta.env.BASE_URL}images/about/portrait.webp`}
                                alt="Jahidur Rahman presenting at a company AI workshop"
                                loading="lazy"
                            />
                        </div>
                        <span className="about-photo-badge">
                            <AnimatePresence mode="wait">
                                <motion.span
                                    key={identityTags[tagIndex].label}
                                    className="about-photo-badge-inner"
                                    initial={{ opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -6 }}
                                    transition={{ duration: 0.35 }}
                                >
                                    <i className={`fas ${identityTags[tagIndex].icon}`} aria-hidden="true"></i>
                                    {identityTags[tagIndex].label}
                                </motion.span>
                            </AnimatePresence>
                        </span>
                    </div>

                    <motion.div
                        className="about-hero-text"
                        variants={heroTextContainerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.span className="about-greeting" variants={heroTextItemVariants}>
                            Hi, I&apos;m Jahid
                        </motion.span>
                        <motion.p className="about-intro" variants={heroTextItemVariants}>
                            QA and Technical Support professional. Built automated regression suites that cut testing time from 5 days to 2 while reaching about 90% coverage, validated REST APIs to keep cloud-based SaaS releases reliable, and traced production issues to root cause using Datadog and AWS CloudWatch to protect uptime for end users. Comfortable testing across Web, Android, iOS, and TV platforms, with hands-on experience building Playwright automation frameworks wired into CI/CD pipelines with Docker.
                        </motion.p>
                    </motion.div>
                </motion.div>

                {/* Basic Info - New Icon Grid Design */}
                <motion.section
                    className="section"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.h2 variants={itemVariants} className="section-title">Basic Info</motion.h2>
                    <motion.dl className="basic-info-grid glass-effect" variants={itemVariants}>
                        <div className="basic-info-item">
                            <i className="fas fa-calendar-alt" aria-hidden="true"></i>
                            <div className="info-content">
                                <dt className="info-label">Birthdate</dt>
                                <dd className="info-value">January 13, 1998</dd>
                            </div>
                        </div>
                        <div className="basic-info-item">
                            <i className="fas fa-hourglass-half" aria-hidden="true"></i>
                            <div className="info-content">
                                <dt className="info-label">Age</dt>
                                <dd className="info-value">{age} Years Old</dd>
                            </div>
                        </div>
                        <div className="basic-info-item">
                            <i className="fas fa-user" aria-hidden="true"></i>
                            <div className="info-content">
                                <dt className="info-label">Gender</dt>
                                <dd className="info-value">Male</dd>
                            </div>
                        </div>
                        <div className="basic-info-item">
                            <i className="fas fa-flag" aria-hidden="true"></i>
                            <div className="info-content">
                                <dt className="info-label">Nationality</dt>
                                <dd className="info-value">Bangladeshi</dd>
                            </div>
                        </div>
                        <div className="basic-info-item">
                            <i className="fas fa-map-marker-alt" aria-hidden="true"></i>
                            <div className="info-content">
                                <dt className="info-label">City</dt>
                                <dd className="info-value">Dhaka</dd>
                            </div>
                        </div>
                        <div className="basic-info-item">
                            <i className="fas fa-globe-asia" aria-hidden="true"></i>
                            <div className="info-content">
                                <dt className="info-label">Country</dt>
                                <dd className="info-value">Bangladesh</dd>
                            </div>
                        </div>
                    </motion.dl>
                </motion.section>

                {/* Skills */}
                <motion.section
                    className="section"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <motion.h2 variants={itemVariants} className="section-title">Skills</motion.h2>
                    <motion.div className="skills-categories" variants={containerVariants}>
                        {skillCategories.map((group) => (
                            <motion.div key={group.category} className="skill-category" variants={itemVariants}>
                                <h3 className="skill-category-title">
                                    <i className={`fas ${group.icon}`} aria-hidden="true"></i>
                                    {group.category}
                                </h3>
                                <div className="skill-chip-row">
                                    {group.items.map((skill) => (
                                        <motion.span
                                            key={skill}
                                            className="skill-chip"
                                            whileHover={{ scale: 1.05, y: -3 }}
                                            transition={{ type: 'spring', stiffness: 300 }}
                                        >
                                            {skill}
                                        </motion.span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    <motion.div
                        className="skills-cta"
                        variants={itemVariants}
                    >
                        <Link to="/activities" className="skills-cta-btn">
                            <span>See These Skills in Action</span>
                            <i className="fas fa-arrow-right" aria-hidden="true"></i>
                        </Link>
                    </motion.div>
                </motion.section>

                {/* Experience */}
                <motion.section
                    className="section"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <motion.h2 variants={itemVariants} className="section-title">Career Experience</motion.h2>
                    <div className="timeline">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                className="timeline-item glass-effect"
                                variants={itemVariants}
                            >
                                <div className="timeline-marker"></div>
                                <div className="timeline-content">
                                    <span className="timeline-period">{exp.period}</span>
                                    <h3 className="timeline-title">{exp.title}</h3>
                                    <p className="timeline-company">{exp.company}</p>
                                    {exp.application && (
                                        <p className="timeline-application-name">
                                            <span className="timeline-application-label">{exp.application.label}</span>
                                            {exp.application.name}
                                        </p>
                                    )}
                                    <button
                                        type="button"
                                        className="timeline-toggle"
                                        aria-expanded={openRoles.includes(index)}
                                        aria-controls={`role-${index}`}
                                        onClick={() => toggleRole(index)}
                                    >
                                        {openRoles.includes(index) ? 'Hide details' : 'Show details'}
                                        <i className="fas fa-chevron-down" aria-hidden="true"></i>
                                    </button>
                                    <div
                                        id={`role-${index}`}
                                        className={`timeline-details${openRoles.includes(index) ? ' open' : ''}`}
                                    >
                                        <div>
                                            {exp.application && (
                                                <div className="timeline-application">
                                                    <p className="timeline-application-desc">{exp.application.description}</p>
                                                </div>
                                            )}
                                            <ul className="timeline-responsibilities">
                                                {exp.responsibilities.map((point, i) => (
                                                    <li key={i}>{point}</li>
                                                ))}
                                            </ul>
                                            {exp.sections?.map((section) => (
                                                <div key={section.heading} className="timeline-subsection">
                                                    <h4 className="timeline-subheading">{section.heading}</h4>
                                                    <ul className="timeline-responsibilities">
                                                        {section.points.map((point, i) => (
                                                            <li key={i}>{point}</li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* Education */}
                <motion.section
                    className="section"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <motion.h2 variants={itemVariants} className="section-title">Education</motion.h2>
                    <div className="timeline">
                        {education.map((edu, index) => (
                            <motion.div
                                key={index}
                                className="timeline-item glass-effect"
                                variants={itemVariants}
                                whileHover={{ x: 10 }}
                                whileTap={{ x: 10, scale: 0.98 }}
                                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                            >
                                <div className="timeline-marker"></div>
                                <div className="timeline-content">
                                    <span className="timeline-period">{edu.period}</span>
                                    <h3 className="timeline-title">{edu.degree}</h3>
                                    <p className="timeline-company">{edu.institution}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* Certifications */}
                <motion.section
                    className="section"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <motion.h2 variants={itemVariants} className="section-title">License and Certification</motion.h2>
                    <motion.div className="cert-grid" variants={containerVariants}>
                        {certifications.map((cert, index) => (
                            <motion.div
                                key={index}
                                className="cert-card glass-effect"
                                variants={itemVariants}
                                whileHover={{ y: -10 }}
                            >
                                {cert.year && <span className="cert-year">{cert.year}</span>}
                                <h3 className="cert-title">{cert.title}</h3>
                                <p className="cert-issuer">{cert.issuer}</p>
                                {cert.link && (
                                    <a
                                        href={cert.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="cert-link"
                                    >
                                        View Credential →
                                    </a>
                                )}
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.section>

                <RecommendationsCarousel />
            </div>
        </motion.div>
    );
};

export default About;
