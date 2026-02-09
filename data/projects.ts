export type Project = {
    slug: string
    title: string
    description: string
    shortDescription?: string
    video: string
    images: string[]
    tech: string[]
    challenges: string[]
    github?: string
    demo?: string
}

export const projects: Project[] = [
    {
        slug: "selfai",
        title: "SelfAI",
        description:
            "Création et entraînement de ces propres modèle de langage naturel 'NLP' avec ces propres données (Corpus de textes, dataset pour le fine-tune). Via une interface graphique en voyant en temps réel l'évolution des entraînements (AVG LOSS et Index Batch). SelfAi peremt également d'éxporter ces modèles mais aussi les données d'entrainements (AVG LOSS) et paramètres.",
        shortDescription: "Créez et entraînez vos modèles IA",
        video: "",
        images: [
            "/Projets/SelfAi_Images/selfai_screen_generate_tab.png",
            "/Projets/SelfAi_Images/selfai_screen_window_projects.png",
            "/Projets/SelfAi_Images/selfai_screen_data_tab.png",
            "/Projets/SelfAi_Images/selfai_screen_training_tab.png",
            "/Projets/SelfAi_Images/selfai_screen_training_tab_mode.png",
            "/Projets/SelfAi_Images/selfai_screen_training_tab_graphic_loss.png",
            "/Projets/SelfAi_Images/selfai_screen_window_projects.png",
        ],
        tech: ["Python", "TKinter", "PyTorch"],
        challenges: [
            "Chargements et traitements des données textes en format .pdf et .txt",
            "Gestion de modèles lourds",
            "Possiblité d'éxporter son modèle spécifique",
            "Optimisation GPU",
            "UX pour IA complexe",
            "Personnalisation des paramètres pour le modèle, tokenizer, l'entraînement et la génération",
            "Ajout de plusieurs modes de fine-tuning (QA, Intructions, Style, Domaine)",
        ],
        github: "https://github.com/...",
        demo: "https://demo.com",
    },
    {
        slug: "moteur-graphique",
        title: "Saidou Engine",
        description:
            "Moteur 3D inspiré de Unity et Godot permettant la création de jeux ou de projet 3D. Un système de script est en cours d'ajout il permettra d'écrire etd'éxécuter du code informatique en C++ mais aussi en Python, Lua et CSharp.",
        shortDescription: "Créez vos projets 3D",
        video: "",
        images: [
            "/Projets/SaidouEngine/saidouengine_water.png",
            "/Projets/SaidouEngine/saidouengine_example.png",
            "/Projets/SaidouEngine/saidouengine_project.png",
        ],
        tech: ["C++", "OpenGL", "ImGui", "glm", "glsl"],
        challenges: [
            "Création et gestions des projets 3D",
            "Rendu temps réel",
            "Gestion mémoire",
            "Architecture modulaire",
            "Système de projet",
            "Ajout d'un système de Script en langage C++ (Pas encore terminer)",
        ],
    },
    {
        slug: "school-cursor",
        title: "School Cursor",
        description:
            "Plateforme d'apprentissage du code informatique inspiré de l'école 42 permettant la réalisation d'éxercice avec une pédagogie '100% pratique'. Le but est de permettre à une école ou un centre de formation, de proposer des cursus complets et pratique. Le système se base sur Des socles, chaque socles possède des projets, chaque projet possède des exercices et pour chaque exercices des soummissions d'élèves avec la correction du Bot mais aussi des élèves et des correcteurs.",
        shortDescription: "Apprendre la programmation informatique",
        video: "",
        images: [
            "/Projets/SchoolCursor/schoolcursor_dashboard.png",
            "/Projets/SchoolCursor/schoolcursor_socle.png",
            "/Projets/SchoolCursor/schoolcursor_projet_detail.png",
            "/Projets/SchoolCursor/schoolcursor_exo.png",
            "/Projets/SchoolCursor/schoolcursor_doc.png",
        ],
        tech: ["Next.Js", "Nest.Js", "Typescript", "PostgreSQL", "Prisma", "Python"],
        challenges: [
            "Création d'un bot de correction automatique de code informatique prenant en compte plusieurs langages. Son but: Vérifer que le code est fonctionnel, que le/les fichier(s) demander sont bien fournis et que le programme affiche bien les informations demandés",
            "Backend Service en Python relié au Backend principale Nest.Js via FastAPI",
            "Trois rôles utilisateurs: Administrateur, Correcteur, Etudiant",
            "Système de 'Peer To Peer' concernant la correction des éxercices réalisé par les étudiants",
            "Rôle Correcteur : Son but est de corrigé ou de validé la correction des exercices",
        ],
    },
    {
        slug: "focus-ed",
        title: "Focus Ed",
        description:
            "Plateforme pédagogique permettant, via l'intelligence artificielle 'LLM', de générer des cours, exercices et corrections (Feedback AI) des exercices. Le rôle de cette plateforme est de proposer un accompagnement personnalisé à chaque élève grâce à l'intelligence artificielle.",
        shortDescription: "L'IA au service de l'éducation",
        video: "",
        images: [
            "/Projets/FocusEd/focused_screen_accueil.png",
            "/Projets/FocusEd/focused_screen_dashboard_admin.png",
            "/Projets/FocusEd/focused_screen_dashboard_admin2.png",
            "/Projets/FocusEd/focused_screen_settings.png",
            "/Projets/FocusEd/focused_screen_example_session.png",
            "/Projets/FocusEd/focused_screen_add_prof_session.png",
            "/Projets/FocusEd/focused_screen_example_course.png",
            "/Projets/FocusEd/focused_screen_command_voice.png",
        ],
        tech: ["Next.Js", "Typescript", "SQLite", "Prisma", "Ollama", "OpenAI", "Electron"],
        challenges: [
            "Trois rôles utilisateurs: Administrateur, Professeur, Etudiant",
            "Ajustement et choix des modèles et fournisseur IA de manière dynamique via une page 'Paramètre IA'",
            "Système de prompt avancé pour générer du contenu pertinent",
            "Chat IA personnalisé par cours",
            "Utilisation d'éléctron afin de wrapper l'application web en une interface utilisateur et un fichier [Setup et App].exe",
            "Système de correction avancés"
        ],
    },
    {
        slug: "spartiate-game",
        title: "Spatiate Game",
        description:
            "Jeux inspiré des Spartiate. Contrôle un général militaire et une armée avec un système NPC IA permettant de donner des ordres de marche, d'attaque, ect... Le jeux est en développement, l'objectif serait de conquérir, défendre et d'éxplorer des territoires et de combattre l'ennemis à travers une stratégie et une tactique personnalisé et choisi par le joueur.",
        shortDescription: "Incarnez un général de guerre",
        video: "",
        images: [
            "/Projets/SpartiateGame/spartiategame_menu_principal.png",
            "/Projets/SpartiateGame/spartiategame_menu_game.png",
            "/Projets/SpartiateGame/spartiategame_game.png",
            "/Projets/SpartiateGame/spartiategame_menu_order.png",
            "/Projets/SpartiateGame/spartiategame_formation.png",
            "/Projets/SpartiateGame/spartiategame_formation_circle.png",
            "/Projets/SpartiateGame/spartiategame_stop.png",
        ],
        tech: ["Unity3D", "Csharp", "Mixamo"],
        challenges: [
            "Créer un système NPC (Non Person Controller) permettant un comportement adaptés aux évenements à savoir le suivis du leader du groupe, l'attaque en cas de detection d'énnemis ou même la patrouille",
            "Fonctionnalité d'attaque se veux 'réaliste'",
            "Menu déroulant qui permet de donner des ordres à ces combattants (Déplacement, Actions, Formation, ect..)",
        ],
        demo: "https://demo.com",
    },
    {
        slug: "gesti-corp",
        title: "Gesti Corp.",
        description:
            "Plateforme de gestion RH a pour but de faciliter la gestion et la relation entre employeur et employés mais aussi entre partenaire (B to B). Un tableau de bord permet d'effectuer certaines actions en fonction du rôle mais aussi de voir ces informations (ex: Salaire Journalier). Des fonctionnalités ont été ajotuer comme la possiblité de créer des documents entre ces employées et des conversation écrites.",
        shortDescription: "Gestion des RH",
        video: "",
        images: [
            "/Projets/GestiCorp/gesticorp_screen_accueil.png",
            "/Projets/GestiCorp/gesticorp_screen_dashboard.png",
            "/Projets/GestiCorp/gesticorp_screen_profile.png",
            "/Projets/GestiCorp/gesticorp_screen_profile_public.png",
            "/Projets/GestiCorp/gesticorp_screen_social.png",
            "/Projets/GestiCorp/gesticorp_screen_partners.png",
            "/Projets/GestiCorp/gesticorp_screen_doc_age.png",
            "/Projets/GestiCorp/gesticorp_screen_create_document.png",
            "/Projets/GestiCorp/gesticorp_screen_conversation.png",
        ],
        tech: ["Next.Js", "Typescript", "TailwindCSS"],
        challenges: [
            "Création d'un éditeur de documents",
            "Intégration de l'api INSEE permettant la récupération d'information publique d'une entreprise à travers son numéro de SIRET",
            "Partenariat entre compte d'entreprise",
            "Page publique pour les entreprises afin de poster des publications avec système de like, commentaire et partage",
            "Micro réseau social",
        ],
    },
    {
        slug: "souqna",
        title: "Souqna Market",
        description:
            "Plateforme de market place de vente entre particuliers inspiré de 'Leboncoin' et 'Facebook MarketPlace' développé en version Web et Mobile (IOS & Android).",
        shortDescription: "Postez vos annonces",
        video: "",
        images: [
            "/Projets/Souqna/souqna_accueil.png",
            "/Projets/Souqna/souqna_profile.png",
            "/Projets/Souqna/souqna_filter_immo.png",
            "/Projets/Souqna/souqna_filter_auto.png",
        ],
        tech: ["Next.Js", "Nest.Js", "Typescript", "TailwindCSS", "Expo", "React Native"],
        challenges: [
            "Système de catégorie avancées dédier pour chaque domaine (Immobilier, Automobile, Emploi, ect..)",
            "Backend Principal et 2 frontend (web et mobile)",
            "Développement de la partie mobile avec React Native en utilisant 'Expo'",
            "Système de notifications pour mobile",
            "L'ajout d'un système d'appel directement depuis l'application mobile via 'Websocket'. Cette fonctionnalité est en cours de développement",
            "Carte ajouté qui affiche les positions géographique des annonces",
        ],
    },
]
