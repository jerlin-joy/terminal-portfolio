import { Profile } from '../models/resume.model';

export class ResumeService {
    public getProfile(): Profile {
        return {
            name: 'Jerlin Joy',
            title: 'Senior Software Engineer',
            location: 'Kozhikode, Kerala, India',
            phone: '+91 8943240593',
            email: 'jerlin-joy@outlook.com',
            summary:
                'Senior Software Engineer with 6+ years of experience in architecting scalable distributed systems and high-performance backends. Expertise in Node.js, TypeScript, and AWS, with a proven track record of leading high-impact projects and implementing complex microservices architectures. Specialist in event-driven systems, payment gateway orchestration, and grounding LLM reasoning in deterministic logic for reliable AI solutions.',
            skills: {
                programming_languages: [
                    'Node.js',
                    'TypeScript',
                    'JavaScript',
                    'Bash',
                    'Go',
                    'Python'
                ],
                frameworks_libraries: [
                    'NestJS',
                    'Express.js',
                    'Fastify',
                    'Flask',
                    'GraphQL',
                    'gRPC',
                    'React.js'
                ],
                databases: [
                    'PostgreSQL',
                    'MongoDB',
                    'MySQL',
                    'DynamoDB',
                    'InfluxDB',
                    'Redis'
                ],
                tools_platforms: [
                    'Docker',
                    'AWS',
                    'GCP',
                    'Git',
                    'Kafka',
                    'Terraform',
                    'CI/CD',
                    'SonarQube'
                ],
                concepts: [
                    'System Design',
                    'Event-Driven Architecture',
                    'Microservices',
                    'RESTful APIs'
                ]
            },
            experience: [
                {
                    company: 'DBiz.ai',
                    role: 'Senior Software Engineer',
                    duration: 'Oct 2024 – Present',
                    responsibilities: [
                        'Architected a high-performance backend for a UAE-based digital real estate platform, enabling end-to-end paperless property transactions.',
                        'Integrated multiple payment gateways (Stripe, Lean Tech) using NestJS Microservices, reducing integration complexity and refactoring code to improve maintainability by 35%.',
                        'Optimized database schemas and API response times to handle high-concurrency property listings.'
                    ],
                    tech_stack: [
                        'NestJS',
                        'Microservices',
                        'Payment Gateways',
                        'PostgreSQL'
                    ]
                },
                {
                    company: 'Simelabs',
                    role: 'Software Engineer',
                    duration: 'Dec 2022 – Oct 2024',
                    responsibilities: [
                        'Developed a satellite telemetry dashboard, increasing data processing throughput by 35% and automating reporting.',
                        'Refactored legacy codebase to eliminate redundancies, resulting in a 20% reduction in monthly AWS infrastructure costs.',
                        'Engineered real-time data integration pipelines using InfluxDB V3 for high-frequency telemetry storage.'
                    ],
                    tech_stack: [
                        'Node.js',
                        'TypeScript',
                        'AWS',
                        'PostgreSQL',
                        'InfluxDB'
                    ]
                },
                {
                    company: 'Accubits Technologies Inc',
                    role: 'Jr. Node.js Developer',
                    duration: 'Feb 2022 – Nov 2022',
                    responsibilities: [
                        'Enhanced payment processing efficiency by 30% for the Nuuway NFT marketplace by implementing an optimized event-driven architecture.',
                        'Architected a scalable mail delivery microservice using RabbitMQ, improving delivery performance by 40%.',
                        'Developed robust backend services using PostgreSQL and Node.js, ensuring 99.9% uptime for core messaging features.'
                    ],
                    tech_stack: ['Node.js', 'RabbitMQ', 'PostgreSQL', 'AWS']
                },
                {
                    company: 'Zpacetech',
                    role: 'Full Stack Developer',
                    duration: 'Oct 2020 – Feb 2022',
                    responsibilities: [
                        "Engineered APIs for 'GetFollow', a B2B SaaS real-time location tracking app used by 50+ organizations.",
                        'Managed end-to-end production deployment and monitoring on AWS, utilizing Node.js and MongoDB.'
                    ],
                    tech_stack: ['Node.js', 'MongoDB', 'AWS']
                }
            ],
            projects: [
                {
                    name: 'Live Aldar',
                    company: 'DBiz.ai',
                    description:
                        'Architected a high-performance NestJS backend for a digital real estate platform, enabling end-to-end paperless property transactions and leasing.',
                    tech: ['NestJS']
                },
                {
                    name: 'Autonomous AI Scrum Master',
                    company: 'Personal',
                    description:
                        "Engineered a local-first, RAG-based agent using NestJS, Ollama, and pgvector to automate sprint risk detection with a 'math-first' deterministic approach, eliminating API costs and hallucinations.",
                    tech: ['NestJS', 'Ollama', 'pgvector', 'RAG']
                },
                {
                    name: 'PGM-AST',
                    company: 'Simelabs',
                    description:
                        'Built a satellite monitoring dashboard with Node.js/InfluxDB; improved data speeds by 35%.',
                    impact: 'Improved data speed by 35%',
                    tech: [
                        'Node.js',
                        'TypeScript',
                        'AWS',
                        'PostgreSQL',
                        'InfluxDB'
                    ]
                },
                {
                    name: 'Scramble ID',
                    company: 'Simelabs',
                    description:
                        'Streamlined auth workflows using Redis and DynamoDB; reduced code redundancy by 40%.',
                    impact: 'Reduced redundant code by 40%',
                    tech: ['Node.js', 'TypeScript', 'AWS', 'Redis', 'DynamoDB']
                },
                {
                    name: 'Nuuway NFT Marketplace',
                    company: 'Accubits',
                    description:
                        'Engineered an event-driven payment architecture that boosted processing efficiency by 30% and launched a RabbitMQ-based mail microservice, improving delivery performance by 40%.',
                    tech: ['Node.js', 'RabbitMQ', 'PostgreSQL']
                },
                {
                    name: 'GetFollow B2B SaaS',
                    company: 'Zpacetech',
                    description:
                        'Architected and deployed a scalable real-time location tracking API using Node.js and MongoDB, successfully supporting 50+ organizations with high-concurrency data streaming.',
                    tech: ['Node.js', 'MongoDB', 'AWS']
                }
            ],
            personal_projects: [
                {
                    name: 'Resume Generator',
                    description:
                        'Developed a dynamic PDF generator using AWS Lambda, S3, and ReactJS.',
                    tech: ['Node.js', 'Python', 'AWS Lambda', 'S3', 'ReactJS']
                },
                {
                    name: 'System Utilities',
                    description:
                        'Created custom Linux utilities (Bash/X11) for i3wm toast notifications and display management.',
                    tech: ['Bash', 'X11']
                }
            ],
            education: [
                {
                    degree: 'BSc Computer Science',
                    institution:
                        'Little Flower Institute Of Social Sciences and Health',
                    duration: '2017 – 2020'
                }
            ],
            contact_links: {
                github: 'https://github.com/jerlin-joy',
                linkedin: 'https://linkedin.com/in/jerlin-joy',
                leetcode: 'https://leetcode.com/u/Jerlinjoy46'
            }
        };
    }
}
