<?php

namespace Database\Seeders;

use App\Models\AboutSection;
use App\Models\Education;
use App\Models\Experience;
use App\Models\HeroSection;
use App\Models\Profile;
use App\Models\Project;
use App\Models\ProjectCategory;
use App\Models\ProjectImage;
use App\Models\SeoSetting;
use App\Models\Service;
use App\Models\SiteSetting;
use App\Models\Skill;
use App\Models\SocialLink;
use App\Support\PortfolioCache;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Storage;

class PortfolioContentSeeder extends Seeder
{
    public function run(): void
    {
        $this->seedSeedVisualAssets();

        Profile::query()->updateOrCreate(
            ['id' => 1],
            [
                'full_name' => 'Your Name',
                'brand_name' => 'DEV.ARCH',
                'headline' => 'PHP Backend Developer',
                'subheadline' => 'Laravel Specialist · API Architecture · Full-Stack Systems',
                'short_bio' => 'Backend software engineer with nearly 7 years of hands-on PHP and Laravel experience designing RESTful APIs, relational databases, and maintainable production platforms.',
                'years_of_experience_label' => 'Nearly 7 Years',
                'location' => 'Your City, Country (Edit in Admin)',
                'email' => 'contact@example.com',
                'phone' => null,
                'availability_status' => 'Open to Backend Engineering & Consulting',
                'is_available' => true,
                'avatar_path' => 'seed/avatar-architect.svg',
                'cv_path' => null,
                'cv_filename' => null,
            ]
        );

        SiteSetting::query()->updateOrCreate(
            ['id' => 1],
            [
                'site_name' => 'PHP Backend Developer Portfolio',
                'site_tagline' => 'Laravel · RESTful APIs · Distributed Systems',
                'logo_path' => null,
                'favicon_path' => null,
                'contact_email' => 'contact@example.com',
                'contact_phone' => null,
                'contact_location' => 'Remote / Worldwide (Edit in Admin)',
                'footer_description' => 'Building resilient PHP & Laravel backends, clean REST APIs, and scalable full-stack architectures with long-term maintainability in mind.',
                'copyright_name' => 'Your Name',
                'enable_3d_effects' => true,
                'show_testimonials' => true,
                'show_education' => true,
                'show_certifications' => true,
                'maintenance_mode' => false,
            ]
        );

        HeroSection::query()->updateOrCreate(
            ['id' => 1],
            [
                'eyebrow_text' => 'PHP BACKEND DEVELOPER · NEARLY 7 YEARS EXPERIENCE',
                'title' => 'Engineering Resilient',
                'highlighted_title' => 'PHP & Laravel Systems',
                'subtitle' => 'RESTful APIs · Database Architecture · Performance Optimization',
                'description' => 'Focused on building clean Laravel backends, secure authentication flows, scalable MySQL & PostgreSQL schemas, and reliable third-party integrations across sports, news, lottery, and HRM platforms.',
                'primary_cta_label' => 'View Projects',
                'primary_cta_url' => '#projects',
                'secondary_cta_label' => 'Contact Me',
                'secondary_cta_url' => '#contact',
                'show_cv_button' => true,
                'cv_button_label' => 'Download CV',
                'show_social_links' => true,
                'three_d_mode' => 'architectural_core',
                'accent_color' => '#38BDF8',
                'is_active' => true,
            ]
        );

        AboutSection::query()->updateOrCreate(
            ['id' => 1],
            [
                'section_title' => 'Backend Precision, End-to-End Clarity',
                'section_subtitle' => 'About Me',
                'biography' => '<p>I am a <strong>PHP Backend Developer</strong> with nearly 7 years of experience building, maintaining, and scaling production web applications primarily powered by <strong>PHP and Laravel</strong>.</p><p>My day-to-day work spans designing RESTful APIs, structuring authentication and authorization flows, modeling normalized relational databases, integrating third-party services, diagnosing complex production issues, and improving application performance.</p><p>Alongside backend engineering, I work comfortably across modern frontend stacks including Vue.js, React, Next.js, and Tailwind CSS, as well as supporting infrastructure tools such as Docker, Redis, MySQL, PostgreSQL, RabbitMQ, Python, and Golang.</p>',
                'career_background' => 'Over nearly 7 years in PHP engineering, I have developed APIs, maintained long-lived production systems, resolved critical bugs, implemented new business features, and improved application performance across sports platforms, news platforms, lottery systems, and HRM systems.',
                'development_philosophy' => 'Reliable software starts with clear domain boundaries, explicit data contracts, disciplined database design, and code that teammates can reason about and extend safely months or years later.',
                'working_approach' => 'I approach every system methodically: understand the operational constraints first, profile before optimizing, keep API surfaces predictable, and pair pragmatic delivery with maintainable engineering standards.',
                'strengths' => [
                    [
                        'title' => 'Laravel & API Architecture',
                        'description' => 'Designing versioned RESTful APIs, clean service layers, authentication flows, and strict request validation.',
                    ],
                    [
                        'title' => 'Database Design & Tuning',
                        'description' => 'Normalized MySQL & PostgreSQL schemas, targeted indexing, query optimization, and Redis caching strategies.',
                    ],
                    [
                        'title' => 'System Maintenance & Stability',
                        'description' => 'Debugging complex production edge cases, refactoring legacy bottlenecks, and safely evolving existing platforms.',
                    ],
                    [
                        'title' => 'Cross-Stack Collaboration',
                        'description' => 'Hands-on familiarity with Vue.js, React, Next.js, and Tailwind CSS to ensure seamless API-to-UI delivery.',
                    ],
                ],
                'technical_interests' => [
                    'System Architecture',
                    'High-Performance APIs',
                    'Database Internals & Indexing',
                    'Message Queues & Async Processing',
                    'Containerized Workflows',
                    'Polyglot Backend Services (Go & Python)',
                ],
                'profile_image_path' => 'seed/avatar-architect.svg',
                'is_active' => true,
            ]
        );

        $this->seedSkills();
        $this->seedExperiences();
        $this->seedProjectsAndCategories();
        $this->seedServices();
        $this->seedEducation();
        $this->seedSocialLinks();
        $this->seedSeoSettings();

        // Note: Testimonials and Certifications are intentionally NOT seeded with fake claims.
        // Add real testimonials and verified certifications through the Filament admin panel (/admin).

        PortfolioCache::invalidateAll();
    }

    protected function seedSkills(): void
    {
        $skills = [
            // Backend Development
            ['name' => 'PHP', 'slug' => 'php', 'category' => 'backend', 'icon' => 'code-2', 'proficiency_label' => 'Core Stack', 'proficiency_level' => 95, 'description' => 'Nearly 7 years of production object-oriented PHP development.', 'is_featured' => true, 'display_order' => 1],
            ['name' => 'Laravel', 'slug' => 'laravel', 'category' => 'backend', 'icon' => 'layers', 'proficiency_label' => 'Primary Framework', 'proficiency_level' => 95, 'description' => 'Eloquent ORM, queues, caching, authorization, APIs, and ecosystem architecture.', 'is_featured' => true, 'display_order' => 2],
            ['name' => 'Golang', 'slug' => 'golang', 'category' => 'backend', 'icon' => 'cpu', 'proficiency_label' => 'Backend Services', 'proficiency_level' => 72, 'description' => 'Concurrent backend utilities and lightweight service components.', 'is_featured' => true, 'display_order' => 3],
            ['name' => 'Python', 'slug' => 'python', 'category' => 'backend', 'icon' => 'terminal', 'proficiency_label' => 'Scripting & Services', 'proficiency_level' => 75, 'description' => 'Automation scripts, data processing workflows, and backend tooling.', 'is_featured' => false, 'display_order' => 4],

            // API Development
            ['name' => 'RESTful APIs', 'slug' => 'restful-apis', 'category' => 'api', 'icon' => 'webhook', 'proficiency_label' => 'Core Specialty', 'proficiency_level' => 94, 'description' => 'Versioned resource endpoints, pagination, rate limiting, and clean contracts.', 'is_featured' => true, 'display_order' => 1],
            ['name' => 'Authentication & Security', 'slug' => 'authentication-security', 'category' => 'api', 'icon' => 'shield-check', 'proficiency_label' => 'Core Specialty', 'proficiency_level' => 90, 'description' => 'Token/session auth, RBAC policies, input validation, and hardened endpoints.', 'is_featured' => true, 'display_order' => 2],
            ['name' => 'Third-Party Integrations', 'slug' => 'third-party-integrations', 'category' => 'api', 'icon' => 'plug', 'proficiency_label' => 'Production Experience', 'proficiency_level' => 90, 'description' => 'External data feeds, webhooks, payment/notification gateways, and resilient retries.', 'is_featured' => false, 'display_order' => 3],
            ['name' => 'System Architecture', 'slug' => 'system-architecture', 'category' => 'api', 'icon' => 'network', 'proficiency_label' => 'Core Specialty', 'proficiency_level' => 88, 'description' => 'Modular boundaries, decoupled services, and maintainable domain design.', 'is_featured' => true, 'display_order' => 4],

            // Database
            ['name' => 'MySQL', 'slug' => 'mysql', 'category' => 'database', 'icon' => 'database', 'proficiency_label' => 'Primary RDBMS', 'proficiency_level' => 92, 'description' => 'Schema design, composite indexing, EXPLAIN analysis, and query optimization.', 'is_featured' => true, 'display_order' => 1],
            ['name' => 'PostgreSQL', 'slug' => 'postgresql', 'category' => 'database', 'icon' => 'database', 'proficiency_label' => 'Production Experience', 'proficiency_level' => 82, 'description' => 'Relational modeling, JSONB indexing, and transactional integrity.', 'is_featured' => true, 'display_order' => 2],
            ['name' => 'Redis', 'slug' => 'redis', 'category' => 'database', 'icon' => 'zap', 'proficiency_label' => 'Caching & Queues', 'proficiency_level' => 88, 'description' => 'High-speed caching, cache invalidation strategies, rate limiting, and pub/sub.', 'is_featured' => true, 'display_order' => 3],

            // Frontend Development
            ['name' => 'Vue.js', 'slug' => 'vuejs', 'category' => 'frontend', 'icon' => 'layout-template', 'proficiency_label' => 'Frontend Stack', 'proficiency_level' => 84, 'description' => 'Component architecture, reactive state, and API-driven SPA/SSR apps.', 'is_featured' => true, 'display_order' => 1],
            ['name' => 'React', 'slug' => 'react', 'category' => 'frontend', 'icon' => 'atom', 'proficiency_label' => 'Frontend Stack', 'proficiency_level' => 78, 'description' => 'Interactive UI components and modern hooks-based frontend applications.', 'is_featured' => false, 'display_order' => 2],
            ['name' => 'Next.js', 'slug' => 'nextjs', 'category' => 'frontend', 'icon' => 'globe', 'proficiency_label' => 'SSR Frontend', 'proficiency_level' => 76, 'description' => 'Server-rendered React applications integrated with backend APIs.', 'is_featured' => false, 'display_order' => 3],
            ['name' => 'Tailwind CSS', 'slug' => 'tailwind-css', 'category' => 'frontend', 'icon' => 'palette', 'proficiency_label' => 'Styling System', 'proficiency_level' => 85, 'description' => 'Utility-first responsive layouts and consistent design systems.', 'is_featured' => false, 'display_order' => 4],
            ['name' => 'JavaScript', 'slug' => 'javascript', 'category' => 'frontend', 'icon' => 'braces', 'proficiency_label' => 'Core Web', 'proficiency_level' => 84, 'description' => 'Modern ES syntax, async HTTP integration, and browser interactions.', 'is_featured' => false, 'display_order' => 5],
            ['name' => 'HTML & CSS', 'slug' => 'html-css', 'category' => 'frontend', 'icon' => 'file-code', 'proficiency_label' => 'Core Web', 'proficiency_level' => 88, 'description' => 'Semantic markup, accessible structures, and responsive styling.', 'is_featured' => false, 'display_order' => 6],

            // DevOps & Tools
            ['name' => 'Docker', 'slug' => 'docker', 'category' => 'devops', 'icon' => 'container', 'proficiency_label' => 'Containerization', 'proficiency_level' => 84, 'description' => 'Multi-container local environments, service composition, and reproducible deployments.', 'is_featured' => true, 'display_order' => 1],
            ['name' => 'RabbitMQ', 'slug' => 'rabbitmq', 'category' => 'devops', 'icon' => 'git-branch', 'proficiency_label' => 'Message Broker', 'proficiency_level' => 80, 'description' => 'Asynchronous background workers, decoupled event processing, and job queues.', 'is_featured' => true, 'display_order' => 2],

            // Other Technologies & Practices
            ['name' => 'Performance Optimization', 'slug' => 'performance-optimization', 'category' => 'other', 'icon' => 'gauge', 'proficiency_label' => 'Core Strength', 'proficiency_level' => 90, 'description' => 'Eliminating N+1 queries, tuning indexes, caching hot paths, and lowering latency.', 'is_featured' => true, 'display_order' => 1],
            ['name' => 'Legacy System Maintenance', 'slug' => 'legacy-system-maintenance', 'category' => 'other', 'icon' => 'wrench', 'proficiency_label' => 'Core Strength', 'proficiency_level' => 90, 'description' => 'Root-cause debugging, incremental refactoring, and stabilizing production systems.', 'is_featured' => false, 'display_order' => 2],
        ];

        foreach ($skills as $skill) {
            Skill::query()->updateOrCreate(
                ['slug' => $skill['slug']],
                array_merge($skill, ['is_published' => true])
            );
        }
    }

    protected function seedExperiences(): void
    {
        if (Experience::query()->count() > 0) {
            return;
        }

        Experience::query()->create([
            'company_name' => 'Company / Organization Name (Edit in Admin)',
            'job_title' => 'Senior PHP & Laravel Backend Developer',
            'employment_type' => 'Full-time',
            'location' => 'Edit Location in Admin',
            'start_date' => '2022-01-01',
            'end_date' => null,
            'is_current' => true,
            'period_label' => 'Recent Role — Present (Update Dates in Admin)',
            'description' => 'Editable career entry aligned with backend architecture, API engineering, and platform performance work across production PHP/Laravel systems.',
            'responsibilities' => [
                'Design and implement versioned RESTful APIs and authentication flows using PHP and Laravel.',
                'Architect and optimize MySQL and PostgreSQL database schemas, indexes, and Redis caching layers.',
                'Integrate external third-party APIs and asynchronous RabbitMQ worker pipelines.',
                'Maintain existing production platforms, diagnose bugs, and ship new business capabilities reliably.',
            ],
            'technologies' => ['PHP', 'Laravel', 'MySQL', 'PostgreSQL', 'Redis', 'RabbitMQ', 'Docker', 'Vue.js'],
            'achievements' => [],
            'is_published' => true,
            'display_order' => 1,
        ]);

        Experience::query()->create([
            'company_name' => 'Previous Organization Name (Edit in Admin)',
            'job_title' => 'PHP Backend Developer',
            'employment_type' => 'Full-time',
            'location' => 'Edit Location in Admin',
            'start_date' => '2019-01-01',
            'end_date' => '2021-12-31',
            'is_current' => false,
            'period_label' => 'Earlier Career Period (Update Dates in Admin)',
            'description' => 'Editable career entry reflecting core PHP backend development, system maintenance, feature delivery, and web platform support.',
            'responsibilities' => [
                'Built and maintained backend modules for content, sports, and business operations platforms.',
                'Resolved production issues, refactored legacy workflows, and improved query execution efficiency.',
                'Collaborated with frontend engineers consuming JSON APIs across Vue.js and React applications.',
            ],
            'technologies' => ['PHP', 'Laravel', 'MySQL', 'RESTful APIs', 'JavaScript', 'HTML', 'CSS'],
            'achievements' => [],
            'is_published' => true,
            'display_order' => 2,
        ]);
    }

    protected function seedProjectsAndCategories(): void
    {
        $categoriesData = [
            ['name' => 'Sports Platforms', 'slug' => 'sports-platforms', 'description' => 'Live match data, schedules, content feeds, and high-concurrency sports APIs.', 'icon' => 'trophy', 'display_order' => 1],
            ['name' => 'News Platforms', 'slug' => 'news-platforms', 'description' => 'Editorial workflows, content publishing pipelines, and cached media delivery.', 'icon' => 'newspaper', 'display_order' => 2],
            ['name' => 'Lottery Systems', 'slug' => 'lottery-systems', 'description' => 'Transactional integrity, result pipelines, scheduling, and audit-ready backends.', 'icon' => 'ticket', 'display_order' => 3],
            ['name' => 'HRM Systems', 'slug' => 'hrm-systems', 'description' => 'Employee lifecycle, attendance, permissions, and enterprise organizational tools.', 'icon' => 'users', 'display_order' => 4],
        ];

        $categories = [];
        foreach ($categoriesData as $cat) {
            $categories[$cat['slug']] = ProjectCategory::query()->updateOrCreate(
                ['slug' => $cat['slug']],
                array_merge($cat, ['is_active' => true])
            );
        }

        $projectsData = [
            [
                'title' => 'Sports Data & Match Platform',
                'slug' => 'sports-platform',
                'category_slug' => 'sports-platforms',
                'short_description' => 'Backend architecture and RESTful API platform built with Laravel, MySQL, and Redis to serve structured fixtures, standings, and third-party sports feeds.',
                'full_description' => '<p><em>Editable case study placeholder — customize exact details, live URLs, and screenshots from the Filament admin panel.</em></p><p>Designed and maintained a PHP/Laravel backend powering a sports web and mobile ecosystem. The architecture focuses on clean REST API contracts, scheduled third-party feed synchronization, normalized relational data storage, and Redis-backed caching to keep read-heavy endpoints responsive during peak match windows.</p><p>Key technical responsibilities included backend API design, queue-driven feed ingestion, query tuning, bug resolution, and ongoing platform maintenance.</p>',
                'architecture_notes' => 'Laravel REST API layer with Redis read-through caching, scheduled third-party provider sync workers, and indexed MySQL fixture/team tables.',
                'role' => 'PHP Backend Developer',
                'client_label' => 'Editable in Admin',
                'period_label' => 'Editable in Admin',
                'thumbnail_path' => 'seed/projects/sports-cover.svg',
                'gallery' => [
                    ['image_path' => 'seed/projects/sports-arch.svg', 'caption' => 'API & Feed Synchronization Architecture (Replace with real screenshot in CMS)', 'alt_text' => 'Sports platform architecture visual'],
                    ['image_path' => 'seed/projects/sports-data.svg', 'caption' => 'Caching & Match Endpoint Overview (Replace with real screenshot in CMS)', 'alt_text' => 'Sports data caching visual'],
                ],
                'technologies' => ['PHP', 'Laravel', 'MySQL', 'Redis', 'RESTful APIs', 'Third-Party Integrations', 'Docker'],
                'is_featured' => true,
                'display_order' => 1,
            ],
            [
                'title' => 'Digital News Publishing Platform',
                'slug' => 'news-platform',
                'category_slug' => 'news-platforms',
                'short_description' => 'High-read editorial publishing backend with structured taxonomy management, media workflows, SEO metadata control, and fast cached API delivery.',
                'full_description' => '<p><em>Editable case study placeholder — customize exact details, live URLs, and screenshots from the Filament admin panel.</em></p><p>Developed and maintained backend APIs and administrative workflows for a digital news platform. Engineered to support editorial publishing pipelines, multi-category article organization, scheduled releases, and responsive frontend consumption through cleanly cached REST endpoints.</p><p>Focused on database indexing for archive and category queries, reliable cache invalidation upon article publication, and long-term maintainability.</p>',
                'architecture_notes' => 'Normalized editorial schema with eager-loaded category/author relations, versioned Redis cache invalidation on publish, and SEO-ready API payloads.',
                'role' => 'PHP Backend Developer',
                'client_label' => 'Editable in Admin',
                'period_label' => 'Editable in Admin',
                'thumbnail_path' => 'seed/projects/news-cover.svg',
                'gallery' => [
                    ['image_path' => 'seed/projects/news-arch.svg', 'caption' => 'Editorial Publishing & Cache Pipeline (Replace with real screenshot in CMS)', 'alt_text' => 'News publishing pipeline visual'],
                ],
                'technologies' => ['PHP', 'Laravel', 'MySQL', 'Redis', 'Vue.js', 'Tailwind CSS', 'RESTful APIs'],
                'is_featured' => true,
                'display_order' => 2,
            ],
            [
                'title' => 'Lottery Operations & Results System',
                'slug' => 'lottery-system',
                'category_slug' => 'lottery-systems',
                'short_description' => 'Transactional backend system built for structured draw workflows, strict validation, asynchronous queue processing, and reliable audit trails.',
                'full_description' => '<p><em>Editable case study placeholder — customize exact details, live URLs, and screenshots from the Filament admin panel.</em></p><p>Engineered and supported backend services for a lottery system requiring strict relational consistency, deterministic validation rules, background message processing, and clear operational reporting.</p><p>Key engineering focus areas included database transaction safety, RabbitMQ/queue decoupling for background tasks, API security, defect investigation, and performance optimization under burst traffic.</p>',
                'architecture_notes' => 'ACID-compliant MySQL transactions paired with RabbitMQ asynchronous workers, strict request validation, and Redis-backed rate limiting.',
                'role' => 'PHP Backend Developer',
                'client_label' => 'Editable in Admin',
                'period_label' => 'Editable in Admin',
                'thumbnail_path' => 'seed/projects/lottery-cover.svg',
                'gallery' => [
                    ['image_path' => 'seed/projects/lottery-arch.svg', 'caption' => 'Transactional Processing & Queue Topology (Replace with real screenshot in CMS)', 'alt_text' => 'Lottery system queue architecture visual'],
                ],
                'technologies' => ['PHP', 'Laravel', 'MySQL', 'Redis', 'RabbitMQ', 'Docker', 'RESTful APIs'],
                'is_featured' => true,
                'display_order' => 3,
            ],
            [
                'title' => 'HR Management System (HRM)',
                'slug' => 'hr-management-system',
                'category_slug' => 'hrm-systems',
                'short_description' => 'Enterprise human resources platform covering organizational hierarchy, employee profiles, role-based access control, and modular operational APIs.',
                'full_description' => '<p><em>Editable case study placeholder — customize exact details, live URLs, and screenshots from the Filament admin panel.</em></p><p>Built and evolved backend modules for an internal HR Management System supporting structured organizational departments, employee lifecycle workflows, permissions, and reporting endpoints.</p><p>Emphasized clean relational database modeling, granular authentication and authorization policies, maintainable Laravel service architecture, and dependable integration with modern JavaScript frontends.</p>',
                'architecture_notes' => 'Modular Laravel domain services, fine-grained RBAC authorization, normalized PostgreSQL/MySQL HR entities, and Vue/React-ready REST APIs.',
                'role' => 'PHP Backend Developer',
                'client_label' => 'Editable in Admin',
                'period_label' => 'Editable in Admin',
                'thumbnail_path' => 'seed/projects/hrm-cover.svg',
                'gallery' => [
                    ['image_path' => 'seed/projects/hrm-arch.svg', 'caption' => 'RBAC & Organizational Domain Model (Replace with real screenshot in CMS)', 'alt_text' => 'HRM domain model visual'],
                ],
                'technologies' => ['PHP', 'Laravel', 'PostgreSQL', 'MySQL', 'Docker', 'Vue.js', 'Authentication'],
                'is_featured' => true,
                'display_order' => 4,
            ],
        ];

        foreach ($projectsData as $data) {
            $categorySlug = $data['category_slug'];
            $gallery = $data['gallery'];
            unset($data['category_slug'], $data['gallery']);

            $project = Project::query()->updateOrCreate(
                ['slug' => $data['slug']],
                array_merge($data, [
                    'status' => Project::STATUS_PUBLISHED,
                    'published_at' => now(),
                ])
            );

            if (isset($categories[$categorySlug])) {
                $project->categories()->sync([$categories[$categorySlug]->id]);
            }

            if ($project->images()->count() === 0) {
                foreach ($gallery as $index => $item) {
                    ProjectImage::query()->create([
                        'project_id' => $project->id,
                        'image_path' => $item['image_path'],
                        'caption' => $item['caption'],
                        'alt_text' => $item['alt_text'],
                        'display_order' => $index + 1,
                    ]);
                }
            }
        }
    }

    protected function seedServices(): void
    {
        $services = [
            [
                'title' => 'Laravel Backend Development',
                'slug' => 'laravel-backend-development',
                'short_description' => 'End-to-end backend application architecture built on modern PHP and Laravel best practices.',
                'description' => 'Clean modular Laravel architectures covering domain logic, Eloquent modeling, authentication, queues, scheduled jobs, and admin tooling tailored for long-term maintainability.',
                'icon' => 'server',
                'deliverables' => ['Modular Laravel architecture', 'Authentication & RBAC', 'Background queues & workers', 'Automated test coverage'],
                'display_order' => 1,
            ],
            [
                'title' => 'REST API Development',
                'slug' => 'rest-api-development',
                'short_description' => 'Versioned, secure, and well-documented RESTful APIs built for web, mobile, and partner clients.',
                'description' => 'Predictable JSON resource contracts with strict Form Request validation, pagination, filtering, rate limiting, and clean error handling.',
                'icon' => 'webhook',
                'deliverables' => ['Versioned API endpoints', 'Validation & API Resources', 'Rate limiting & security', 'Frontend-ready contracts'],
                'display_order' => 2,
            ],
            [
                'title' => 'Database Architecture and Optimization',
                'slug' => 'database-architecture-optimization',
                'short_description' => 'Normalized MySQL and PostgreSQL schemas engineered for data integrity and fast query execution.',
                'description' => 'Schema design, migration planning, indexing strategy, elimination of N+1 queries, and Redis caching layers to keep data operations dependable as volume grows.',
                'icon' => 'database',
                'deliverables' => ['Normalized schema design', 'Index & query profiling', 'N+1 elimination', 'Redis caching layers'],
                'display_order' => 3,
            ],
            [
                'title' => 'Third-party API Integration',
                'slug' => 'third-party-api-integration',
                'short_description' => 'Resilient connections with external data feeds, webhooks, and partner service APIs.',
                'description' => 'Fault-tolerant HTTP clients, webhook verification, asynchronous ingestion pipelines via queues or RabbitMQ, and clear error observability.',
                'icon' => 'plug',
                'deliverables' => ['Provider sync pipelines', 'Webhook handling', 'Retry & failure handling', 'Structured logging'],
                'display_order' => 4,
            ],
            [
                'title' => 'Existing System Maintenance',
                'slug' => 'existing-system-maintenance',
                'short_description' => 'Steady stewardship, root-cause bug fixing, and safe feature evolution for live PHP applications.',
                'description' => 'Taking ownership of established PHP/Laravel codebases to stabilize recurring defects, upgrade dependencies safely, and deliver new product requirements without regressions.',
                'icon' => 'wrench',
                'deliverables' => ['Root-cause bug resolution', 'Safe legacy refactoring', 'Dependency upgrades', 'Incremental feature delivery'],
                'display_order' => 5,
            ],
            [
                'title' => 'Application Performance Optimization',
                'slug' => 'application-performance-optimization',
                'short_description' => 'Targeted backend profiling and caching improvements that reduce latency and resource load.',
                'description' => 'Systematic analysis of slow endpoints, heavy database queries, unoptimized serialization, and blocking synchronous tasks moved cleanly to async queues.',
                'icon' => 'gauge',
                'deliverables' => ['Endpoint latency profiling', 'SQL & ORM optimization', 'Cache invalidation design', 'Async job offloading'],
                'display_order' => 6,
            ],
        ];

        foreach ($services as $service) {
            Service::query()->updateOrCreate(
                ['slug' => $service['slug']],
                array_merge($service, ['is_featured' => true, 'is_published' => true])
            );
        }
    }

    protected function seedEducation(): void
    {
        if (Education::query()->count() > 0) {
            return;
        }

        Education::query()->create([
            'institution' => 'University / Institution Name (Edit in Admin)',
            'degree' => 'Bachelor of Science (Edit in Admin)',
            'field_of_study' => 'Computer Science / Software Engineering',
            'start_year' => 'YYYY',
            'end_year' => 'YYYY',
            'location' => 'Edit Location in Admin',
            'description' => 'Update this entry with your actual academic background through the Filament Education resource, or unpublish it if not needed.',
            'is_published' => true,
            'display_order' => 1,
        ]);
    }

    protected function seedSocialLinks(): void
    {
        $links = [
            ['platform' => 'github', 'label' => 'GitHub', 'url' => 'https://github.com/your-username', 'icon' => 'github', 'display_order' => 1],
            ['platform' => 'linkedin', 'label' => 'LinkedIn', 'url' => 'https://linkedin.com/in/your-profile', 'icon' => 'linkedin', 'display_order' => 2],
            ['platform' => 'email', 'label' => 'Email', 'url' => 'mailto:contact@example.com', 'icon' => 'mail', 'display_order' => 3],
        ];

        foreach ($links as $link) {
            SocialLink::query()->updateOrCreate(
                ['platform' => $link['platform']],
                array_merge($link, ['is_published' => true])
            );
        }
    }

    protected function seedSeoSettings(): void
    {
        $seoEntries = [
            [
                'page_key' => 'default',
                'meta_title' => 'PHP Backend Developer | Laravel & REST API Systems Architect',
                'meta_description' => 'Portfolio of a PHP Backend Developer with nearly 7 years of Laravel, RESTful API, MySQL, PostgreSQL, Redis, Docker, and Vue.js experience.',
                'meta_keywords' => 'PHP Backend Developer, Laravel Developer, REST API Architecture, MySQL, PostgreSQL, Redis, Vue.js, Nuxt',
                'og_title' => 'PHP Backend Developer — Systems & API Engineering Portfolio',
                'og_description' => 'Nearly 7 years building resilient PHP/Laravel backends, scalable APIs, and modern full-stack web platforms.',
                'twitter_card' => 'summary_large_image',
                'robots' => 'index, follow',
            ],
            [
                'page_key' => 'home',
                'meta_title' => 'PHP Backend Developer | Laravel Architecture & 3D Developer Portfolio',
                'meta_description' => 'Explore backend engineering projects across sports, news, lottery, and HRM platforms built with PHP, Laravel, MySQL, Redis, and modern frontend technologies.',
                'meta_keywords' => 'PHP Developer Portfolio, Laravel Backend Engineer, API Developer, Sports Platform, HRM System',
                'og_title' => 'PHP Backend Developer Portfolio',
                'og_description' => 'Resilient Laravel backends, RESTful APIs, database architecture, and performance optimization.',
                'twitter_card' => 'summary_large_image',
                'robots' => 'index, follow',
            ],
            [
                'page_key' => 'projects',
                'meta_title' => 'Featured Engineering Projects | PHP & Laravel Backend Portfolio',
                'meta_description' => 'Browse published backend and full-stack architecture projects across sports platforms, news platforms, lottery systems, and HRM systems.',
                'meta_keywords' => 'Laravel Projects, Backend Case Studies, Sports API, News Platform, Lottery System, HRM System',
                'og_title' => 'Projects — PHP & Laravel Backend Portfolio',
                'og_description' => 'Architectural case studies across sports, news, lottery, and HRM domains.',
                'twitter_card' => 'summary_large_image',
                'robots' => 'index, follow',
            ],
        ];

        foreach ($seoEntries as $entry) {
            SeoSetting::query()->updateOrCreate(
                ['page_key' => $entry['page_key']],
                $entry
            );
        }
    }

    protected function seedSeedVisualAssets(): void
    {
        $disk = Storage::disk('public');

        $assets = [
            'seed/avatar-architect.svg' => $this->makeAvatarSvg(),
            'seed/projects/sports-cover.svg' => $this->makeProjectSvg('SPORTS PLATFORM', 'Real-Time Match & Feed API', '#38BDF8', '#0EA5E9', 'REST API · REDIS · MYSQL · FEEDS'),
            'seed/projects/sports-arch.svg' => $this->makeDiagramSvg('SPORTS FEED PIPELINE', 'Provider Feed -> Queue Worker -> MySQL -> Redis Cache -> REST API', '#38BDF8'),
            'seed/projects/sports-data.svg' => $this->makeDiagramSvg('READ-HEAVY CACHE TOPOLOGY', 'Versioned Redis Keys · Sub-millisecond Fixture Reads · Indexed Standings', '#22D3EE'),
            'seed/projects/news-cover.svg' => $this->makeProjectSvg('NEWS PLATFORM', 'Editorial CMS & Content Delivery', '#E5B567', '#F59E0B', 'LARAVEL · VUE.JS · SEO · CACHE'),
            'seed/projects/news-arch.svg' => $this->makeDiagramSvg('EDITORIAL PUBLISHING FLOW', 'Author Draft -> Taxonomy Index -> Publish Event -> Cache Flush -> SSR Edge', '#E5B567'),
            'seed/projects/lottery-cover.svg' => $this->makeProjectSvg('LOTTERY SYSTEM', 'Transactional Engine & Draw Pipelines', '#818CF8', '#6366F1', 'ACID MYSQL · RABBITMQ · REDIS'),
            'seed/projects/lottery-arch.svg' => $this->makeDiagramSvg('ASYNC DRAW ARCHITECTURE', 'Validated Entry -> ACID Ledger -> RabbitMQ Broker -> Audit & Settlement', '#818CF8'),
            'seed/projects/hrm-cover.svg' => $this->makeProjectSvg('HRM SYSTEM', 'Enterprise Workforce & RBAC Core', '#34D399', '#10B981', 'POSTGRESQL · LARAVEL · RBAC · API'),
            'seed/projects/hrm-arch.svg' => $this->makeDiagramSvg('MODULAR HR DOMAIN', 'Org Tree -> Role Policies -> Attendance & Lifecycle -> Reporting API', '#34D399'),
        ];

        foreach ($assets as $path => $svg) {
            if (! $disk->exists($path)) {
                $disk->put($path, $svg);
            }
        }
    }

    protected function makeAvatarSvg(): string
    {
        return <<<'SVG'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 760" fill="none">
  <defs>
    <radialGradient id="g1" cx="50%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.28"/>
      <stop offset="55%" stop-color="#1E293B" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#07080D" stop-opacity="1"/>
    </radialGradient>
    <linearGradient id="ring" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.8"/>
      <stop offset="50%" stop-color="#E5B567" stop-opacity="0.5"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0.15"/>
    </linearGradient>
  </defs>
  <rect width="640" height="760" fill="#0B0E17"/>
  <rect width="640" height="760" fill="url(#g1)"/>
  <g opacity="0.18" stroke="#94A3B8" stroke-width="1">
    <path d="M0 120H640M0 240H640M0 360H640M0 480H640M0 600H640"/>
    <path d="M120 0V760M240 0V760M360 0V760M480 0V760"/>
  </g>
  <circle cx="320" cy="310" r="185" stroke="url(#ring)" stroke-width="1.5" stroke-dasharray="6 8"/>
  <circle cx="320" cy="310" r="135" stroke="#38BDF8" stroke-opacity="0.35" stroke-width="1"/>
  <polygon points="320,175 437,242 437,378 320,445 203,378 203,242" fill="#0F172A" fill-opacity="0.72" stroke="url(#ring)" stroke-width="1.5"/>
  <polygon points="320,215 402,262 402,358 320,405 238,358 238,262" fill="none" stroke="#38BDF8" stroke-opacity="0.45" stroke-width="1"/>
  <text x="320" y="302" text-anchor="middle" fill="#F3F5F9" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="38" font-weight="700" letter-spacing="6">&lt;/&gt;</text>
  <text x="320" y="346" text-anchor="middle" fill="#38BDF8" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13" letter-spacing="4">PHP · LARAVEL</text>
  <rect x="70" y="555" width="500" height="120" rx="16" fill="#0F1422" fill-opacity="0.88" stroke="#38BDF8" stroke-opacity="0.22"/>
  <text x="104" y="602" fill="#94A3B8" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13" letter-spacing="2">PROFILE PORTRAIT PLACEHOLDER</text>
  <text x="104" y="636" fill="#F3F5F9" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="600">Upload your photo in Filament Admin</text>
  <circle cx="534" cy="615" r="7" fill="#34D399"/>
</svg>
SVG;
    }

    protected function makeProjectSvg(string $badge, string $subtitle, string $accentA, string $accentB, string $stack): string
    {
        return <<<SVG
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 720" fill="none">
  <defs>
    <radialGradient id="glow" cx="72%" cy="28%" r="60%">
      <stop offset="0%" stop-color="{$accentA}" stop-opacity="0.30"/>
      <stop offset="50%" stop-color="{$accentB}" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#07080D" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="line" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="{$accentA}" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="{$accentB}" stop-opacity="0.15"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="720" fill="#090C14"/>
  <rect width="1200" height="720" fill="url(#glow)"/>
  <g opacity="0.14" stroke="#64748B" stroke-width="1">
    <path d="M0 90H1200M0 180H1200M0 270H1200M0 360H1200M0 450H1200M0 540H1200M0 630H1200"/>
    <path d="M120 0V720M240 0V720M360 0V720M480 0V720M600 0V720M720 0V720M840 0V720M960 0V720M1080 0V720"/>
  </g>
  <g transform="translate(830 330)">
    <circle r="210" stroke="url(#line)" stroke-width="1.5" stroke-dasharray="8 10"/>
    <circle r="150" stroke="{$accentA}" stroke-opacity="0.35" stroke-width="1.2"/>
    <polygon points="0,-120 104,-60 104,60 0,120 -104,60 -104,-60" fill="#0D1322" fill-opacity="0.85" stroke="{$accentA}" stroke-width="2"/>
    <polygon points="0,-72 62,-36 62,36 0,72 -62,36 -62,-36" fill="none" stroke="{$accentA}" stroke-opacity="0.55" stroke-width="1.5"/>
    <line x1="-104" y1="-60" x2="104" y2="60" stroke="{$accentA}" stroke-opacity="0.28"/>
    <line x1="104" y1="-60" x2="-104" y2="60" stroke="{$accentA}" stroke-opacity="0.28"/>
    <circle cx="0" cy="-120" r="6" fill="{$accentA}"/>
    <circle cx="104" cy="60" r="6" fill="{$accentA}"/>
    <circle cx="-104" cy="60" r="6" fill="{$accentA}"/>
  </g>
  <rect x="82" y="96" width="230" height="36" rx="18" fill="{$accentA}" fill-opacity="0.14" stroke="{$accentA}" stroke-opacity="0.45"/>
  <text x="197" y="119" text-anchor="middle" fill="{$accentA}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13" font-weight="700" letter-spacing="2.5">{$badge}</text>
  <text x="82" y="220" fill="#F8FAFC" font-family="system-ui, -apple-system, sans-serif" font-size="48" font-weight="700">{$subtitle}</text>
  <text x="82" y="274" fill="#94A3B8" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="16" letter-spacing="2">{$stack}</text>
  <rect x="82" y="510" width="490" height="114" rx="16" fill="#0F1525" fill-opacity="0.9" stroke="#FFFFFF" stroke-opacity="0.09"/>
  <circle cx="114" cy="548" r="5" fill="#F43F5E"/>
  <circle cx="134" cy="548" r="5" fill="#F59E0B"/>
  <circle cx="154" cy="548" r="5" fill="#10B981"/>
  <text x="114" y="592" fill="#CBD5E1" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="14">GET /api/v1/projects · 200 OK · cached</text>
</svg>
SVG;
    }

    protected function makeDiagramSvg(string $title, string $flow, string $accent): string
    {
        return <<<SVG
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 680" fill="none">
  <rect width="1200" height="680" fill="#080B12"/>
  <g opacity="0.12" stroke="#64748B" stroke-width="1">
    <path d="M0 85H1200M0 170H1200M0 255H1200M0 340H1200M0 425H1200M0 510H1200M0 595H1200"/>
    <path d="M120 0V680M240 0V680M360 0V680M480 0V680M600 0V680M720 0V680M840 0V680M960 0V680M1080 0V680"/>
  </g>
  <text x="80" y="106" fill="{$accent}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="15" font-weight="700" letter-spacing="3">{$title}</text>
  <rect x="80" y="170" width="220" height="140" rx="16" fill="#0F1627" stroke="{$accent}" stroke-opacity="0.5"/>
  <text x="190" y="232" text-anchor="middle" fill="#F8FAFC" font-family="system-ui, sans-serif" font-size="18" font-weight="600">Client / Feed</text>
  <text x="190" y="262" text-anchor="middle" fill="#94A3B8" font-family="ui-monospace, monospace" font-size="12">HTTPS · JSON</text>
  <line x1="300" y1="240" x2="380" y2="240" stroke="{$accent}" stroke-width="2" stroke-dasharray="6 6"/>
  <rect x="380" y="170" width="240" height="140" rx="16" fill="#111A2E" stroke="{$accent}" stroke-width="1.5"/>
  <text x="500" y="232" text-anchor="middle" fill="#F8FAFC" font-family="system-ui, sans-serif" font-size="18" font-weight="600">Laravel API Core</text>
  <text x="500" y="262" text-anchor="middle" fill="{$accent}" font-family="ui-monospace, monospace" font-size="12">Validation · Services</text>
  <line x1="620" y1="240" x2="700" y2="240" stroke="{$accent}" stroke-width="2" stroke-dasharray="6 6"/>
  <rect x="700" y="170" width="210" height="140" rx="16" fill="#0F1627" stroke="{$accent}" stroke-opacity="0.5"/>
  <text x="805" y="232" text-anchor="middle" fill="#F8FAFC" font-family="system-ui, sans-serif" font-size="18" font-weight="600">Redis / Queue</text>
  <text x="805" y="262" text-anchor="middle" fill="#94A3B8" font-family="ui-monospace, monospace" font-size="12">Cache · Async Jobs</text>
  <line x1="910" y1="240" x2="960" y2="240" stroke="{$accent}" stroke-width="2" stroke-dasharray="6 6"/>
  <rect x="960" y="170" width="160" height="140" rx="16" fill="#0F1627" stroke="{$accent}" stroke-opacity="0.5"/>
  <text x="1040" y="232" text-anchor="middle" fill="#F8FAFC" font-family="system-ui, sans-serif" font-size="18" font-weight="600">MySQL</text>
  <text x="1040" y="262" text-anchor="middle" fill="#94A3B8" font-family="ui-monospace, monospace" font-size="12">Indexed RDBMS</text>
  <rect x="80" y="420" width="1040" height="150" rx="18" fill="#0D121F" stroke="#FFFFFF" stroke-opacity="0.08"/>
  <text x="120" y="485" fill="#E2E8F0" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="16">{$flow}</text>
  <text x="120" y="528" fill="#64748B" font-family="system-ui, -apple-system, sans-serif" font-size="15">Architecture placeholder image — upload real project screenshots via Filament Admin (/admin).</text>
</svg>
SVG;
    }
}
