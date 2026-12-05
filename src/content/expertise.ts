/**
 * Data for the expertise map: industries → projects → stack.
 * Follow the public-safety rules in ./expertise-types.ts: clients that are not
 * public appear only as anonymous descriptions; no dates per project, no
 * numbers, no money.
 */
import type { Expertise } from './expertise-types';

export const expertise: Expertise = {
  layers: {
    frontend: { en: 'Frontend', ro: 'Frontend', fr: 'Front-end' },
    backend: { en: 'Backend', ro: 'Backend', fr: 'Back-end' },
    data: { en: 'Data', ro: 'Date', fr: 'Données' },
    ai: { en: 'AI', ro: 'AI', fr: 'IA' },
    infra: { en: 'Infrastructure', ro: 'Infrastructură', fr: 'Infrastructure' },
    craft: { en: 'Engineering craft', ro: 'Practici de inginerie', fr: 'Pratiques d’ingénierie' },
  },

  techs: [
    // Frontend
    { id: 'html', name: 'HTML', layer: 'frontend', since: 2016 },
    { id: 'css', name: 'CSS', layer: 'frontend', since: 2016 },
    { id: 'javascript', name: 'JavaScript', layer: 'frontend', since: 2016 },
    { id: 'scss', name: 'SCSS', layer: 'frontend', since: 2019 },
    { id: 'vue', name: 'Vue.js', layer: 'frontend', since: 2019 },
    { id: 'typescript', name: 'TypeScript', layer: 'frontend', since: 2020 },
    { id: 'react', name: 'React', layer: 'frontend', since: 2021 },
    { id: 'react-native', name: 'React Native', layer: 'frontend', since: 2019 },
    { id: 'react-admin', name: 'React-Admin', layer: 'frontend', since: 2022 },
    { id: 'apollo', name: 'Apollo Client', layer: 'frontend', since: 2021 },
    { id: 'mustache', name: 'Mustache templates', layer: 'craft', since: 2021 },
    { id: 'twig', name: 'Twig', layer: 'frontend', since: 2023 },
    { id: 'nextjs', name: 'Next.js', layer: 'frontend', since: 2026 },
    { id: 'inertia', name: 'Inertia.js', layer: 'frontend', since: 2026 },
    { id: 'tailwind', name: 'Tailwind CSS', layer: 'frontend', since: 2026 },
    { id: 'shadcn', name: 'shadcn/ui', layer: 'frontend', since: 2026 },
    { id: 'vite', name: 'Vite', layer: 'frontend', since: 2026 },
    { id: 'astro', name: 'Astro', layer: 'frontend', since: 2026 },
    { id: 'react-flow', name: 'React Flow', layer: 'frontend', since: 2026 },
    { id: 'kotlin', name: 'Kotlin', layer: 'frontend', since: 2026 },
    { id: 'android', name: 'Android', layer: 'frontend', since: 2026 },
    { id: 'cpp', name: 'C++', layer: 'frontend', since: 2026 },
    { id: 'pyside6', name: 'PySide6', layer: 'frontend', since: 2026 },

    // Backend
    { id: 'csharp', name: 'C#', layer: 'backend', since: 2016 },
    { id: 'php', name: 'PHP', layer: 'backend', since: 2016 },
    { id: 'dotnet', name: '.NET', layer: 'backend', since: 2016 },
    { id: 'python', name: 'Python', layer: 'backend', since: 2018 },
    { id: 'nodejs', name: 'Node.js', layer: 'backend', since: 2020 },
    { id: 'moleculer', name: 'Moleculer', layer: 'backend', since: 2022 },
    { id: 'mqtt', name: 'MQTT', layer: 'backend', since: 2019 },
    { id: 'laravel', name: 'Laravel', layer: 'backend', since: 2019 },
    { id: 'django', name: 'Django', layer: 'backend', since: 2018 },
    { id: 'flask', name: 'Flask', layer: 'backend', since: 2018 },
    { id: 'haskell', name: 'Haskell', layer: 'backend', since: 2020 },
    { id: 'graphql', name: 'GraphQL', layer: 'backend', since: 2020 },
    { id: 'rabbitmq', name: 'RabbitMQ', layer: 'backend', since: 2020 },
    { id: 'shopify', name: 'Shopify', layer: 'backend', since: 2021 },
    { id: 'drupal', name: 'Drupal', layer: 'backend', since: 2023 },
    { id: 'go', name: 'Go', layer: 'backend', since: 2023 },
    { id: 'temporal', name: 'Temporal', layer: 'backend', since: 2023 },
    { id: 'scm-integrations', name: 'SCM integrations', layer: 'backend', since: 2023 },
    { id: 'n8n', name: 'n8n', layer: 'backend', since: 2023 },
    { id: 'filament', name: 'Filament', layer: 'backend', since: 2024 },
    { id: 'fastapi', name: 'FastAPI', layer: 'backend', since: 2025 },
    { id: 'sqlmodel', name: 'SQLModel', layer: 'backend', since: 2025 },
    { id: 'freqtrade', name: 'Freqtrade', layer: 'backend', since: 2025 },
    { id: 'grpc', name: 'gRPC', layer: 'backend', since: 2026 },
    { id: 'stripe', name: 'Stripe', layer: 'backend', since: 2026 },

    // Data
    { id: 'sql', name: 'SQL', layer: 'data', since: 2019 },
    { id: 'mysql', name: 'MySQL', layer: 'data', since: 2020 },
    { id: 'redis', name: 'Redis', layer: 'data', since: 2020 },
    { id: 'elasticsearch', name: 'Elasticsearch', layer: 'data', since: 2021 },
    { id: 'minio', name: 'MinIO', layer: 'data', since: 2025 },
    { id: 'prefect', name: 'Prefect', layer: 'data', since: 2025 },
    { id: 'influxdb', name: 'InfluxDB', layer: 'data', since: 2025 },
    { id: 'kafka', name: 'Kafka', layer: 'data', since: 2023 },
    { id: 'postgresql', name: 'PostgreSQL', layer: 'data', since: 2023 },
    { id: 'libsql', name: 'libSQL', layer: 'data', since: 2026 },
    { id: 'parquet', name: 'Parquet', layer: 'data', since: 2026 },
    { id: 'jupyter', name: 'Jupyter', layer: 'data', since: 2026 },

    // AI
    { id: 'nlp', name: 'NLP', layer: 'ai', since: 2018 },
    { id: 'llm', name: 'LLMs', layer: 'ai', since: 2025 },
    { id: 'chronos', name: 'Chronos-2', layer: 'ai', since: 2026 },
    { id: 'mcp', name: 'MCP', layer: 'ai', since: 2026 },
    { id: 'claude-code', name: 'Claude Code', layer: 'ai', since: 2026 },
    { id: 'whisper', name: 'whisper.cpp', layer: 'ai', since: 2026 },
    { id: 'ollama', name: 'Ollama', layer: 'ai', since: 2026 },

    // Infrastructure
    { id: 'aws', name: 'AWS', layer: 'infra', since: 2018 },
    { id: 'vba', name: 'VBA and Excel', layer: 'craft', since: 2018 },
    { id: 'docker', name: 'Docker', layer: 'infra', since: 2019 },
    { id: 'localstack', name: 'LocalStack', layer: 'infra', since: 2020 },
    { id: 'tech-guidance', name: 'Technical guidance', layer: 'craft', since: 2025 },
    { id: 'mentoring', name: 'Mentoring', layer: 'craft', since: 2016 },
    { id: 'nginx', name: 'Nginx', layer: 'infra', since: 2019 },
    { id: 'dhall', name: 'Dhall', layer: 'infra', since: 2020 },
    { id: 'terraform', name: 'Terraform', layer: 'infra', since: 2022 },
    { id: 'gcp', name: 'Google Cloud', layer: 'infra', since: 2023 },
    { id: 'kubernetes', name: 'Kubernetes', layer: 'infra', since: 2023 },
    { id: 'helm', name: 'Helm', layer: 'infra', since: 2023 },
    { id: 'argocd', name: 'Argo CD', layer: 'infra', since: 2023 },
    { id: 'argo-workflows', name: 'Argo Workflows', layer: 'infra', since: 2023 },
    { id: 'tilt', name: 'Tilt', layer: 'infra', since: 2023 },
    { id: 'datadog', name: 'Datadog', layer: 'infra', since: 2023 },
    { id: 'vault', name: 'Vault', layer: 'infra', since: 2025 },
    { id: 'windows-server', name: 'Windows Server', layer: 'infra', since: 2025 },
    { id: 'cloudflare', name: 'Cloudflare', layer: 'infra', since: 2026 },
    { id: 'digitalocean', name: 'DigitalOcean', layer: 'infra', since: 2026 },

    // Engineering craft
    { id: 'ci-cd', name: 'CI/CD', layer: 'craft', since: 2019 },
    { id: 'testing', name: 'Test automation', layer: 'craft', since: 2020 },
    { id: 'dependency-upgrades', name: 'Dependency automation', layer: 'craft', since: 2023 },
    { id: 'on-call', name: 'On-call', layer: 'craft', since: 2023 },
    { id: 'shape-up', name: 'Shape Up', layer: 'craft', since: 2023 },
    { id: 'sentry', name: 'Sentry', layer: 'craft', since: 2023 },
    { id: 'loki', name: 'Loki', layer: 'craft', since: 2024 },
    { id: 'prometheus', name: 'Prometheus', layer: 'craft', since: 2025 },
    { id: 'grafana', name: 'Grafana', layer: 'craft', since: 2025 },
    { id: 'architecture-docs', name: 'ADR / C4 / DBML', layer: 'craft', since: 2025 },
    { id: 'mtls', name: 'mTLS', layer: 'craft', since: 2026 },
  ],

  industries: [
    {
      id: 'logistics',
      name: { en: 'Logistics and fulfilment', ro: 'Logistică și fulfilment', fr: 'Logistique et préparation de commandes' },
      blurb: {
        en: 'Moving goods: parcel pipelines, address validation and labels, transport operations, goods receipt and orders.',
        ro: 'Mișcarea mărfii: fluxuri de colete, validarea adreselor și etichete, operațiuni de transport, recepție marfă și comenzi.',
        fr: 'Des flux de colis : commandes, validation d’adresses, étiquettes et les services qui font circuler les paquets.',
      },
    },
    {
      id: 'public-sector',
      name: { en: 'Public sector and publishing', ro: 'Sector public și publicații', fr: 'Secteur public et édition' },
      blurb: {
        en: 'Data and publishing platforms for public institutions: orders, addresses and the APIs behind them.',
        ro: 'Platforme de date și publicare pentru instituții publice: comenzi, adrese și API-urile din spatele lor.',
        fr: 'Des plateformes de données et de publication pour des institutions publiques : commandes, adresses et les API qui les portent.',
      },
    },
    {
      id: 'automotive',
      name: { en: 'Automotive', ro: 'Industria auto', fr: 'Automobile' },
      blurb: {
        en: 'Digital asset management for car brands: libraries, kits and usage statistics.',
        ro: 'Managementul resurselor digitale pentru mărci auto: biblioteci, kituri și statistici de utilizare.',
        fr: 'La gestion des actifs numériques pour des marques automobiles : bibliothèques, kits et statistiques d’usage.',
      },
    },
    {
      id: 'print',
      name: { en: 'Print and customer communications', ro: 'Tipar și comunicare cu clienții', fr: 'Impression et communication client' },
      blurb: {
        en: 'Print shops and print-heavy back offices: quotes, orders, production and integrations.',
        ro: 'Tipografii și back-office-uri cu mult tipar: oferte, comenzi, producție și integrări.',
        fr: 'Des imprimeries et des back-offices d’impression : devis, commandes, production et intégrations.',
      },
    },
    {
      id: 'manufacturing',
      name: { en: 'Manufacturing', ro: 'Producție industrială', fr: 'Industrie' },
      blurb: {
        en: 'Shop-floor software: production execution, quality and plant-to-central sync.',
        ro: 'Software pentru fabrică: execuția producției, calitate și sincronizarea dintre fabrici și sediul central.',
        fr: 'Des logiciels d’atelier : exécution de la production, qualité et synchronisation entre usines et site central.',
      },
    },
    {
      id: 'retail',
      name: { en: 'Retail and e-commerce', ro: 'Retail și e-commerce', fr: 'Commerce et e-commerce' },
      blurb: {
        en: 'The operations behind online shops: ERP, restocking, demand forecasting and returns.',
        ro: 'Operațiunile din spatele magazinelor online: ERP, reaprovizionare, prognoza cererii și retururi.',
        fr: 'Les opérations derrière les boutiques en ligne : ERP, réassort, prévision de la demande et retours.',
      },
    },
    {
      id: 'fintech',
      name: { en: 'Fintech and trading', ro: 'Fintech și trading', fr: 'Fintech et trading' },
      blurb: {
        en: 'A fintech marketplace, payment plugins and market-data infrastructure for crypto trading.',
        ro: 'Un marketplace fintech, plugin-uri de plată și infrastructură de date de piață pentru trading crypto.',
        fr: 'Une marketplace fintech, des modules de paiement et une infrastructure de données de marché pour le trading crypto.',
      },
    },
    {
      id: 'jobs',
      name: { en: 'HR tech and the job market', ro: 'HR tech și piața muncii', fr: 'RH et marché de l’emploi' },
      blurb: {
        en: 'Job data at every step: feeds, ads, search, resumes and matching.',
        ro: 'Date despre joburi la fiecare pas: fluxuri, anunțuri, căutare, CV-uri și potrivire.',
        fr: 'Les données de l’emploi à chaque étape : flux, annonces, recherche, CV et mise en correspondance.',
      },
    },
    {
      id: 'education',
      name: { en: 'Education', ro: 'Educație', fr: 'Éducation' },
      blurb: {
        en: 'My university: its website, built and maintained over the long run, and my own master’s research.',
        ro: 'Universitatea mea: site-ul ei, construit și întreținut pe termen lung, și propria mea cercetare de master.',
        fr: 'Le site d’une université : admissions, formations et gouvernance, conçu et maintenu dans la durée.',
      },
    },
    {
      id: 'operations',
      name: { en: 'Business operations and ERP', ro: 'Operațiuni și ERP', fr: 'Opérations et ERP' },
      blurb: {
        en: 'Software for the people who run the day-to-day: ERP access, service desks, back-office apps and automations.',
        ro: 'Software pentru oamenii care țin firma în mișcare zi de zi: acces la ERP, gestiunea unui service, aplicații de back-office și automatizări.',
        fr: 'Des logiciels pour celles et ceux qui font tourner l’entreprise au quotidien : accès à l’ERP, SAV, applications back-office et automatisations.',
      },
    },
    {
      id: 'devtools',
      name: {
        en: 'Developer tools, platforms and security',
        ro: 'Unelte pentru dezvoltatori, platforme și securitate',
        fr: 'Outils de développement, plateformes et sécurité',
      },
      blurb: {
        en: 'What engineers build on: dependency upgrades, cloud platforms and security control.',
        ro: 'Fundația pe care construiesc inginerii: actualizări de dependențe, platforme cloud și control de securitate.',
        fr: 'Ce sur quoi s’appuient les ingénieurs : mises à jour de dépendances, plateformes cloud et contrôle de sécurité.',
      },
    },
    {
      id: 'media',
      name: { en: 'Media and VR', ro: 'Media și VR', fr: 'Médias et VR' },
      blurb: {
        en: 'Playing and understanding media: a VR player with a home server, and live radio captions.',
        ro: 'Să redai și să înțelegi media: un player VR cu server de acasă și subtitrări live pentru radio.',
        fr: 'Lire et comprendre les médias : un lecteur VR avec serveur domestique, et des sous-titres en direct pour la radio.',
      },
    },
    {
      id: 'opensource',
      name: { en: 'Open source and volunteering', ro: 'Open source și voluntariat', fr: 'Open source et bénévolat' },
      blurb: {
        en: 'Volunteer work: mentoring young coders, open-source projects I used or believed in, and technical guidance for a nonprofit in education.',
        ro: 'Muncă voluntară: mentorat pentru tineri programatori, proiecte open source pe care le-am folosit sau în care am crezut și îndrumare tehnică pentru un nonprofit din educație.',
        fr: 'Du bénévolat : du mentorat pour de jeunes codeurs, des projets open source que j’utilisais ou auxquels je croyais, et un accompagnement technique pour une association dans l’éducation.',
      },
    },
  ],

  projects: [
    // Logistics and fulfilment
    {
      id: 'parcel-processing',
      industry: 'logistics',
      kind: 'client',
      name: {
        en: 'Parcel processing for a global energy group',
        ro: 'Procesarea coletelor pentru un grup energetic global',
        fr: 'Traitement de colis pour un groupe énergétique mondial',
      },
      named: false,
      role: { en: 'Tech Lead', ro: 'Tech Lead', fr: 'Tech Lead' },
      built: {
        en: [
          'Laravel microservices for orders and address resolution, talking over GraphQL, RabbitMQ and Redis',
          'Stock items, plus label and letter generation for outgoing parcels',
          'Vue dashboards in TypeScript: login, charts, address lists and i18n',
          'Test suites, CI/CD pipelines, staging deploys and automated dependency updates',
        ],
        ro: [
          'Microservicii Laravel pentru comenzi și rezolvarea adreselor, care comunică prin GraphQL, RabbitMQ și Redis',
          'Articole de stoc, plus generarea de etichete și scrisori pentru coletele expediate',
          'Dashboard-uri Vue în TypeScript: autentificare, grafice, liste de adrese și i18n',
          'Suite de teste, pipeline-uri CI/CD, deploy-uri pe staging și actualizări automate de dependențe',
        ],
        fr: [
          'Des microservices Laravel pour les commandes et la résolution d’adresses, reliés par GraphQL, RabbitMQ et Redis',
          'Les articles en stock, et la génération d’étiquettes et de courriers pour les colis expédiés',
          'Des tableaux de bord Vue en TypeScript : connexion, graphiques, listes d’adresses et i18n',
          'Des suites de tests, des pipelines CI/CD, des déploiements en préproduction et des mises à jour automatiques des dépendances',
        ],
      },
      tech: ['laravel', 'graphql', 'rabbitmq', 'redis', 'mysql', 'vue', 'typescript', 'react', 'php', 'docker', 'testing', 'ci-cd', 'dependency-upgrades'],
    },

    // Public sector and publishing
    {
      id: 'publishing-platform',
      industry: 'public-sector',
      kind: 'client',
      name: {
        en: 'A data and publishing platform for a European public institution',
        ro: 'O platformă de date și publicare pentru o instituție publică europeană',
        fr: 'Une plateforme de données et de publication pour une institution publique européenne',
      },
      named: false,
      role: { en: 'Tech Lead', ro: 'Tech Lead', fr: 'Tech Lead' },
      built: {
        en: [
          'Laravel GraphQL API on Lighthouse, started from a boilerplate I wrote',
          'React and Apollo front end in TypeScript',
          'Order and address validation, and carton-weight calculation',
          'Test coverage, CI/CD and automated dependency updates',
        ],
        ro: [
          'API GraphQL în Laravel, pe Lighthouse, pornit dintr-un boilerplate scris de mine',
          'Frontend React și Apollo, în TypeScript',
          'Validarea comenzilor și a adreselor, plus calculul greutății cutiilor',
          'Acoperire cu teste, CI/CD și actualizări automate de dependențe',
        ],
        fr: [
          'Une API GraphQL en Laravel sur Lighthouse, construite à partir d’un boilerplate que j’avais écrit',
          'Un front-end React et Apollo en TypeScript',
          'La validation des commandes et des adresses, et le calcul du poids des cartons',
          'La couverture de tests, la CI/CD et les mises à jour automatiques des dépendances',
        ],
      },
      tech: ['laravel', 'graphql', 'react', 'apollo', 'typescript', 'php', 'docker', 'testing', 'ci-cd', 'dependency-upgrades'],
    },

    // Automotive
    {
      id: 'asset-libraries',
      industry: 'automotive',
      kind: 'client',
      name: {
        en: 'Digital asset libraries for a global automotive group',
        ro: 'Biblioteci de resurse digitale pentru un grup auto global',
        fr: 'Bibliothèques d’actifs numériques pour un groupe automobile mondial',
      },
      named: false,
      role: { en: 'Tech Lead', ro: 'Tech Lead', fr: 'Tech Lead' },
      built: {
        en: [
          'Drupal project set up from a boilerplate, with the legacy modules carried over',
          'Kit and asset actions, and usage statistics for the libraries',
          'UX work in Twig and SCSS, and integration of the team’s feature branches',
        ],
        ro: [
          'Proiectul Drupal configurat dintr-un boilerplate, cu modulele vechi preluate',
          'Acțiuni pe kituri și resurse, plus statistici de utilizare pentru biblioteci',
          'Lucru de UX în Twig și SCSS și integrarea branch-urilor de feature ale echipei',
        ],
        fr: [
          'La mise en place du projet Drupal à partir d’un boilerplate, avec la reprise des anciens modules',
          'Les actions sur les kits et les ressources, et les statistiques d’usage des bibliothèques',
          'Le travail d’UX en Twig et SCSS, et l’intégration des branches de fonctionnalités de l’équipe',
        ],
      },
      tech: ['drupal', 'php', 'twig', 'scss'],
    },

    // Print and customer communications
    {
      id: 'comms-back-office',
      industry: 'print',
      kind: 'client',
      name: {
        en: 'Back-office platforms for a large European customer-communications group',
        ro: 'Platforme de back-office pentru un mare grup european de comunicare cu clienții',
        fr: 'Plateformes back-office pour un grand groupe européen de communication client',
      },
      named: false,
      role: { en: 'Backend and DevSecOps engineer', ro: 'Inginer backend și DevSecOps', fr: 'Ingénieur back-end et DevSecOps' },
      built: {
        en: [
          'Laravel GraphQL backends with Sanctum auth, user management and role-based access',
          'Filament admin, authentication and authorisation for a SOAP-based SAP integration platform',
          'A generative-AI backend and MinIO asset links for a print-request back office',
          'A DevSecOps rollout: Renovate presets, GitLab CI rules, Loki logging and Sentry',
        ],
        ro: [
          'Backend-uri Laravel cu GraphQL, autentificare Sanctum, gestiunea utilizatorilor și acces pe roluri',
          'Admin Filament, autentificare și autorizare pentru o platformă de integrare SAP bazată pe SOAP',
          'Un backend de AI generativ și linkuri către resurse în MinIO, pentru un back-office de cereri de tipar',
          'Introducerea DevSecOps: preseturi Renovate, reguli GitLab CI, logare cu Loki și Sentry',
        ],
        fr: [
          'Des back-ends Laravel GraphQL avec authentification Sanctum, gestion des utilisateurs et accès par rôles',
          'L’admin Filament, l’authentification et les autorisations d’une plateforme d’intégration SAP en SOAP',
          'Un back-end d’IA générative et des liens vers les ressources MinIO pour un back-office de demandes d’impression',
          'Un déploiement DevSecOps : presets Renovate, règles GitLab CI, logs avec Loki et Sentry',
        ],
      },
      tech: ['laravel', 'graphql', 'filament', 'php', 'react', 'llm', 'minio', 'dependency-upgrades', 'ci-cd', 'loki', 'sentry', 'testing'],
    },
    {
      id: 'tirage',
      industry: 'print',
      kind: 'own',
      name: { en: 'Tirage', ro: 'Tirage', fr: 'Tirage' },
      named: true,
      role: { en: 'Founder, main engineer', ro: 'Fondator, inginer principal', fr: 'Fondateur, ingénieur principal' },
      built: {
        en: [
          'Modular Laravel app where each module ships as its own package',
          'Inertia and React front end in TypeScript, with Tailwind and shadcn/ui',
          'A product library with logo previews, and production capacity planning',
          'Architecture decision records and a business handbook next to the code',
        ],
        ro: [
          'Aplicație Laravel modulară, în care fiecare modul e un pachet separat',
          'Frontend Inertia și React în TypeScript, cu Tailwind și shadcn/ui',
          'O bibliotecă de produse cu previzualizarea logo-ului și planificarea capacității de producție',
          'Decizii de arhitectură documentate (ADR) și un handbook de business lângă cod',
        ],
        fr: [
          'Une application Laravel modulaire où chaque module est livré comme un paquet',
          'Un front-end Inertia et React en TypeScript, avec Tailwind et shadcn/ui',
          'Une bibliothèque de produits avec aperçu du logo, et la planification de la capacité de production',
          'Des ADR (décisions d’architecture) et un manuel métier à côté du code',
        ],
      },
      tech: ['laravel', 'react', 'inertia', 'typescript', 'tailwind', 'shadcn', 'vite', 'php', 'architecture-docs'],
    },

    // Manufacturing
    {
      id: 'wood-mes',
      industry: 'manufacturing',
      kind: 'client',
      name: {
        en: 'A manufacturing execution system for a wood-processing company',
        ro: 'Un sistem de execuție a producției (MES) pentru o firmă de prelucrare a lemnului',
        fr: 'Un système d’exécution de la production (MES) pour une entreprise de transformation du bois',
      },
      named: false,
      role: { en: 'Tech Lead', ro: 'Tech Lead', fr: 'Tech Lead' },
      built: {
        en: [
          'Data models in DBML for the administration and quality modules',
          'Plant-to-central synchronisation, orchestrated with Prefect',
          'UUID handling on MySQL in the FastAPI and SQLModel backend',
          'Windows Server deployment guides, functional specs and localisation',
        ],
        ro: [
          'Modele de date în DBML pentru modulele de administrare și calitate',
          'Sincronizarea dintre fabrici și serverul central, orchestrată cu Prefect',
          'Gestionarea UUID-urilor pe MySQL în backendul FastAPI și SQLModel',
          'Ghiduri de deploy pe Windows Server, specificații funcționale și localizare',
        ],
        fr: [
          'Des modèles de données en DBML pour les modules d’administration et de qualité',
          'La synchronisation entre les usines et le site central, orchestrée avec Prefect',
          'La gestion des UUID sous MySQL dans le back-end FastAPI et SQLModel',
          'Des guides de déploiement sur Windows Server, des spécifications fonctionnelles et la localisation',
        ],
      },
      tech: ['fastapi', 'python', 'sqlmodel', 'prefect', 'mysql', 'react', 'typescript', 'docker', 'windows-server', 'architecture-docs'],
    },

    // Retail and e-commerce
    {
      id: 'retail-erp',
      industry: 'retail',
      kind: 'client',
      name: {
        en: 'ERP, restocking and data for a Romanian e-commerce brand',
        ro: 'ERP, reaprovizionare și date pentru un brand românesc de e-commerce',
        fr: 'ERP, réassort et données pour une marque e-commerce roumaine',
      },
      named: false,
      role: { en: 'Main contributor', ro: 'Contributor principal', fr: 'Contributeur principal' },
      built: {
        en: [
          'Demand forecasting with Chronos-2, basket analysis and rounding to box sizes',
          'Seasonality holdout gates and data-integrity guards around the forecasts',
          'The existing Laravel and Shopify ERP, Dockerised and documented for onboarding',
          'Restocking needs, order consolidation, decision logging and mail redirection for the pilot',
        ],
        ro: [
          'Prognoza cererii cu Chronos-2, analiza coșului și rotunjirea la bax',
          'Verificări de sezonalitate pe date de holdout și controale de integritate a datelor în jurul prognozelor',
          'ERP-ul existent, în Laravel și Shopify, containerizat cu Docker și documentat pentru onboarding',
          'Necesarul de reaprovizionare, consolidarea comenzilor, jurnalul deciziilor și redirecționarea emailurilor pentru pilot',
        ],
        fr: [
          'La prévision de la demande avec Chronos-2, l’analyse de paniers et l’arrondi au colisage',
          'Des contrôles de saisonnalité sur données réservées et des garde-fous d’intégrité autour des prévisions',
          'L’ERP existant, en Laravel et Shopify, conteneurisé avec Docker et documenté pour l’onboarding',
          'Les besoins de réassort, la consolidation des commandes, la journalisation des décisions et la redirection des e-mails pour le pilote',
        ],
      },
      tech: ['python', 'chronos', 'jupyter', 'parquet', 'laravel', 'php', 'shopify', 'docker'],
    },
    {
      id: 'returns-app',
      industry: 'retail',
      kind: 'client',
      name: {
        en: 'A returns app and website for a Shopify connector',
        ro: 'O aplicație de retururi și un site pentru un conector Shopify',
        fr: 'Une application de retours et un site pour un connecteur Shopify',
      },
      named: false,
      role: { en: 'Front-end engineer', ro: 'Inginer frontend', fr: 'Ingénieur front-end' },
      built: {
        en: [
          'Vue.js single-page site with Vuex, navigation and pages, plus Docker-based CI',
          'A return-management app for merchants, containerised behind Nginx',
        ],
        ro: [
          'Site single-page în Vue.js cu Vuex, navigare și pagini, plus CI pe Docker',
          'O aplicație de gestionare a retururilor pentru comercianți, containerizată în spatele unui Nginx',
        ],
        fr: [
          'Un site monopage en Vue.js avec Vuex, navigation et pages, et une CI basée sur Docker',
          'Une application de gestion des retours pour les marchands, conteneurisée derrière Nginx',
        ],
      },
      tech: ['vue', 'javascript', 'docker', 'nginx', 'shopify', 'ci-cd'],
    },

    // Fintech and trading
    {
      id: 'kopplr',
      industry: 'fintech',
      kind: 'client',
      name: { en: 'Kopplr', ro: 'Kopplr', fr: 'Kopplr' },
      named: true,
      role: { en: 'Full-stack engineer', ro: 'Inginer full-stack', fr: 'Ingénieur full-stack' },
      built: {
        en: [
          'Haskell backend work: a snapshot service, GraphQL resolvers and access policies',
          'User and company onboarding sagas, with Redis locks and Cognito event handling',
          'Migration of the Vue front-end store to TypeScript',
          'Email writers for transactional messages',
        ],
        ro: [
          'Backend în Haskell: un serviciu de snapshot, resolvere GraphQL și politici de acces',
          'Saga-uri de onboarding pentru utilizatori și firme, cu lock-uri în Redis și evenimente Cognito',
          'Migrarea store-ului din frontendul Vue la TypeScript',
          'Generatoarele pentru emailurile tranzacționale',
        ],
        fr: [
          'Du back-end en Haskell : un service de snapshots, des resolvers GraphQL et des politiques d’accès',
          'Des sagas d’onboarding des utilisateurs et des entreprises, avec verrous Redis et gestion des événements Cognito',
          'La migration du store du front-end Vue vers TypeScript',
          'Les générateurs d’e-mails transactionnels',
        ],
      },
      tech: ['haskell', 'graphql', 'typescript', 'vue', 'redis', 'aws', 'dhall'],
    },
    {
      id: 'crypto-market-data',
      industry: 'fintech',
      kind: 'client',
      name: {
        en: 'Market-data and signal infrastructure for a crypto trading firm',
        ro: 'Infrastructură de date de piață și semnale pentru o firmă de trading crypto',
        fr: 'Infrastructure de données de marché et de signaux pour une société de trading crypto',
      },
      named: false,
      role: { en: 'Main contributor', ro: 'Contributor principal', fr: 'Contributeur principal' },
      built: {
        en: [
          'Python collectors that stream exchange market data into InfluxDB',
          'Freqtrade strategy tuning and proxy routing for exchange APIs',
          'Kubernetes deploys with Helm and Argo CD, with secrets in Vault through External Secrets',
          'Monitoring and cost tracking with Prometheus, Grafana and Kubecost',
        ],
        ro: [
          'Colectoare Python care aduc datele de piață de pe exchange-uri în InfluxDB',
          'Tuning de strategii Freqtrade și rutarea prin proxy a apelurilor către API-urile exchange-urilor',
          'Deploy-uri pe Kubernetes cu Helm și Argo CD, cu secretele în Vault prin External Secrets',
          'Monitorizare și urmărirea costurilor cu Prometheus, Grafana și Kubecost',
        ],
        fr: [
          'Des collecteurs Python qui envoient les données de marché des plateformes d’échange dans InfluxDB',
          'L’optimisation de stratégies Freqtrade et le routage par proxy des appels aux API des plateformes',
          'Des déploiements Kubernetes avec Helm et Argo CD, et les secrets dans Vault via External Secrets',
          'Le monitoring et le suivi des coûts avec Prometheus, Grafana et Kubecost',
        ],
      },
      tech: ['python', 'influxdb', 'kafka', 'freqtrade', 'kubernetes', 'helm', 'argocd', 'vault', 'prometheus', 'grafana', 'n8n'],
    },
    {
      id: 'payment-plugins',
      industry: 'fintech',
      kind: 'client',
      name: {
        en: 'Payment-gateway plugins for Magento and WooCommerce',
        ro: 'Plugin-uri de plată pentru Magento și WooCommerce',
        fr: 'Des modules de paiement pour Magento et WooCommerce',
      },
      named: false,
      role: { en: 'Sole developer', ro: 'Singurul dezvoltator', fr: 'Seul développeur' },
      built: {
        en: [
          'Payment-gateway plugins in PHP for two e-commerce platforms',
          'Shared-secret validation, payment redirects and currency handling',
        ],
        ro: [
          'Plugin-uri de plată în PHP pentru două platforme de e-commerce',
          'Validarea secretului partajat, redirecționări de plată și gestionarea valutelor',
        ],
        fr: [
          'Des modules de passerelle de paiement en PHP pour deux plateformes e-commerce',
          'La validation du secret partagé, les redirections de paiement et la gestion des devises',
        ],
      },
      tech: ['php'],
    },

    // HR tech and the job market
    {
      id: 'jobpedia',
      industry: 'jobs',
      kind: 'own',
      name: { en: 'Jobpedia.AI', ro: 'Jobpedia.AI', fr: 'Jobpedia.AI' },
      named: true,
      role: { en: 'Founder, main engineer', ro: 'Fondator, inginer principal', fr: 'Fondateur, ingénieur principal' },
      built: {
        en: [
          'GraphQL platform in TypeScript and React, with code generation, resume upload and a CRUD builder',
          'Python NLP endpoint that scores how well a resume fits a job description',
          'Resume tailoring flow, Stripe billing, analytics, an admin and a browser extension',
          'Next.js on Cloudflare Workers, Terraform and Helm for the infrastructure, LocalStack for local AWS work',
        ],
        ro: [
          'Platformă GraphQL în TypeScript și React, cu generare de cod, upload de CV-uri și un generator de CRUD',
          'Endpoint NLP în Python care evaluează cât de bine se potrivește un CV cu o descriere de job',
          'Fluxul de adaptare a CV-ului, facturare cu Stripe, analytics, un panou de admin și o extensie de browser',
          'Next.js pe Cloudflare Workers, Terraform și Helm pentru infrastructură, LocalStack pentru lucrul local cu AWS',
        ],
        fr: [
          'Une plateforme GraphQL en TypeScript et React, avec génération de code, envoi de CV et un générateur de CRUD',
          'Un endpoint NLP en Python qui évalue l’adéquation entre un CV et une offre d’emploi',
          'Le parcours d’adaptation du CV, la facturation Stripe, l’analytics, un back-office et une extension de navigateur',
          'Next.js sur Cloudflare Workers, Terraform et Helm pour l’infrastructure, et LocalStack pour AWS en local',
        ],
      },
      tech: ['typescript', 'react', 'graphql', 'nextjs', 'python', 'nlp', 'stripe', 'cloudflare', 'aws', 'terraform', 'helm', 'sql'],
    },
    {
      id: 'job-feeds',
      industry: 'jobs',
      kind: 'client',
      name: {
        en: 'Job feeds and search for a job board',
        ro: 'Fluxuri de joburi și căutare pentru un site de joburi',
        fr: 'Flux d’offres et recherche pour un site d’emploi',
      },
      named: false,
      role: { en: 'Full-stack developer', ro: 'Dezvoltator full-stack', fr: 'Développeur full-stack' },
      built: {
        en: [
          'Importers, exporters and scrapers for partner job-board feeds',
          'The upgrade to Elasticsearch 7',
          'Front-end layout, search filters and the cookie consent banner',
        ],
        ro: [
          'Importuri, exporturi și scrapere pentru fluxurile de joburi ale partenerilor',
          'Upgrade-ul la Elasticsearch 7',
          'Layout-ul de frontend, filtrele de căutare și bannerul de cookie-uri',
        ],
        fr: [
          'Des imports, des exports et des scrapers pour les flux d’offres des sites partenaires',
          'La migration vers Elasticsearch 7',
          'La mise en page front-end, les filtres de recherche et le bandeau de consentement aux cookies',
        ],
      },
      tech: ['php', 'elasticsearch', 'docker', 'html', 'css', 'javascript'],
    },
    {
      id: 'job-ads-crm',
      industry: 'jobs',
      kind: 'client',
      name: {
        en: 'Marketing-operations automations and CRM integration for a major UK job portal',
        ro: 'Automatizări pentru operațiunile de marketing, integrate cu CRM-ul, pentru un portal mare de joburi din Marea Britanie',
        fr: 'Automatisations du marketing et intégration CRM pour un grand portail d’emploi britannique',
      },
      named: false,
      role: { en: 'Sole developer', ro: 'Singurul dezvoltator', fr: 'Seul développeur' },
      built: {
        en: [
          'Python service that keeps the CRM in sync with live ads and marketing data',
          'Hourly live-ads handlers and client-opportunity sync on AWS Lambda',
          'Marketing database REST API in Django, with tracking-pixel aggregation and chunked bulk updates',
          'Python automations in Flask and Django, and VBA automations inside Excel for the marketing team',
        ],
        ro: [
          'Serviciu Python care ține CRM-ul sincronizat cu anunțurile active și datele de marketing',
          'Handlere orare pentru anunțurile active și sincronizarea oportunităților, pe AWS Lambda',
          'API REST în Django pentru baza de date de marketing, cu agregarea pixelilor de tracking și actualizări în bloc, pe bucăți',
          'Automatizări Python în Flask și Django și automatizări VBA în Excel pentru echipa de marketing',
        ],
        fr: [
          'Un service Python qui synchronise le CRM avec les annonces en ligne et les données marketing',
          'Des handlers horaires pour les annonces en ligne et la synchronisation des opportunités clients sur AWS Lambda',
          'Une API REST Django pour la base marketing, avec agrégation des pixels de suivi et mises à jour en masse par lots',
          'Des automatisations Python avec Flask et Django, et des automatisations VBA dans Excel pour l’équipe marketing',
        ],
      },
      tech: ['python', 'django', 'flask', 'aws', 'vba'],
    },

    // Education
    {
      id: 'uab',
      industry: 'education',
      kind: 'client',
      name: { en: 'The UAB university website', ro: 'Site-ul universității UAB', fr: 'Le site web de l’université UAB' },
      named: true,
      role: { en: 'Lead developer', ro: 'Dezvoltator principal', fr: 'Développeur principal' },
      built: {
        en: [
          'Django site with modules for projects and methodology',
          'Admissions and dual-education programme sections, and a Senate module',
          'CI, a debugging setup and fixtures, on Docker',
          'Long-term maintenance with automated dependency updates',
        ],
        ro: [
          'Site Django cu module pentru proiecte și metodologie',
          'Secțiunile de admitere și de programe de învățământ dual, plus un modul pentru Senat',
          'CI, un setup de debugging și fixture-uri, pe Docker',
          'Mentenanță pe termen lung, cu actualizări automate de dependențe',
        ],
        fr: [
          'Un site Django avec des modules pour les projets et la méthodologie',
          'Les rubriques admissions et formations en alternance, et un module pour le Sénat',
          'La CI, un environnement de débogage et des fixtures, sous Docker',
          'Une maintenance au long cours avec des mises à jour automatiques des dépendances',
        ],
      },
      tech: ['django', 'python', 'javascript', 'scss', 'docker', 'ci-cd', 'dependency-upgrades'],
    },
    {
      id: 'chat2feel',
      industry: 'education',
      kind: 'education',
      name: {
        en: 'chat2feel, my bachelor’s thesis: a chat app that reads emotions',
        ro: 'chat2feel, lucrarea mea de licență: o aplicație de chat care citește emoțiile',
        fr: 'chat2feel, mon mémoire de licence : une application de chat qui lit les émotions',
      },
      named: true,
      role: { en: 'Author', ro: 'Autor', fr: 'Auteur' },
      built: {
        en: [
          'React Native chat app that shows the emotion detected in each conversation',
          'Python sentiment agent in Docker that scores messages with NLP',
          'Messages carried between the app and the agent over MQTT',
        ],
        ro: [
          'Aplicație de chat în React Native care arată emoția detectată în fiecare conversație',
          'Agent de sentiment analysis în Python, în Docker, care evaluează mesajele cu NLP',
          'Mesaje transmise între aplicație și agent prin MQTT',
        ],
        fr: [
          'Une application de chat React Native qui affiche l’émotion détectée dans chaque conversation',
          'Un agent d’analyse de sentiment en Python, sous Docker, qui évalue les messages par NLP',
          'Des messages échangés entre l’application et l’agent via MQTT',
        ],
      },
      tech: ['react-native', 'python', 'nlp', 'mqtt', 'docker'],
    },
    {
      id: 'assemblee-virtuelle',
      industry: 'opensource',
      kind: 'volunteer',
      name: {
        en: 'SemApps and ActivityPods, for Assemblée Virtuelle',
        ro: 'SemApps și ActivityPods, pentru Assemblée Virtuelle',
        fr: 'SemApps et ActivityPods, pour l’Assemblée Virtuelle',
      },
      named: true,
      role: { en: 'Volunteer contributor', ro: 'Contributor voluntar', fr: 'Contributeur bénévole' },
      built: {
        en: [
          'Password reset by email and setting a new password with a token',
          'Account settings management across SemApps and the apps built on it',
          'Contacts selector for sharing in Welcome to My Place',
          'Mail configuration and a local mail catcher for development in ActivityPods',
        ],
        ro: [
          'Resetarea parolei prin e-mail și setarea unei parole noi cu token',
          'Gestionarea setărilor de cont în SemApps și în aplicațiile construite pe el',
          'Selector de contacte pentru partajare în Welcome to My Place',
          'Configurarea e-mailului și un mail catcher local pentru dezvoltare în ActivityPods',
        ],
        fr: [
          'La réinitialisation du mot de passe par e-mail et la définition d’un nouveau mot de passe avec un jeton',
          'La gestion des paramètres de compte dans SemApps et les applications construites dessus',
          'Un sélecteur de contacts pour le partage dans Welcome to My Place',
          'La configuration des e-mails et un mail catcher local pour le développement dans ActivityPods',
        ],
      },
      tech: ['javascript', 'nodejs', 'moleculer', 'react-admin', 'react', 'docker'],
    },
    {
      id: 'coderdojo',
      industry: 'opensource',
      kind: 'volunteer',
      name: { en: 'CoderDojo Alba Iulia', ro: 'CoderDojo Alba Iulia', fr: 'CoderDojo Alba Iulia' },
      named: true,
      role: { en: 'Volunteer mentor', ro: 'Mentor voluntar', fr: 'Mentor bénévole' },
      built: {
        en: [
          'Mentored young coders on many of their own projects, from 2016 to 2019',
          'Went with a young team to Coolest Projects in Dublin, in May 2018',
        ],
        ro: [
          'Am fost mentor pentru tineri programatori, pe multe dintre proiectele lor, între 2016 și 2019',
          'Am mers cu o echipă tânără la Coolest Projects, la Dublin, în mai 2018',
        ],
        fr: [
          'Du mentorat pour de jeunes codeurs, sur beaucoup de leurs propres projets, de 2016 à 2019',
          'Un voyage avec une jeune équipe à Coolest Projects, à Dublin, en mai 2018',
        ],
      },
      tech: ['mentoring'],
    },
    {
      id: 'nasa-space-apps',
      industry: 'opensource',
      kind: 'volunteer',
      name: { en: 'NASA Space Apps Challenge Cluj', ro: 'NASA Space Apps Challenge Cluj', fr: 'NASA Space Apps Challenge Cluj' },
      named: true,
      role: { en: 'Hackathon mentor, 2025 and 2026', ro: 'Mentor la hackathon, 2025 și 2026', fr: 'Mentor du hackathon, 2025 et 2026' },
      built: {
        en: [
          'Mentored teams over the 48-hour hackathon on challenges set by NASA, using NASA data',
          'A second pair of eyes for each team on the part that does not work yet',
        ],
        ro: [
          'Am fost mentor pentru echipe în cele 48 de ore ale hackathonului, pe provocări date de NASA, cu date NASA',
          'O a doua pereche de ochi pentru fiecare echipă, pe partea care încă nu merge',
        ],
        fr: [
          'Du mentorat pour les équipes pendant les 48 heures du hackathon, sur des défis proposés par la NASA, avec des données de la NASA',
          'Un deuxième regard pour chaque équipe sur la partie qui ne fonctionne pas encore',
        ],
      },
      tech: ['mentoring', 'tech-guidance'],
    },
    {
      id: 'agavi',
      industry: 'opensource',
      kind: 'volunteer',
      name: {
        en: 'Agavi, Science Voices',
        ro: 'Agavi, Science Voices',
        fr: 'Agavi, Science Voices',
      },
      named: true,
      role: { en: 'Volunteer advisor and consultant', ro: 'Advisor și consultant voluntar', fr: 'Conseiller et consultant bénévole' },
      built: {
        en: [
          'Technical guidance for the team building a phone-first learning platform for teachers in resource-poor areas',
        ],
        ro: [
          'Îndrumare tehnică pentru echipa care construiește o platformă de învățare pe telefon pentru profesori din zone cu resurse puține',
        ],
        fr: [
          'Un accompagnement technique pour l’équipe qui construit une plateforme d’apprentissage sur smartphone pour les enseignants des zones aux ressources limitées',
        ],
      },
      tech: ['tech-guidance'],
    },
    {
      id: 'localstack',
      industry: 'opensource',
      kind: 'volunteer',
      name: { en: 'LocalStack', ro: 'LocalStack', fr: 'LocalStack' },
      named: true,
      role: { en: 'Contributor', ro: 'Contributor', fr: 'Contributeur' },
      built: {
        en: [
          'Fixed the SNS notification message format by adding the UnsubscribeURL field',
          'Added SES support behind the email service name',
        ],
        ro: [
          'Am corectat formatul mesajelor de notificare SNS, adăugând câmpul UnsubscribeURL',
          'Am adăugat suport SES sub numele serviciului de e-mail',
        ],
        fr: [
          'La correction du format des notifications SNS, avec l’ajout du champ UnsubscribeURL',
          'L’ajout de la prise en charge de SES derrière le nom de service e-mail',
        ],
      },
      tech: ['python', 'aws', 'localstack'],
    },
    {
      id: 'dissertation',
      industry: 'education',
      kind: 'education',
      name: {
        en: 'Master’s dissertation: a CRUD generator driven by the GraphQL schema',
        ro: 'Disertația de master: un generator de operații CRUD bazat pe schema GraphQL',
        fr: 'Mémoire de master : un générateur CRUD piloté par le schéma GraphQL',
      },
      named: false,
      role: { en: 'Author', ro: 'Autor', fr: 'Auteur' },
      built: {
        en: [
          'Typed data types generated from the GraphQL schema and shared by client and server',
          'Schema interpreter that generates CRUD interfaces from Mustache templates',
          'Vue and TypeScript client, with application state carried over Apollo and GraphQL',
        ],
        ro: [
          'Tipuri de date generate din schema GraphQL și folosite la fel de client și server',
          'Interpretor de schemă care generează interfețe CRUD din șabloane Mustache',
          'Client în Vue și TypeScript, cu state-ul aplicației transmis prin Apollo și GraphQL',
        ],
        fr: [
          'Des types de données générés à partir du schéma GraphQL et partagés par le client et le serveur',
          'Un interpréteur de schéma qui génère les interfaces CRUD à partir de modèles Mustache',
          'Un client Vue et TypeScript, avec l’état de l’application transmis par Apollo et GraphQL',
        ],
      },
      tech: ['graphql', 'typescript', 'vue', 'apollo', 'mustache'],
    },

    // Business operations and ERP
    {
      id: 'ai-bridge-erp',
      industry: 'operations',
      kind: 'own',
      name: { en: 'AI bridge for ERP', ro: 'Punte AI pentru ERP', fr: 'Passerelle IA pour ERP' },
      named: true,
      role: { en: 'Founder, sole engineer', ro: 'Fondator, singurul inginer', fr: 'Fondateur, seul ingénieur' },
      built: {
        en: [
          'gRPC relay broker with an MCP façade and mTLS enrolment',
          'On-premises agent that queries a local libSQL copy of the ERP data, with signed self-updates',
          'Declarative ETL from the ERP into that local copy',
          'Laravel and Filament control plane, deployed with Helm and Argo CD',
        ],
        ro: [
          'Broker gRPC de tip relay, cu o fațadă MCP și înrolare prin mTLS',
          'Agent on-premise care interoghează o copie locală libSQL a datelor din ERP, cu auto-update semnat',
          'ETL declarativ din ERP în copia locală',
          'Control plane în Laravel și Filament, livrat cu Helm și Argo CD',
        ],
        fr: [
          'Un broker relais gRPC avec une façade MCP et un enrôlement mTLS',
          'Un agent sur site qui interroge une copie locale libSQL des données de l’ERP, avec mise à jour automatique signée',
          'Un ETL déclaratif de l’ERP vers cette copie locale',
          'Un plan de contrôle en Laravel et Filament, déployé avec Helm et Argo CD',
        ],
      },
      tech: ['go', 'grpc', 'mcp', 'libsql', 'mtls', 'laravel', 'filament', 'helm', 'argocd', 'kubernetes'],
    },
    {
      id: 'squad4-automations',
      industry: 'operations',
      kind: 'own',
      name: {
        en: 'Squad4.Digital automations and AI delivery tooling',
        ro: 'Automatizări și unelte AI de livrare pentru Squad4.Digital',
        fr: 'Automatisations et outils de livraison IA de Squad4.Digital',
      },
      named: true,
      role: { en: 'Main author', ro: 'Autor principal', fr: 'Auteur principal' },
      built: {
        en: [
          'Claude Code plugin skills that draft PRDs, technical briefs and offers, with C4 diagrams and PERT estimates',
          'A solution-blueprint registry with its validator, and agent skills for discovery and finance operations',
          'Finance automations in Python: billing reports, bank-payment matching and a Slack bot',
          'GitLab visibility reports and GitOps deploys on Kubernetes',
        ],
        ro: [
          'Skill-uri pentru Claude Code care scriu PRD-uri, briefuri tehnice și oferte, cu diagrame C4 și estimări PERT',
          'Un registru de blueprint-uri de soluții, cu validatorul lui, și skill-uri de agent pentru discovery și operațiuni financiare',
          'Automatizări financiare în Python: rapoarte de facturare, potrivirea plăților bancare și un bot de Slack',
          'Rapoarte de vizibilitate GitLab și deploy-uri GitOps pe Kubernetes',
        ],
        fr: [
          'Des skills Claude Code qui rédigent PRD, briefs techniques et offres, avec diagrammes C4 et estimations PERT',
          'Un registre de blueprints de solutions avec son validateur, et des skills d’agent pour la découverte et les opérations financières',
          'Des automatisations financières en Python : rapports de facturation, rapprochement des paiements bancaires et un bot Slack',
          'Des rapports de visibilité GitLab et des déploiements GitOps sur Kubernetes',
        ],
      },
      tech: ['claude-code', 'python', 'javascript', 'kubernetes', 'architecture-docs'],
    },
    {
      id: 'repair-service',
      industry: 'operations',
      kind: 'client',
      name: {
        en: 'A service-management system for an IT repair business',
        ro: 'Un sistem de management pentru un service IT',
        fr: 'Un système de gestion pour un atelier de réparation informatique',
      },
      named: false,
      role: { en: 'Full-stack engineer', ro: 'Inginer full-stack', fr: 'Ingénieur full-stack' },
      built: {
        en: [
          'Migration of the legacy database into the new application',
          'Admin pages with repair-status filters, online bookings and photo uploads',
          'PHP 8 upgrade and server-side QR code generation',
        ],
        ro: [
          'Migrarea bazei de date vechi în noua aplicație',
          'Pagini de admin cu filtre pe statusul reparațiilor, programări online și upload de poze',
          'Upgrade la PHP 8 și generarea codurilor QR pe server',
        ],
        fr: [
          'La migration de l’ancienne base de données vers la nouvelle application',
          'Des pages d’admin avec filtres par statut de réparation, la prise de rendez-vous en ligne et l’envoi de photos',
          'La mise à niveau vers PHP 8 et la génération de QR codes côté serveur',
        ],
      },
      tech: ['php', 'mysql', 'javascript', 'docker'],
    },
    {
      id: 'dotnet-business-app',
      industry: 'logistics',
      kind: 'client',
      name: {
        en: 'Transport, goods-receipt and order management for a family business, my first project',
        ro: 'Management de transport, recepție marfă și comenzi pentru afacerea familiei, primul meu proiect',
        fr: 'Gestion du transport, de la réception des marchandises et des commandes pour l’entreprise familiale, mon premier projet',
      },
      named: false,
      role: { en: 'Sole developer', ro: 'Singurul dezvoltator', fr: 'Seul développeur' },
      built: {
        en: [
          'Operations platform for transport and logistics, goods receipt and order management',
          'ASP.NET MVC application with Razor print templates for the documents',
          'Migration from ASP.NET Framework to ASP.NET Core on .NET 8',
          'Built in six months, later rewritten in two weeks; in production until 2025',
        ],
        ro: [
          'Platformă de operațiuni pentru transport și logistică, recepție marfă și managementul comenzilor',
          'Aplicație ASP.NET MVC cu șabloane de tipărire în Razor pentru documente',
          'Migrarea de pe ASP.NET Framework pe ASP.NET Core, cu .NET 8',
          'Construită în șase luni, rescrisă apoi în două săptămâni; în producție până în 2025',
        ],
        fr: [
          'Une plateforme d’opérations pour le transport et la logistique, la réception des marchandises et la gestion des commandes',
          'Une application ASP.NET MVC avec des modèles d’impression Razor pour les documents',
          'La migration d’ASP.NET Framework vers ASP.NET Core sur .NET 8',
          'Construite en six mois, puis réécrite en deux semaines ; en production jusqu’en 2025',
        ],
      },
      tech: ['csharp', 'dotnet'],
    },

    // Developer tools, platforms and security
    {
      id: 'snyk',
      industry: 'devtools',
      kind: 'employer',
      name: { en: 'Snyk', ro: 'Snyk', fr: 'Snyk' },
      named: true,
      role: { en: 'Senior software engineer', ro: 'Inginer software senior', fr: 'Ingénieur logiciel senior' },
      built: {
        en: [
          'Owned automated fix and upgrade pull requests for Snyk Open Source (SCA) across Maven, npm, pnpm, RubyGems, pip, NuGet and container base images',
          'Led the private packages API and automatic upgrade pull requests for private packages, through Snyk Broker and private registries',
          'Led the advanced automatic PR experience, adding policies that auto-close pull requests',
          'SCM integrations, then Developer Experience: the product lines developers use directly, such as the CLI, IDE plugins and integrations',
          'End-to-end ownership in Shape Up cycles (pitching, betting tables, stakeholder management), plus on-call and incident response',
        ],
        ro: [
          'Am deținut pull request-urile automate de fix și upgrade pentru Snyk Open Source (SCA), în Maven, npm, pnpm, RubyGems, pip, NuGet și imaginile de bază pentru containere',
          'Am condus API-ul pentru pachete private și pull request-urile automate de upgrade pentru pachete private, prin Snyk Broker și registrele private',
          'Am condus experiența avansată de PR-uri automate, cu politici care închid automat pull request-urile',
          'Integrările SCM, apoi Developer Experience: liniile de produs folosite direct de dezvoltatori, precum CLI-ul, pluginurile de IDE și integrările',
          'Ownership end-to-end în cicluri Shape Up (pitching, betting tables, managementul stakeholderilor), plus on-call și răspuns la incidente',
        ],
        fr: [
          'La responsabilité des pull requests automatiques de correction et de mise à niveau de Snyk Open Source (SCA), pour Maven, npm, pnpm, RubyGems, pip, NuGet et les images de base des conteneurs',
          'La conduite de l’API des paquets privés et des pull requests de mise à niveau automatiques pour les paquets privés, via Snyk Broker et les registres privés',
          'La conduite de l’expérience avancée des PR automatiques, avec des règles qui ferment automatiquement les pull requests',
          'Les intégrations SCM, puis Developer Experience : les lignes de produit utilisées directement par les développeurs, comme la CLI, les extensions d’IDE et les intégrations',
          'Une responsabilité de bout en bout en cycles Shape Up (pitching, betting tables, gestion des parties prenantes), plus les astreintes et la réponse aux incidents',
        ],
      },
      tech: ['typescript', 'nodejs', 'go', 'temporal', 'argo-workflows', 'kubernetes', 'aws', 'gcp', 'scm-integrations', 'kafka', 'postgresql', 'helm', 'argocd', 'tilt', 'terraform', 'datadog', 'docker', 'dependency-upgrades', 'shape-up', 'on-call'],
    },
    {
      id: 'security-platform',
      industry: 'devtools',
      kind: 'own',
      name: {
        en: 'A multi-tenant security platform for IT service providers',
        ro: 'O platformă de securitate multi-tenant pentru furnizori de servicii IT',
        fr: 'Une plateforme de sécurité multi-tenant pour les prestataires de services informatiques',
      },
      named: false,
      role: { en: 'Founder, sole engineer', ro: 'Fondator, singurul inginer', fr: 'Fondateur, seul ingénieur' },
      built: {
        en: [
          'Multi-tenant control plane in Go, with brokers that connect each client estate',
          'Security policies and a tamper-evident audit chain',
          'React console built on React Flow',
          'Smoke, end-to-end and browser test suites, shipped in waves',
        ],
        ro: [
          'Control plane multi-tenant în Go, cu brokeri care conectează infrastructura fiecărui client',
          'Politici de securitate și un lanț de audit care face vizibilă orice alterare',
          'Consolă React construită pe React Flow',
          'Suite de teste smoke, end-to-end și în browser, livrate în valuri',
        ],
        fr: [
          'Un plan de contrôle multi-tenant en Go, avec des brokers qui relient l’infrastructure de chaque client',
          'Des politiques de sécurité et une chaîne d’audit qui rend toute altération détectable',
          'Une console React construite sur React Flow',
          'Des tests smoke, de bout en bout et dans le navigateur, livrés par vagues',
        ],
      },
      tech: ['go', 'typescript', 'react', 'react-flow', 'sql', 'testing'],
    },
    {
      id: 'squad4-infra',
      industry: 'devtools',
      kind: 'own',
      name: {
        en: 'Squad4.Digital infrastructure and website',
        ro: 'Infrastructura și site-ul Squad4.Digital',
        fr: 'L’infrastructure et le site de Squad4.Digital',
      },
      named: true,
      role: { en: 'Main author', ro: 'Autor principal', fr: 'Auteur principal' },
      built: {
        en: [
          'Helm charts and config for self-hosted team tools: time tracking, scheduling and SSO for the password vault',
          'external-dns across Cloudflare and DigitalOcean, secret reflection and blackbox uptime probes',
          'Ingress TCP passthrough for the ERP bridge’s gRPC broker',
          'Bilingual Astro website on Cloudflare Pages, with a PostHog proxy',
        ],
        ro: [
          'Charturi Helm și configurare pentru uneltele echipei, găzduite de noi: pontaj, programări și SSO pentru seiful de parole',
          'external-dns pe Cloudflare și DigitalOcean, replicarea secretelor și probe blackbox de uptime',
          'Ingress cu TCP passthrough pentru brokerul gRPC al punții către ERP',
          'Site bilingv în Astro pe Cloudflare Pages, cu un proxy pentru PostHog',
        ],
        fr: [
          'Des charts Helm et la configuration des outils auto-hébergés de l’équipe : suivi du temps, prise de rendez-vous et SSO pour le coffre-fort de mots de passe',
          'external-dns sur Cloudflare et DigitalOcean, la réplication des secrets et des sondes blackbox de disponibilité',
          'Un ingress en TCP passthrough pour le broker gRPC de la passerelle ERP',
          'Un site bilingue en Astro sur Cloudflare Pages, avec un proxy PostHog',
        ],
      },
      tech: ['kubernetes', 'helm', 'cloudflare', 'digitalocean', 'prometheus', 'astro', 'typescript'],
    },

    // Media and VR
    {
      id: 'homeport',
      industry: 'media',
      kind: 'own',
      name: { en: 'Homeport', ro: 'Homeport', fr: 'Homeport' },
      named: true,
      role: { en: 'Founder, sole engineer', ro: 'Fondator, singurul inginer', fr: 'Fondateur, seul ingénieur' },
      built: {
        en: [
          'Go media server for the home network, found through mDNS discovery',
          'Native Meta Quest player in Kotlin and C++: playback, chapters and a PIN keypad',
          'Golden-capture test tooling for the player',
        ],
        ro: [
          'Server media în Go pentru rețeaua de acasă, descoperit prin mDNS',
          'Player nativ pentru Meta Quest în Kotlin și C++: redare, capitole și o tastatură pentru PIN',
          'Unelte de testare cu capturi de referință (golden) pentru player',
        ],
        fr: [
          'Un serveur multimédia en Go pour le réseau domestique, découvert via mDNS',
          'Un lecteur natif pour Meta Quest en Kotlin et C++ : lecture, chapitres et pavé pour le code PIN',
          'Des outils de test par captures de référence (golden) pour le lecteur',
        ],
      },
      tech: ['kotlin', 'android', 'cpp', 'go', 'astro', 'testing'],
    },
    {
      id: 'radio-captions',
      industry: 'media',
      kind: 'own',
      name: {
        en: 'Live captions and translation for French radio',
        ro: 'Subtitrări live și traducere pentru radio în franceză',
        fr: 'Sous-titrage et traduction en direct pour la radio en français',
      },
      named: false,
      role: { en: 'Side project, sole engineer', ro: 'Proiect personal, singurul inginer', fr: 'Projet personnel, seul ingénieur' },
      built: {
        en: [
          'Audio capture and sliding-window French transcription with whisper.cpp',
          'Streaming French-to-English translation with a local model on Ollama',
          'Transparent always-on-top caption widget in PySide6, with a remote GPU mode on Kubernetes',
        ],
        ro: [
          'Captură audio și transcriere în franceză pe fereastră glisantă, cu whisper.cpp',
          'Traducere din franceză în engleză, în streaming, cu un model local pe Ollama',
          'Widget de subtitrare transparent, mereu deasupra, în PySide6, cu mod GPU la distanță pe Kubernetes',
        ],
        fr: [
          'La capture audio et la transcription du français par fenêtre glissante avec whisper.cpp',
          'La traduction du français vers l’anglais en streaming, avec un modèle local sous Ollama',
          'Un widget de sous-titres transparent, toujours au premier plan, en PySide6, avec un mode GPU distant sur Kubernetes',
        ],
      },
      tech: ['python', 'whisper', 'ollama', 'pyside6', 'kubernetes'],
    },
  ],
};
