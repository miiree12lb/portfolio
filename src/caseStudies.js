// Case studies shown on /projects and /projects/:slug.
//
// - Any field left empty ("" or []) is simply not shown.
// - Text starting with "TODO" is highlighted in the local preview so you can spot what to fill in.
// - `ca` holds the Catalan version of the texts (the fields not in it stay as in English).
// - Set `published: true` when it's ready. Unpublished case studies only appear in `npm start`,
//   never in the deployed site.

const caseStudies = [
    {
        slug: "cleaning-scheduler",
        published: true,
        title: "Cleaning Scheduler",
        tagline: "A web app for shared houses that rotates cleaning tasks fairly every week, with house rules and a history of who did what.",
        period: "Nov – Dec 2026, built for and used by a shared house",
        role: "Designer & full-stack developer",
        team: "Solo project",
        stack: ["TypeScript", "React", "Vite", "Hono", "Cloudflare Workers", "Cloudflare D1", "Vitest"],
        links: {
            live: "https://chores.miiree12lb.site",
            code: "https://github.com/miiree12lb/cleaning-scheduler",
        },

        problem: [
            "In most shared houses, cleaning runs on goodwill: a paper rota on the fridge or an agreement in the group chat. These break down fast. Nobody keeps them up to date, there's no record of who actually did what, and when someone feels they're doing more than their share, there's nothing to point to.",
            "A fixed rota also can't cope with real life. There can be more tasks than people or more people than tasks, housemates move in and out mid-week, and tasks get added or dropped. The app had to make the rotation fair and automatic, adapt to those changes without surprising anyone, and keep a history of who did what that everyone can trust.",
        ],

        responsibilities: [
            "Designed the data model and wrote down every design decision, and why, in a decisions document kept up to date from day one.",
            "Built the API with Hono on Cloudflare Workers and the React frontend, sharing TypeScript types between them.",
            "Built sign-in with Google and with passwords, sessions, invites by link or code, and admin and member roles.",
            "Deployed it on Cloudflare, with versioned database migrations and unit tests for the scheduling logic.",
        ],

        architecture: "One repository and one deployment: a Cloudflare Worker serves the React single-page app as static files and handles every /api request first. Data lives in Cloudflare D1 (SQLite), changed only through numbered migrations. The server and the frontend import the same TypeScript types for API data, so a change to the shape of the data shows up as a type error on both sides. Every request about a house goes through one middleware that checks the user is a member of that house before anything else runs.",

        decisions: [
            {
                title: "A simple, testable rotation formula",
                why: "In week w, task i goes to the member at position (i + w) mod n. It handles more tasks than people and more people than tasks, gives everyone every task over n weeks, and is a pure function covered by unit tests.",
                tradeoff: "Every task counts as equal effort. Task weights are noted as a later improvement.",
            },
            {
                title: "Store the past, calculate the future",
                why: "Past and current weeks are stored as one row per task per week, so the calendar history stays correct when people or tasks change. Future weeks are calculated on the fly as previews, clearly labelled and without checkboxes.",
                tradeoff: "A preview can change before its week arrives, so the interface has to make that obvious.",
            },
            {
                title: "Mid-week changes touch as little as possible",
                why: "Nobody's task should change unexpectedly. A new task goes to whoever has the fewest this week, a leaving member's unfinished tasks are redistributed the same way, and a new member joins the rotation next Monday. The full rotation runs again each Monday.",
                tradeoff: "The week can be slightly uneven until Monday.",
            },
            {
                title: "Security built in from the start",
                why: "Membership is checked on every house request, session tokens are stored only as SHA-256 hashes, passwords use salted PBKDF2 with a constant-time comparison, and login and join endpoints are rate-limited per IP.",
                tradeoff: "Workers caps PBKDF2 at 100,000 iterations, below current recommendations, so the rate limiter has to cover the gap.",
            },
        ],

        challenges: [
            {
                title: "Keeping a house consistent as people come and go",
                text: "Members leave, get removed or change roles, and each case can break something: a house with no admin, tasks nobody owns, or history that disappears. The server refuses to remove, demote or let the last admin leave, reassigns a leaving member's unfinished tasks, archives tasks instead of deleting them, and makes the last member delete the house rather than leave it, so history is never lost by accident.",
            },
            {
                title: "Requests that arrive twice",
                text: "Opening an invite link can send the join request twice, for example on a double click or a retry. Joining is written so that a duplicate request does nothing instead of failing or creating a second membership.",
            },
        ],

        learnings: "This was the first project where I applied what MenuMentor taught me: the scheduling logic is a pure function with tests, and every query uses bound parameters. Writing decisions down before coding made the edge cases visible early. The catch is that the document has to evolve with the code, and some entries, like sign-in, are already behind it.",

        // Catalan version: the same fields, translated (shown at /ca/…)
        ca: {
            title: "Planificador de neteja",
            tagline: "Una aplicació web per a pisos compartits que reparteix les tasques de neteja de manera justa cada setmana, amb les normes de la casa i un historial de qui ha fet què.",
            period: "Nov. – des. 2026, creat per a un pis compartit, que el va fer servir",
            role: "Dissenyadora i desenvolupadora full-stack",
            team: "Projecte individual",
            problem: [
                "A la majoria de pisos compartits, la neteja funciona a base de bona voluntat: un torn en paper a la nevera o un acord al xat del grup. Això es desfà ràpid. Ningú ho manté al dia, no queda constància de qui ha fet què, i quan algú sent que fa més del que li toca, no hi ha res on mirar.",
                "Un torn fix tampoc no s'adapta a la vida real. Hi pot haver més tasques que persones o més persones que tasques, la gent entra i surt del pis a mitja setmana, i s'afegeixen o es treuen tasques. L'aplicació havia de fer la rotació justa i automàtica, adaptar-se a aquests canvis sense sorprendre ningú i guardar un historial de qui ha fet què en què tothom pugui confiar.",
            ],
            responsibilities: [
                "Vaig dissenyar el model de dades i vaig escriure cada decisió de disseny, i el perquè, en un document de decisions que he mantingut al dia des del primer dia.",
                "Vaig construir l'API amb Hono sobre Cloudflare Workers i el frontend amb React, compartint els tipus de TypeScript entre tots dos.",
                "Vaig fer l'inici de sessió amb Google i amb contrasenya, les sessions, les invitacions per enllaç o codi, i els rols d'administrador i de membre.",
                "El vaig desplegar a Cloudflare, amb migracions de base de dades versionades i proves unitàries per a la lògica de rotació.",
            ],
            architecture: "Un sol repositori i un sol desplegament: un Cloudflare Worker serveix l'aplicació React com a fitxers estàtics i atén primer totes les peticions a /api. Les dades són a Cloudflare D1 (SQLite) i només es modifiquen amb migracions numerades. El servidor i el frontend importen els mateixos tipus de TypeScript per a les dades de l'API, de manera que un canvi en la forma de les dades es veu com un error de tipus a totes dues bandes. Cada petició sobre un pis passa per un middleware que comprova que l'usuari n'és membre abans que s'executi res més.",
            decisions: [
                {
                    title: "Una fórmula de rotació simple i provable",
                    why: "La setmana w, la tasca i li toca al membre de la posició (i + w) mod n. Funciona amb més tasques que persones i amb més persones que tasques, fa que tothom passi per totes les tasques en n setmanes, i és una funció pura coberta per proves unitàries.",
                    tradeoff: "Totes les tasques compten com el mateix esforç. Donar pes a cada tasca queda com a millora per més endavant.",
                },
                {
                    title: "Guardar el passat, calcular el futur",
                    why: "Les setmanes passades i l'actual es guarden com una fila per tasca i setmana, així l'historial del calendari és correcte encara que canviïn les persones o les tasques. Les setmanes futures es calculen al moment com a previsualitzacions, ben indicades i sense caselles per marcar.",
                    tradeoff: "Una previsualització pot canviar abans que arribi la seva setmana, així que la interfície ho ha de deixar clar.",
                },
                {
                    title: "Els canvis a mitja setmana toquen el mínim",
                    why: "A ningú li hauria de canviar la tasca per sorpresa. Una tasca nova se la queda qui en tingui menys aquella setmana, les tasques pendents de qui se'n va es reparteixen igual, i un membre nou entra a la rotació el dilluns següent. La rotació completa es torna a fer cada dilluns.",
                    tradeoff: "Fins al dilluns, la setmana pot quedar una mica desequilibrada.",
                },
                {
                    title: "Seguretat des del principi",
                    why: "Es comprova que l'usuari és membre a cada petició sobre un pis, els tokens de sessió es guarden només com a hash SHA-256, les contrasenyes fan servir PBKDF2 amb sal i una comparació de temps constant, i l'inici de sessió i l'entrada a un pis tenen un límit de peticions per IP.",
                    tradeoff: "Workers limita PBKDF2 a 100.000 iteracions, per sota del que es recomana avui, així que el límit de peticions ha de cobrir la diferència.",
                },
            ],
            challenges: [
                {
                    title: "Mantenir el pis coherent quan la gent entra i surt",
                    text: "Els membres marxen, els treuen o canvien de rol, i cada cas pot trencar alguna cosa: un pis sense administrador, tasques sense ningú o un historial que desapareix. El servidor no deixa treure, degradar ni fer marxar l'últim administrador, reassigna les tasques pendents de qui se'n va, arxiva les tasques en lloc d'esborrar-les i fa que l'últim membre hagi d'esborrar el pis en lloc de marxar-ne, perquè l'historial no es perdi mai per accident.",
                },
                {
                    title: "Peticions que arriben dues vegades",
                    text: "Obrir un enllaç d'invitació pot enviar la petició d'entrada dues vegades, per exemple amb un doble clic o un reintent. L'entrada està feta perquè una petició duplicada no faci res, en lloc de fallar o crear una segona pertinença.",
                },
            ],
            learnings: "Va ser el primer projecte on vaig aplicar el que m'havia ensenyat MenuMentor: la lògica de rotació és una funció pura amb proves, i totes les consultes fan servir paràmetres enllaçats. Escriure les decisions abans de programar va fer visibles els casos límit aviat. El problema és que el document ha d'evolucionar amb el codi, i algunes parts, com l'inici de sessió, ja s'han quedat enrere.",
        },
    },
    {
        slug: "oifem",
        published: true,
        title: "OIFem Website",
        tagline: "The public website of the Spanish Informatics Olympiad for Girls.",
        period: "2025 – Present",
        role: "Designer & developer",
        team: "Designed and built alone, with content from the OIFem organising team",
        stack: ["React", "React Router", "JavaScript", "CSS", "Google Forms", "Apache"],
        links: {
            live: "https://oifem.es",
            code: "", // TODO: GitHub link, if the repo is public
        },

        // 1–2 short paragraphs: what was the situation and why did it matter?
        problem: [
            "OIFem (Olimpíada Informàtica Femenina) is a programming olympiad that encourages young women in Spain to get into computer science. I took part in its first edition in 2021 as a finalist.",
            "The website is the main source of information for anyone who wants to take part, and the only way to register, so it has to be clear and reliable for students who may never have entered a programming competition before.",
            "The previous site was hard to maintain. It was built without a framework, so the same code was copied across pages and every change had to be made in several places. The new site needed to be easy to keep up to date edition after edition, without that duplication.",
        ],

        // What you personally owned.
        responsibilities: [
            "Designed the site's look and layout from scratch.",
            "Built the site and its architecture, replacing the old duplicated pages.",
            "Launched it for the V edition of the olympiad. It has been used for every edition since.",
            "Still the developer the organising team reaches out to for changes, while they also make their own edits on top of my code.",
        ],

        // How it's put together. Keep it to the parts that matter.
        architecture: "A React single-page app with React Router, split into 11 pages that share one navbar, footer and image slider, so common elements are written once. The history of past editions is driven by data: each edition is one entry in a list, rendered by the same set of components for medals, contests, problems and participant comments, so adding a new edition means adding one entry rather than copying a page. Registration is an embedded Google Form, so there's no backend or database to run. The site is built into static files and served from an Apache server, with a rewrite rule that sends every route to the app.",

        // The decisions a senior reader looks for: what you chose, and what you gave up.
        decisions: [
            {
                title: "Rebuilding in React instead of plain HTML/JS",
                why: "Reusable components remove the duplicated code that made the old site hard to maintain: the navbar, footer and edition layout exist once, so a change is made in one place.",
                tradeoff: "The site now needs a build step, and the server needs a rewrite rule so links to individual pages work.",
            },
            {
                title: "Editions as data, not pages",
                why: "Every edition has the same shape (medals, contests, problems, comments), so one list rendered by shared components keeps them consistent and makes each new edition a small, low-risk change.",
                tradeoff: "The content still lives in the code, so updates need someone comfortable editing it and a rebuild.",
            },
            {
                title: "An embedded Google Form for registration",
                why: "No server, database or personal data store to build, secure and maintain for a volunteer-run project.",
                tradeoff: "Less control over the form's look and behaviour, and it depends on a third-party script.",
            },
        ],

        // 1–3 real problems you hit and how you solved them.
        challenges: [
            {
                title: "Fitting five editions of history into one structure",
                text: "Each edition has results, medallists, the EGOI team, contest problems and solutions, photos and participant comments, around 150 names in total. I defined one shape for an edition and moved every edition into it, so the history page renders them all with the same components. A sticky header and an edition picker keep the long page easy to navigate.",
            },
            {
                title: "Page links breaking on the live server",
                text: "With client-side routing, opening or refreshing a page like /historico directly made Apache look for a file that doesn't exist and return a 404. I added a rewrite rule that sends every route to the app, so shared links and refreshes work.",
            },
        ],

        // Only real numbers. Delete anything you can't back up.
        results: [
            { value: "Edition V", label: "onwards: every edition since has run on the site" },
            { value: "Still in use", label: "the organising team keeps building on my design and code" },
            // { value: "TODO", label: "e.g. participants registered through the site" },
        ],

        // What you'd do differently / what you learned.
        learnings: "Maintainability is a design decision. Treating editions as data rather than pages is what lets the organisers keep updating the site years later. Next time I'd move the content out of the code entirely, into a JSON file or a simple CMS, so non-developers could edit it without a rebuild.",

        // Catalan version: the same fields, translated (shown at /ca/…)
        ca: {
            title: "Web de l'OIFem",
            tagline: "El web públic de l'Olimpíada Informàtica Femenina.",
            period: "2025 – actualitat",
            role: "Dissenyadora i desenvolupadora",
            team: "Dissenyat i fet per mi sola, amb el contingut de l'equip organitzador de l'OIFem",
            problem: [
                "L'OIFem (Olimpíada Informàtica Femenina) és una olimpíada de programació que anima les noies d'Espanya a entrar en el món de la informàtica. Hi vaig participar a la primera edició, el 2021, com a finalista.",
                "El web és la principal font d'informació per a qui vol participar-hi, i l'única manera d'inscriure-s'hi, així que ha de ser clar i fiable per a estudiants que potser no han fet mai una competició de programació.",
                "El web anterior era difícil de mantenir. Estava fet sense cap framework, de manera que el mateix codi estava copiat a diverses pàgines i cada canvi s'havia de fer a diversos llocs. El nou web havia de ser fàcil de mantenir edició rere edició, sense aquesta duplicació.",
            ],
            responsibilities: [
                "Vaig dissenyar l'aspecte i la distribució del web des de zero.",
                "Vaig fer el web i la seva arquitectura, substituint les antigues pàgines duplicades.",
                "El vaig publicar per a la V edició de l'olimpíada, i des de llavors s'ha fet servir a totes les edicions.",
                "Encara soc la desenvolupadora a qui l'equip organitzador demana els canvis, tot i que també fan les seves pròpies modificacions sobre el meu codi.",
            ],
            architecture: "Una aplicació React d'una sola pàgina amb React Router, dividida en 11 pàgines que comparteixen la barra de navegació, el peu i el carrusel d'imatges, de manera que els elements comuns s'escriuen una sola vegada. L'historial de les edicions anteriors funciona a partir de dades: cada edició és una entrada d'una llista que mostren sempre els mateixos components per a medalles, concursos, problemes i comentaris de participants, així que afegir una edició nova vol dir afegir una entrada en lloc de copiar una pàgina. La inscripció és un formulari de Google incrustat, així que no hi ha cap servidor ni base de dades per mantenir. El web es compila en fitxers estàtics i se serveix des d'un servidor Apache, amb una regla de reescriptura que envia totes les rutes a l'aplicació.",
            decisions: [
                {
                    title: "Refer-lo amb React en lloc d'HTML i JavaScript sense framework",
                    why: "Els components reutilitzables eliminen el codi duplicat que feia difícil mantenir el web antic: la barra de navegació, el peu i la distribució de cada edició existeixen una sola vegada, així que un canvi es fa en un sol lloc.",
                    tradeoff: "Ara el web necessita un pas de compilació, i el servidor necessita una regla de reescriptura perquè funcionin els enllaços a cada pàgina.",
                },
                {
                    title: "Les edicions com a dades, no com a pàgines",
                    why: "Totes les edicions tenen la mateixa forma (medalles, concursos, problemes, comentaris), així que una llista mostrada amb components compartits les manté coherents i fa que cada edició nova sigui un canvi petit i amb poc risc.",
                    tradeoff: "El contingut encara és dins del codi, així que per actualitzar-lo cal algú que sàpiga editar-lo i tornar a compilar.",
                },
                {
                    title: "Un formulari de Google incrustat per a la inscripció",
                    why: "No cal crear, protegir ni mantenir cap servidor, base de dades ni magatzem de dades personals per a un projecte que porten voluntaris.",
                    tradeoff: "Menys control sobre l'aspecte i el comportament del formulari, i depèn d'un script extern.",
                },
            ],
            challenges: [
                {
                    title: "Fer cabre cinc edicions d'història en una sola estructura",
                    text: "Cada edició té resultats, medallistes, l'equip de l'EGOI, problemes i solucions dels concursos, fotos i comentaris de participants, unes 150 persones en total. Vaig definir una sola forma per a una edició i hi vaig passar totes les edicions, de manera que la pàgina d'historial les mostra totes amb els mateixos components. Una capçalera fixa i un selector d'edició fan que la pàgina, tot i ser llarga, sigui fàcil de recórrer.",
                },
                {
                    title: "Enllaços que es trencaven al servidor",
                    text: "Amb l'encaminament al client, obrir o recarregar directament una pàgina com /historico feia que Apache busqués un fitxer que no existeix i tornés un 404. Vaig afegir una regla de reescriptura que envia totes les rutes a l'aplicació, i així funcionen els enllaços compartits i les recàrregues.",
                },
            ],
            results: [
                { value: "V edició", label: "i les següents: totes les edicions des de llavors han funcionat amb el web" },
                { value: "Encara en ús", label: "l'equip organitzador continua treballant sobre el meu disseny i el meu codi" },
            ],
            learnings: "La facilitat de manteniment és una decisió de disseny. Tractar les edicions com a dades en lloc de pàgines és el que permet als organitzadors continuar actualitzant el web anys després. La propera vegada trauria el contingut del codi del tot, a un fitxer JSON o a un CMS senzill, perquè gent que no programa el pogués editar sense tornar a compilar.",
        },
    },
    {
        slug: "lyra",
        published: true,
        title: "Lyra",
        tagline: "A statically typed programming language and its compiler, built from scratch with ANTLR and LLVM, designed to be easy to write and fast to run.",
        period: "Bachelor's thesis, completed January 2026",
        role: "Language designer & compiler developer",
        team: "Individual research project at the University of Twente",
        stack: ["C++", "ANTLR4", "LLVM", "CMake"],
        links: {
            live: "",
            code: "",
            paper: "https://purl.utwente.nl/essays/109398",
        },

        problem: [
            "Programming languages trade usability against performance. Modern dynamic languages like Python are quick to write but check types only at runtime, so they're slower and errors surface late. Statically typed, compiled languages catch errors early and run fast, but often ask the programmer to manage memory and learn a lot more.",
            "Lyra aims to close that gap: readable syntax in the style of C++ and Java, strong static types checked before the program runs, automatic memory management, and compilation to optimised native code.",
        ],

        // One of the test programs, with what it prints when compiled and run
        sample: {
            file: "bubbleSort.lyra",
            caption: "A bubble sort from the project's test programs. Lists know their own size, declarations need no semicolon, and print's second argument ends the line.",
            code: `void printList(list<int> l) {
    for (int i = 0; i < l.size(); i++) {
        print(l[i], false)
        print(' ', false)
    }
    print('', true)
}

void main () {
    list<int> ls = [10, -3, 7, 5, 2, 100, -30]
    printList(ls)
    for (int i = 0; i < ls.size() - 1; i++) {
        for (int j = 0; j < ls.size() - i - 1; j++) {
            if (ls[j] > ls[j+1]) {
                int temp = ls[j]
                ls[j] = ls[j+1]
                ls[j+1] = temp
            }
        }
    }
    printList(ls)
}`,
            output: "10 -3 7 5 2 100 -30\n-30 -3 2 5 7 10 100",
        },

        responsibilities: [
            "Designed the language and its full grammar, scoped with MoSCoW: primitive types, control flow, functions and input/output as the minimum viable product, then strings, lists and maps.",
            "Built a two-pass compiler in C++: a type and scope checker, then an LLVM IR generator, on top of an ANTLR-generated lexer and parser.",
            "Wrote the runtime in C++: strings, lists and maps with their built-in methods, and reference-counted memory management.",
            "Produced standalone native executables on Windows and other systems, and wrote the thesis paper.",
        ],

        architecture: "Source code goes through an ANTLR lexer and parser into a parse tree, which the compiler walks twice. The first pass checks types and scopes, using a symbol table plus records of every function and every built-in method. The second pass generates LLVM IR, calling into a C++ runtime for data structures and built-in functions. LLVM then optimises the IR at -O3, generates machine code for the host's architecture, and the result is linked into a native executable (with the Microsoft toolchain on Windows and clang++ elsewhere).",

        decisions: [
            {
                title: "Build on ANTLR and LLVM rather than from scratch",
                why: "ANTLR generates the lexer and parser from the grammar and handles left recursion, so operator precedence can be written naturally, as nine kinds of expressions from strongest to weakest. LLVM provides industrial-strength optimisation and code generation for many architectures, which let the project focus on the language itself.",
                tradeoff: "Two large toolchains to depend on, and ANTLR resolves ambiguity by rule order, so the order of grammar rules matters.",
            },
            {
                title: "Tree visitors instead of listeners",
                why: "A visitor can choose the traversal order and return a value from every node, such as the type of an expression, which both compiler passes need.",
                tradeoff: "In C++ every visit returns std::any, which gives up compile-time type safety inside the compiler itself, so it has to be used carefully.",
            },
            {
                title: "Automatic memory with reference counting",
                why: "Lyra is meant to be easy to use, so the compiler manages memory. Primitive types are copied on the stack, while data structures are shared by reference and freed when their last reference goes away. Each structure keeps its contents behind an inner pointer, so growing it with realloc never leaves other references pointing at freed memory.",
                tradeoff: "Every assignment, function return and scope exit has to update reference counts correctly, which spreads memory logic across the code generator and is where the remaining bugs are.",
            },
            {
                title: "A deliberately strict language",
                why: "Every variable must be initialised when declared, the set of built-in functions is kept small, and semicolons are required only where they remove a real ambiguity, such as after a return. That keeps the language predictable and easy for the compiler to translate.",
                tradeoff: "Less convenience than languages with more built-ins and looser rules.",
            },
        ],

        challenges: [
            {
                title: "Grammar ambiguity",
                text: "Without semicolons, a return statement followed by a print on the next line is ambiguous: the print could be read as the value being returned. Requiring a semicolon only after return removes the ambiguity without forcing semicolons everywhere.",
            },
            {
                title: "Memory bugs found through test programs",
                text: "Test programs (Fibonacci, bubble sort, a word histogram, and tests of the list and map methods) showed that the language works end to end, but also uncovered two memory-management bugs: a data structure returned from a function and never used leaks, and in one nested case a string isn't copied when it should be. The paper documents both, along with nested lists and maps, which are blocked in the type checker for now.",
            },
        ],

        results: [
            { value: "MVP+", label: "every must-have feature, plus strings, lists and maps" },
            { value: "-O3", label: "LLVM-optimised native executables" },
        ],

        learnings: "Memory management touched too many places in the code generator, which is exactly where the remaining bugs come from. Next time I'd centralise it from the start, and fix it before adding more features. The project also showed that a goal like \"easy to use\" needs a usability study to prove, which was out of scope for this thesis.",

        // Catalan version: the same fields, translated (shown at /ca/…)
        ca: {
            tagline: "Un llenguatge de programació amb tipatge estàtic i el seu compilador, fets des de zero amb ANTLR i LLVM, pensat per ser fàcil d'escriure i ràpid d'executar.",
            period: "Treball de fi de grau, acabat el gener de 2026",
            role: "Dissenyadora del llenguatge i desenvolupadora del compilador",
            team: "Projecte de recerca individual a la Universitat de Twente",
            problem: [
                "Els llenguatges de programació han de triar entre facilitat d'ús i rendiment. Els llenguatges dinàmics moderns com Python són ràpids d'escriure però només comproven els tipus mentre s'executen, així que són més lents i els errors apareixen tard. Els llenguatges compilats amb tipatge estàtic detecten els errors aviat i són ràpids, però sovint obliguen a gestionar la memòria i a aprendre molt més.",
                "Lyra vol tancar aquesta distància: una sintaxi llegible a l'estil de C++ i Java, tipus estàtics forts comprovats abans d'executar el programa, gestió automàtica de la memòria i compilació a codi natiu optimitzat.",
            ],
            sample: {
                file: "bubbleSort.lyra",
                caption: "Un ordenament de bombolla dels programes de prova del projecte, amb els noms traduïts. Les llistes saben la seva mida, les declaracions no necessiten punt i coma, i el segon argument de print acaba la línia.",
                code: `void imprimirLlista(list<int> llista) {
    for (int i = 0; i < llista.size(); i++) {
        print(llista[i], false)
        print(' ', false)
    }
    print('', true)
}

void main () {
    list<int> nums = [10, -3, 7, 5, 2, 100, -30]
    imprimirLlista(nums)
    for (int i = 0; i < nums.size() - 1; i++) {
        for (int j = 0; j < nums.size() - i - 1; j++) {
            if (nums[j] > nums[j+1]) {
                int aux = nums[j]
                nums[j] = nums[j+1]
                nums[j+1] = aux
            }
        }
    }
    imprimirLlista(nums)
}`,
                output: "10 -3 7 5 2 100 -30\n-30 -3 2 5 7 10 100",
            },
            responsibilities: [
                "Vaig dissenyar el llenguatge i tota la seva gramàtica, prioritzada amb MoSCoW: tipus primitius, control de flux, funcions i entrada/sortida com a producte mínim viable, i després cadenes, llistes i mapes.",
                "Vaig fer un compilador de dues passades en C++: un comprovador de tipus i d'àmbits, i després un generador d'LLVM IR, sobre un analitzador lèxic i sintàctic generat amb ANTLR.",
                "Vaig escriure el runtime en C++: cadenes, llistes i mapes amb els seus mètodes, i gestió de memòria per comptatge de referències.",
                "Vaig generar executables natius independents a Windows i a altres sistemes, i vaig escriure la memòria del treball.",
            ],
            architecture: "El codi font passa per un analitzador lèxic i sintàctic d'ANTLR i es converteix en un arbre sintàctic, que el compilador recorre dues vegades. La primera passada comprova els tipus i els àmbits, amb una taula de símbols i un registre de cada funció i de cada mètode integrat. La segona passada genera LLVM IR, i crida un runtime en C++ per a les estructures de dades i les funcions integrades. Després LLVM optimitza l'IR amb -O3, genera codi màquina per a l'arquitectura de l'ordinador, i el resultat s'enllaça en un executable natiu (amb les eines de Microsoft a Windows i amb clang++ a la resta).",
            decisions: [
                {
                    title: "Fer servir ANTLR i LLVM en lloc de començar de zero",
                    why: "ANTLR genera l'analitzador lèxic i sintàctic a partir de la gramàtica i accepta la recursivitat per l'esquerra, així que la precedència d'operadors es pot escriure de manera natural, com nou tipus d'expressions de la més forta a la més feble. LLVM aporta optimització i generació de codi de nivell industrial per a moltes arquitectures, cosa que va permetre centrar el projecte en el llenguatge.",
                    tradeoff: "Depèn de dues eines grans, i ANTLR resol les ambigüitats segons l'ordre de les regles, així que l'ordre de la gramàtica importa.",
                },
                {
                    title: "Visitants de l'arbre en lloc de listeners",
                    why: "Un visitant pot triar l'ordre del recorregut i tornar un valor des de cada node, com el tipus d'una expressió, que és el que necessiten les dues passades del compilador.",
                    tradeoff: "En C++ cada visita torna std::any, cosa que perd la seguretat de tipus en compilació dins del mateix compilador, així que s'ha de fer servir amb compte.",
                },
                {
                    title: "Memòria automàtica amb comptatge de referències",
                    why: "Lyra ha de ser fàcil d'usar, així que la memòria la gestiona el compilador. Els tipus primitius es copien a la pila, i les estructures de dades es comparteixen per referència i s'alliberen quan desapareix l'última referència. Cada estructura guarda el seu contingut darrere d'un punter intern, de manera que fer-la créixer amb realloc no deixa mai altres referències apuntant a memòria alliberada.",
                    tradeoff: "Cada assignació, retorn de funció i sortida d'un àmbit ha d'actualitzar bé els comptadors de referències, cosa que escampa la lògica de memòria pel generador de codi, i és on hi ha els errors que queden.",
                },
                {
                    title: "Un llenguatge estricte a propòsit",
                    why: "Totes les variables s'han d'inicialitzar en declarar-les, el conjunt de funcions integrades és petit, i el punt i coma només és obligatori on elimina una ambigüitat real, com després d'un return. Això fa el llenguatge previsible i fàcil de traduir per al compilador.",
                    tradeoff: "Menys comoditat que en llenguatges amb més funcions integrades i normes més laxes.",
                },
            ],
            challenges: [
                {
                    title: "Ambigüitat a la gramàtica",
                    text: "Sense punt i coma, un return seguit d'un print a la línia següent és ambigu: el print es podria interpretar com el valor que es retorna. Demanar el punt i coma només després del return elimina l'ambigüitat sense obligar a posar-lo a tot arreu.",
                },
                {
                    title: "Errors de memòria descoberts amb programes de prova",
                    text: "Els programes de prova (Fibonacci, l'ordenament de bombolla, un histograma de paraules i proves dels mètodes de llistes i mapes) van demostrar que el llenguatge funciona de principi a fi, però també van fer aparèixer dos errors de gestió de memòria: una estructura de dades que una funció retorna i que no es fa servir es perd, i en un cas imbricat una cadena no es copia quan caldria. La memòria documenta tots dos, juntament amb les llistes i els mapes imbricats, que de moment el comprovador de tipus no permet.",
                },
            ],
            results: [
                { value: "MVP+", label: "totes les funcions imprescindibles, més cadenes, llistes i mapes" },
                { value: "-O3", label: "executables natius optimitzats amb LLVM" },
            ],
            learnings: "La gestió de memòria tocava massa llocs del generador de codi, que és exactament d'on vénen els errors que queden. La propera vegada la centralitzaria des del principi i l'arreglaria abans d'afegir més funcions. El projecte també va mostrar que un objectiu com \"fàcil d'usar\" necessita un estudi d'usabilitat per demostrar-se, i això quedava fora de l'abast d'aquest treball.",
        },
    },
    {
        slug: "video-gallery",
        published: true,
        title: "Video Gallery",
        tagline: "A streaming-style home for the videos I edit: travel, animations and educational series about computer science.",
        period: "Nov 2024 – Present",
        role: "Designer & developer",
        team: "Solo project",
        stack: ["React", "React Router", "JavaScript", "CSS", "HTML5 video", "Apache"],
        links: {
            live: "https://videos.miiree12lb.site/",
            code: "https://github.com/miiree12lb/video-gallery",
        },

        problem: [
            "I edit videos alongside programming, and wanted a video portfolio: one place for all my videos instead of having them spread around. It was also a chance to build another website from scratch.",
            "The gallery holds over 30 videos across several categories, in both vertical (phone) and horizontal formats, and most visitors watch on a phone. It had to make a mixed collection easy to browse and play smoothly on every device.",
        ],

        responsibilities: [
            "Designed and built the whole site, with rows of sliders per category like a streaming app.",
            "Built search, a category filter and a \"View all\" page for every category.",
            "Handled playback across browsers, including full-screen on Apple devices.",
            "Run it on my own domain, and keep adding new videos and series.",
        ],

        architecture: "A React single-page app with React Router. Every video is a small data object (file or Instagram link, title, subtitle, thumbnail, orientation), and a single list of categories drives both the home page rows and a generated \"View all\" route for each one, so a new category is one entry in that list. Each row splits vertical and horizontal videos into separate sliders that show 4 or 2 videos on desktop and 2 or 1 on phones. Videos only show a thumbnail until clicked, and only one plays at a time. The site is built into static files and served from Apache on a custom domain.",

        decisions: [
            {
                title: "Moving from Google Drive embeds to a native video player",
                why: "The first version streamed videos through Drive iframes. Switching to the browser's own video element gave control over playback: pausing the previous video, going full-screen on play, and consistent behaviour on phones.",
                tradeoff: "I now host and serve the video files myself, so bandwidth and file sizes are my problem.",
            },
            {
                title: "Thumbnails first, video on click",
                why: "With dozens of videos on one page, loading players up front would be slow and waste mobile data. Each card is just an image until someone presses play.",
                tradeoff: "Playback takes a moment to start after the click.",
            },
            {
                title: "Licensed-music videos stay on Instagram",
                why: "Some videos use commercial music that's only licensed on Instagram. Those cards link to the Instagram post instead of hosting the file, so the site stays legal.",
                tradeoff: "Visitors leave the site to watch them.",
            },
            {
                title: "Video files kept out of the repository",
                why: "The videos are large binary files, so they're ignored by git, which keeps the repository small and fast to clone.",
                tradeoff: "Someone cloning the repo can't run the full site without the video files.",
            },
        ],

        challenges: [
            {
                title: "Full-screen playback on Apple devices",
                text: "Full-screen worked on desktop but not on iPhones and iPads, which handle it differently from other browsers, including Chrome on iOS. I made playback request full-screen through whichever method the browser supports, with the iOS-specific one as a fallback.",
            },
            {
                title: "Fitting two vertical videos side by side on every phone",
                text: "Video sizes are calculated from the screen width to keep the 9:16 shape, and on narrow phones the second video kept wrapping to a new line. I tuned the sizes, margins and padding until two videos fit side by side on phones.",
            },
        ],

        results: [
            { value: "30+", label: "videos, in vertical and horizontal formats" },
            { value: "Since 2024", label: "live and regularly updated with new videos" },
        ],

        learnings: "Growing a project over two years showed me how structure erodes: every new category added another list and another piece of state to one large file. Next time I'd keep every video in a single data file with a category field, so adding a video never touches component code, and I'd serve the files through a video host or CDN with compressed versions for phones instead of from my own server.",

        // Catalan version: the same fields, translated (shown at /ca/…)
        ca: {
            title: "Galeria de vídeos",
            tagline: "Un espai a l'estil d'una plataforma de streaming per als vídeos que edito: viatges, animacions i sèries divulgatives sobre informàtica.",
            period: "Nov. 2024 – actualitat",
            role: "Dissenyadora i desenvolupadora",
            team: "Projecte individual",
            problem: [
                "A més de programar edito vídeos, i volia un portfoli de vídeo: un sol lloc per a tots els meus vídeos en lloc de tenir-los escampats. També era una oportunitat per fer un altre web des de zero.",
                "La galeria té més de 30 vídeos en diverses categories, tant en format vertical (de mòbil) com horitzontal, i la majoria de gent els mira des del mòbil. Havia de fer que una col·lecció tan variada fos fàcil de recórrer i es reproduís bé a qualsevol dispositiu.",
            ],
            responsibilities: [
                "Vaig dissenyar i fer tot el web, amb files de carrusels per categoria com una aplicació de streaming.",
                "Vaig fer la cerca, un filtre per categoria i una pàgina \"Veure-ho tot\" per a cada categoria.",
                "Vaig resoldre la reproducció en tots els navegadors, inclosa la pantalla completa als dispositius d'Apple.",
                "El mantinc al meu propi domini i hi vaig afegint vídeos i sèries noves.",
            ],
            architecture: "Una aplicació React d'una sola pàgina amb React Router. Cada vídeo és un petit objecte de dades (fitxer o enllaç d'Instagram, títol, subtítol, miniatura, orientació), i una sola llista de categories genera tant les files de la pàgina principal com una ruta \"Veure-ho tot\" per a cadascuna, de manera que una categoria nova és una entrada més en aquesta llista. Cada fila separa els vídeos verticals i horitzontals en carrusels diferents que mostren 4 o 2 vídeos a l'ordinador i 2 o 1 al mòbil. Els vídeos només mostren la miniatura fins que s'hi fa clic, i només se'n reprodueix un alhora. El web es compila en fitxers estàtics i se serveix des d'Apache en un domini propi.",
            decisions: [
                {
                    title: "Passar dels vídeos incrustats de Google Drive a un reproductor natiu",
                    why: "La primera versió reproduïa els vídeos amb iframes de Drive. Passar a l'element de vídeo del navegador em va donar control sobre la reproducció: aturar el vídeo anterior, obrir la pantalla completa en reproduir i un comportament coherent als mòbils.",
                    tradeoff: "Ara allotjo i serveixo jo els fitxers de vídeo, així que l'amplada de banda i la mida dels fitxers són cosa meva.",
                },
                {
                    title: "Primer la miniatura, el vídeo en fer clic",
                    why: "Amb desenes de vídeos en una pàgina, carregar tots els reproductors d'entrada seria lent i gastaria dades mòbils. Cada targeta és només una imatge fins que algú prem play.",
                    tradeoff: "La reproducció triga un moment a començar després del clic.",
                },
                {
                    title: "Els vídeos amb música amb llicència es queden a Instagram",
                    why: "Alguns vídeos fan servir música comercial que només té llicència a Instagram. Aquestes targetes enllacen a la publicació d'Instagram en lloc d'allotjar el fitxer, i així el web compleix la llei.",
                    tradeoff: "Per veure'ls, la gent surt del web.",
                },
                {
                    title: "Els fitxers de vídeo fora del repositori",
                    why: "Els vídeos són fitxers binaris grans, així que git els ignora, i el repositori es manté petit i ràpid de clonar.",
                    tradeoff: "Qui cloni el repositori no pot executar el web complet sense els fitxers de vídeo.",
                },
            ],
            challenges: [
                {
                    title: "La pantalla completa als dispositius d'Apple",
                    text: "La pantalla completa funcionava a l'ordinador però no als iPhone i iPad, que la gestionen diferent de la resta de navegadors, inclòs Chrome a iOS. Vaig fer que la reproducció demani la pantalla completa amb el mètode que suporti cada navegador, amb el d'iOS com a alternativa.",
                },
                {
                    title: "Fer cabre dos vídeos verticals un al costat de l'altre a qualsevol mòbil",
                    text: "La mida dels vídeos es calcula a partir de l'amplada de la pantalla per mantenir la proporció 9:16, i als mòbils estrets el segon vídeo baixava a una línia nova. Vaig ajustar mides, marges i espais fins que dos vídeos hi cabien un al costat de l'altre.",
                },
            ],
            results: [
                { value: "30+", label: "vídeos, en format vertical i horitzontal" },
                { value: "Des del 2024", label: "en línia i actualitzat sovint amb vídeos nous" },
            ],
            learnings: "Fer créixer un projecte durant dos anys em va mostrar com es degrada l'estructura: cada categoria nova afegia una altra llista i un altre estat a un sol fitxer gran. La propera vegada guardaria tots els vídeos en un sol fitxer de dades amb un camp de categoria, perquè afegir un vídeo no toqui mai el codi dels components, i serviria els fitxers des d'un servei de vídeo o una CDN amb versions comprimides per als mòbils en lloc del meu propi servidor.",
        },
    },
    {
        slug: "menumentor",
        published: false,
        title: "MenuMentor",
        tagline: "A desktop app that plans a week of meals around your calorie targets and how often you want each dish.",
        period: "High school (11th–12th grade), refined in 2024",
        role: "Sole developer",
        team: "Solo project",
        stack: ["Java", "Swing", "SQLite", "JDBC"],
        links: {
            live: "",
            code: "https://github.com/miiree12lb/MenuMentor",
        },

        problem: [
            "I built MenuMentor as a school project during my last two years of high school.",
            "Planning a varied week of lunches and dinners by hand means remembering what you ate recently, not repeating dishes too often, staying within a calorie range, and then working out the shopping list. MenuMentor turns those preferences into rules and does the planning for you.",
        ],

        responsibilities: [
            "Designed the data model: ingredients, dishes, meals, daily and weekly menus, and a history of when each dish was eaten (8 SQLite tables, created automatically on first start).",
            "Built the menu generator that turns each dish's preferences into rules.",
            "Built the full desktop UI in Swing: managing ingredients and dishes, the weekly menu view, swapping days, calorie data and a printable shopping list.",
        ],

        architecture: "A Java Swing desktop app backed by an embedded SQLite database, so it runs offline on any operating system with nothing to install but Java. Domain classes (dishes, ingredients, meals, daily and weekly menus) hold the logic and read and write the database through JDBC. Every time a dish is placed in a menu, the date is stored, and that history is what the generator's rules are checked against.",

        decisions: [
            {
                title: "Filter by rules, then pick at random",
                why: "For each slot (first or second course, lunch or dinner), the generator first keeps only the dishes that meet the frequency rule (times eaten in the last 28 days) and the waiting-time rule, then picks one at random while staying under the daily calorie maximum. Randomness keeps the weeks varied.",
                tradeoff: "It's a greedy, one-slot-at-a-time choice, so it can miss a valid week that exists. The calorie minimum is checked afterwards and reported rather than enforced.",
            },
            {
                title: "Always produce a full week, and flag what broke",
                why: "If no dish meets every rule, MenuMentor still fills the slot with a dish of the right type, marks it in red, and lists the unmet requirements. The user always gets a usable menu and can see exactly what to adjust.",
                tradeoff: "The menu can knowingly break the user's own rules, so the warning has to be clear.",
            },
            {
                title: "Store every date a dish was eaten, not a counter",
                why: "A history of dates makes rolling rules possible, like 'at most 3 times in the last 28 days' or 'wait at least 5 days', without resetting counters each week.",
                tradeoff: "The history table keeps growing, and every generation has to read it back.",
            },
        ],

        challenges: [
            {
                title: "Rules that can't all be met at once",
                text: "Every dish has its own frequency and waiting time, every day has a calorie range, and every slot needs the right kind of course for lunch or dinner. With a realistic number of dishes these rules often conflict, so a generator that insisted on all of them would simply fail to produce a week. I made it filter by the rules first, re-pick when a dish would push the day over its calorie limit, and fall back to the closest option when nothing fits, then report exactly which requirement wasn't met so the user knows what to change.",
            },
        ],

        results: [],

        learnings: "Looking back as a CS student, I'd separate the database code from the UI and logic, use prepared statements instead of building SQL from strings (a dish name with an apostrophe breaks the insert today), and make the generator a pure function so its rules could be unit-tested.",

        // Catalan version: the same fields, translated (shown at /ca/…)
        ca: {
            tagline: "Una aplicació d'escriptori que planifica una setmana d'àpats segons els teus objectius de calories i cada quant vols menjar cada plat.",
            period: "Batxillerat (1r i 2n), millorada el 2024",
            role: "Única desenvolupadora",
            team: "Projecte individual",
            problem: [
                "Vaig fer MenuMentor com a treball escolar durant els dos últims cursos del batxillerat.",
                "Planificar a mà una setmana variada de dinars i sopars vol dir recordar què has menjat fa poc, no repetir plats massa sovint, mantenir-te dins d'un rang de calories i després fer la llista de la compra. MenuMentor converteix aquestes preferències en regles i fa la planificació per tu.",
            ],
            responsibilities: [
                "Vaig dissenyar el model de dades: ingredients, plats, àpats, menús diaris i setmanals, i un historial de quan s'ha menjat cada plat (8 taules SQLite, que es creen soles el primer cop que s'obre).",
                "Vaig fer el generador de menús, que converteix les preferències de cada plat en regles.",
                "Vaig fer tota la interfície d'escriptori amb Swing: gestió d'ingredients i plats, la vista del menú setmanal, intercanviar dies, les dades de calories i una llista de la compra que es pot imprimir.",
            ],
            architecture: "Una aplicació d'escriptori en Java Swing amb una base de dades SQLite incrustada, de manera que funciona sense connexió a qualsevol sistema operatiu i només cal tenir Java. Les classes del domini (plats, ingredients, àpats, menús diaris i setmanals) contenen la lògica i llegeixen i escriuen a la base de dades amb JDBC. Cada vegada que un plat entra en un menú se'n guarda la data, i és amb aquest historial que es comproven les regles del generador.",
            decisions: [
                {
                    title: "Filtrar per regles i després triar a l'atzar",
                    why: "Per a cada posició (primer o segon plat, dinar o sopar), el generador primer es queda només amb els plats que compleixen la regla de freqüència (vegades que s'ha menjat els últims 28 dies) i la de temps d'espera, i després en tria un a l'atzar sense superar el màxim de calories del dia. L'atzar fa que les setmanes siguin variades.",
                    tradeoff: "És una tria voraç, posició per posició, així que pot no trobar una setmana vàlida que sí que existeix. El mínim de calories es comprova després i s'avisa, però no s'imposa.",
                },
                {
                    title: "Fer sempre una setmana completa i marcar què no es compleix",
                    why: "Si cap plat compleix totes les regles, MenuMentor omple igualment la posició amb un plat del tipus correcte, el marca en vermell i llista els requisits que no es compleixen. L'usuari sempre té un menú que pot fer servir i veu exactament què ha d'ajustar.",
                    tradeoff: "El menú pot saltar-se conscientment les regles de l'usuari, així que l'avís ha de ser clar.",
                },
                {
                    title: "Guardar cada data en què s'ha menjat un plat, no un comptador",
                    why: "Un historial de dates permet regles sobre un període que avança, com 'com a màxim 3 vegades els últims 28 dies' o 'esperar almenys 5 dies', sense haver de reiniciar comptadors cada setmana.",
                    tradeoff: "La taula d'historial no para de créixer, i cada generació l'ha de tornar a llegir.",
                },
            ],
            challenges: [
                {
                    title: "Regles que no es poden complir totes alhora",
                    text: "Cada plat té la seva freqüència i el seu temps d'espera, cada dia té un rang de calories, i cada posició necessita el tipus de plat adequat per dinar o per sopar. Amb un nombre realista de plats, aquestes regles sovint xoquen, així que un generador que les exigís totes simplement no faria cap setmana. Vaig fer que primer filtri per les regles, que torni a triar quan un plat fa passar el dia del límit de calories i que, si no encaixa res, triï l'opció més propera, i després expliqui exactament quin requisit no s'ha complert perquè l'usuari sàpiga què canviar.",
                },
            ],
            learnings: "Mirant-ho ara com a estudiant d'informàtica, separaria el codi de la base de dades de la interfície i de la lògica, faria servir sentències preparades en lloc de construir l'SQL amb cadenes (avui un nom de plat amb un apòstrof fa fallar la inserció), i faria del generador una funció pura perquè se'n poguessin provar les regles.",
        },
    },
];

export const isDev = process.env.NODE_ENV !== "production";

// The case study in the page's language: the Catalan fields replace the English ones
export const localizeStudy = (cs, lang) => (lang === "ca" && cs.ca ? { ...cs, ...cs.ca } : cs);
export const visibleCaseStudies = caseStudies.filter((c) => c.published || isDev);
export const getCaseStudy = (slug) => visibleCaseStudies.find((c) => c.slug === slug);
export default caseStudies;
