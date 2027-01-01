import React, { useState } from "react";
import { Calendar, Award, BookOpen, ExternalLink, Layers } from "lucide-react";
import "./css/root.css";
import "./css/education.css";

import Popup from "./PopupInterface.jsx";
import { clickable } from "./clickable.js";
import { useT } from "./i18n.js";

export default function Education() {
    const t = useT();


    // Modals / Popups States
    const [isSpanishBaccalaureatePopupOpen, setIsSpanishBaccalaureatePopupOpen] = useState(false);
    const [isInternationalBaccalaureatePopupOpen, setIsInternationalBaccalaureatePopupOpen] = useState(false);
    const [isSubjectSummaryUTOpen, setIsSubjectSummaryUTOpen] = useState(false);
    const [isSISPopupOpen, setIsSISPopupOpen] = useState(false);
    const [isChallengeQ2PopupOpen, setIsChallengeQ2PopupOpen] = useState(false);
    const [isDSAIPopupOpen, setIsDSAIPopupOpen] = useState(false);
    const [isProgrammingParadigmsPopupOpen, setIsProgrammingParadigmsPopupOpen] = useState(false);

    // Handlers
    const openSpanishBaccalaureatePopup = () => setIsSpanishBaccalaureatePopupOpen(true);
    const closeSpanishBaccalaureatePopup = () => setIsSpanishBaccalaureatePopupOpen(false);

    const openInternationalBaccalaureatePopup = () => setIsInternationalBaccalaureatePopupOpen(true);
    const closeInternationalBaccalaureatePopup = () => setIsInternationalBaccalaureatePopupOpen(false);

    const openSubjectSummaryUTPopup = () => setIsSubjectSummaryUTOpen(true);
    const closeSubjectSummaryUTPopup = () => setIsSubjectSummaryUTOpen(false);

    const openSISPopup = () => setIsSISPopupOpen(true);
    const closeSISPopup = () => setIsSISPopupOpen(false);

    const openChallengeQ2Popup = () => setIsChallengeQ2PopupOpen(true);
    const closeChallengeQ2Popup = () => setIsChallengeQ2PopupOpen(false);

    const openDSAIPopup = () => setIsDSAIPopupOpen(true);
    const closeDSAIPopup = () => setIsDSAIPopupOpen(false);

    const openProgrammingParadigmsPopup = () => setIsProgrammingParadigmsPopupOpen(true);
    const closeProgrammingParadigmsPopup = () => setIsProgrammingParadigmsPopupOpen(false);

    // Continguts dels Popups
    const spanishBaccalaureatePopupContent = (
        <div>
            <p>
                {t(
                    "The Spanish baccalaureate has several different branches. I studied the scientific/technological one. To do so, I studied the common subjects that all branches of the baccalaureate course: Catalan, Spanish, English, Philosophy, History of Catalonia and Spain, and Maths, and specific subjects: Physics and Chemistry.",
                    "El batxillerat té diverses modalitats. Jo vaig fer la científica i tecnològica: les matèries comunes a totes les modalitats (català, castellà, anglès, filosofia, història de Catalunya i d'Espanya, i matemàtiques) i les específiques, física i química."
                )}
            </p>
            <p>
                {t(
                    <>At the end of the baccalaureate, there are PAU exams. From the results on those exams, the mean of the baccalaureate and the grade in the <i>Treball de Recerca</i> (Extended Essay), you get a grade out of 14.</>,
                    <>En acabar el batxillerat hi ha les PAU. Amb els resultats d'aquestes proves, la mitjana del batxillerat i la nota del <i>treball de recerca</i>, s'obté una nota sobre 14.</>
                )}
            </p>
            <table className="table">
                <thead>
                    <tr>
                        <th>{t("Subject", "Matèria")}</th>
                        <th>{t("Grade", "Nota")}</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td>{t("Catalan", "Català")}</td><td>7.5/10</td></tr>
                    <tr><td>{t("Spanish", "Castellà")}</td><td>7/10</td></tr>
                    <tr><td>{t("English", "Anglès")}</td><td>9.5/10</td></tr>
                    <tr><td>{t("History of Catalonia and Spain", "Història de Catalunya i d'Espanya")}</td><td>8/10</td></tr>
                    <tr><td>{t("Mathematics", "Matemàtiques")}</td><td>9.5/10</td></tr>
                    <tr><td>{t("Physics", "Física")}</td><td>7/10</td></tr>
                    <tr><td>{t("Extended Essay", "Treball de recerca")}</td><td>8/10</td></tr>
                    <tr><td>{t("Baccalaureate average grade", "Mitjana del batxillerat")}</td><td>8.18/10</td></tr>
                    <tr><td><strong>{t("Final grade", "Nota final")}</strong></td><td><strong>11.528/14</strong></td></tr>
                </tbody>
            </table>
        </div>
    );

    const internationalBaccalaureatePopupContent = (
        <div>
            <p>
                {t(
                    "The IB program requires six subjects across different fields alongside the IB Core (CAS, ToK, and Extended Essay).",
                    "El programa del BI demana sis matèries de diferents àmbits, a més del tronc comú del BI (CAS, TdC i monografia)."
                )}
            </p>
            <table className="table">
                <thead>
                    <tr>
                        <th>{t("Subject", "Matèria")}</th>
                        <th>{t("Level", "Nivell")}</th>
                        <th>{t("Grade", "Nota")}</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td>{t("Catalan", "Català")}</td><td>A HL</td><td>5/7</td></tr>
                    <tr><td>{t("English", "Anglès")}</td><td>B SL</td><td>6/7</td></tr>
                    <tr><td>{t("Computer Science", "Informàtica")}</td><td>HL</td><td>7/7</td></tr>
                    <tr><td>{t("Mathematics", "Matemàtiques")}</td><td>AA HL</td><td>5/7</td></tr>
                    <tr><td>{t("Physics", "Física")}</td><td>HL</td><td>5/7</td></tr>
                    <tr><td>{t("Philosophy", "Filosofia")}</td><td>SL</td><td>5/7</td></tr>
                    <tr><td>{t("Core", "Tronc comú (Core)")}</td><td></td><td>1/3</td></tr>
                    <tr><td><strong>{t("Final grade", "Nota final")}</strong></td><td></td><td><strong>34/45</strong></td></tr>
                </tbody>
            </table>
        </div>
    );

    const UTsubjectSummary = (
        <div>
            <p>{t("Summary of all subjects in the TCS Bachelor Degree at University of Twente:", "Resum de totes les assignatures del grau en TCS a la Universitat de Twente (amb els noms oficials en anglès):")}</p>
            <table className="table">
                <thead>
                    <tr>
                        <th>{t("Subject", "Matèria")}</th>
                        <th>{t("Year", "Curs")}</th>
                        <th>{t("Credits", "Crèdits")}</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td>Pearls of Computer Science</td><td>1</td><td>11</td></tr>
                    <tr><td>Intro to Math + Calculus 1A</td><td>1</td><td>4</td></tr>
                    <tr><td>Software Systems</td><td>1</td><td>12</td></tr>
                    <tr><td>Calculus 1B for CS</td><td>1</td><td>3</td></tr>
                    <tr><td>Network Systems</td><td>1</td><td>12</td></tr>
                    <tr><td>Linear Algebra for CS</td><td>1</td><td>3</td></tr>
                    <tr><td>Data & Information</td><td>1</td><td>12</td></tr>
                    <tr><td>Probability Theory</td><td>1</td><td>3</td></tr>
                    <tr><td>Computer Architecture & Organisation</td><td>2</td><td>5</td></tr>
                    <tr><td>Operating Systems</td><td>2</td><td>6</td></tr>
                    <tr><td>IT & Law</td><td>2</td><td>1</td></tr>
                    <tr><td>Discrete Mathematics</td><td>2</td><td>3</td></tr>
                    <tr><td>Artificial Intelligence & Cyber Security</td><td>2</td><td>6</td></tr>
                    <tr><td>HCI Design and Evaluation</td><td>2</td><td>6</td></tr>
                    <tr><td>Statistical Techniques for CS/BIT</td><td>2</td><td>3</td></tr>
                    <tr><td>Algorithmic Discrete Mathematics</td><td>2</td><td>5</td></tr>
                    <tr><td>Languages & Machines</td><td>2</td><td>3.5</td></tr>
                    <tr><td>Algebra</td><td>2</td><td>3.5</td></tr>
                    <tr><td>Implementation Project on Graph Isomorphisms</td><td>2</td><td>3</td></tr>
                    <tr><td>Minor/Elective Modules</td><td>2/3</td><td>45</td></tr>
                    <tr><td>Design & Research Project Modules</td><td>3</td><td>30</td></tr>
                </tbody>
            </table>
        </div>
    );

    const sisPopupContent = (
        <ol>
            <li>{t("Conceptualize and represent the real world in digital geospatial data.", "Conceptualitzar i representar el món real en dades geoespacials digitals.")}</li>
            <li>{t("Identify and apply methods for the exploration, analysis, integration, synthesis, and presentation of spatial data in GIS.", "Identificar i aplicar mètodes per explorar, analitzar, integrar, sintetitzar i presentar dades espacials en un SIG.")}</li>
            <li>{t("Apply basic statistical methods to geographic data to gain insights.", "Aplicar mètodes estadístics bàsics a dades geogràfiques per treure'n conclusions.")}</li>
        </ol>
    );



    const challengeQ2Content = (
        <ol>
            <li>{t("Identify and bridge gaps in knowledge using challenge-based learning.", "Identificar i cobrir llacunes de coneixement amb l'aprenentatge basat en reptes.")}</li>
            <li>{t("Plan, execute, and reflect on the learning process.", "Planificar, executar i reflexionar sobre el procés d'aprenentatge.")}</li>
            <li>{t("Integrate knowledge into an actionable climate adaptation challenge.", "Integrar els coneixements en un repte aplicable d'adaptació al canvi climàtic.")}</li>
        </ol>
    );

    const DSAIPopupContent = (
        <ul>
            <li>{t("Understand CRISP-DM data analytics workflow.", "Entendre el procés d'anàlisi de dades CRISP-DM.")}</li>
            <li>{t("Scrape, cleanse, and ethically maintain data quality.", "Extreure i netejar dades, i mantenir-ne la qualitat de manera ètica.")}</li>
            <li>{t("Compare suitability of algorithms and ML models.", "Comparar quins algorismes i models d'aprenentatge automàtic són més adequats.")}</li>
            <li>{t("Familiarity with Hadoop and MapReduce distributed systems.", "Conèixer els sistemes distribuïts Hadoop i MapReduce.")}</li>
            <li>{t("Apply NLP fundamental algorithms and Neural Networks for image analysis.", "Aplicar els algorismes bàsics de PLN i xarxes neuronals per a l'anàlisi d'imatges.")}</li>
        </ul>
    );

    const programmingParadigmsPopupContent = (
        <ul>
            <li>{t("Master Functional (FP), Logic (LP), and Concurrent Programming (CP).", "Dominar la programació funcional, lògica i concurrent.")}</li>
            <li>{t("Write a compiler for a non-trivial imperative language with concurrency.", "Escriure un compilador per a un llenguatge imperatiu no trivial amb concurrència.")}</li>
            <li>{t("Understand parsing, code generation, lazy evaluation, and GPU parallelism.", "Entendre l'anàlisi sintàctica, la generació de codi, l'avaluació mandrosa i el paral·lelisme amb GPU.")}</li>
        </ul>
    );

    return (
        <div className="education-page">
            {/* Popups */}
            <Popup isOpen={isSpanishBaccalaureatePopupOpen} onRequestClose={closeSpanishBaccalaureatePopup} title={t("Spanish Baccalaureate", "Batxillerat")} content={spanishBaccalaureatePopupContent} />
            <Popup isOpen={isInternationalBaccalaureatePopupOpen} onRequestClose={closeInternationalBaccalaureatePopup} title={t("International Baccalaureate", "Batxillerat Internacional")} content={internationalBaccalaureatePopupContent} />
            <Popup isOpen={isSubjectSummaryUTOpen} onRequestClose={closeSubjectSummaryUTPopup} title={t("TCS - UT Subject Summary", "TCS - Resum d'assignatures de la UT")} content={UTsubjectSummary} />
            <Popup isOpen={isSISPopupOpen} onRequestClose={closeSISPopup} title="Spatial Information Science (SIS)" content={sisPopupContent} />
            <Popup isOpen={isChallengeQ2PopupOpen} onRequestClose={closeChallengeQ2Popup} title={t("Challenge Q2", "Repte Q2")} content={challengeQ2Content} />
            <Popup isOpen={isDSAIPopupOpen} onRequestClose={closeDSAIPopup} title="DS & AI: Seeing through the hype" content={DSAIPopupContent} />
            <Popup isOpen={isProgrammingParadigmsPopupOpen} onRequestClose={closeProgrammingParadigmsPopup} title="Programming Paradigms" content={programmingParadigmsPopupContent} />

            <header className="education-header">
                <h1>{t("Education", "Estudis")}</h1>
                <p className="sub-header">{t("Academic background, majors, electives, and certifications.", "Formació acadèmica, especialitats, optatives i certificats.")}</p>
            </header>

            <section className="education-card">
                <div className="card-header">
                    <div className="institution-info">
                        <div>
                            <h2>TU Delft</h2>
                            <p className="degree-title">{t("Master's Degree in Computer Science (CS)", "Màster en Informàtica (CS)")}</p>
                        </div>
                    </div>
                    <div className="date-badge">
                        <Calendar size={14} /> {t("Sept 2026 – Jul 2028", "Set. 2026 – jul. 2028")}
                    </div>
                </div>

                <div className="card-body">
                    <div className="details-container">
                        <h3>{t("Programme Overview", "El programa")}</h3>
                        <p>
                            {t(
                                <>Two-year MSc in Computer Science, combining core courses in software architecture, machine learning, computer graphics and data management with two specialisation themes:{" "}<strong>Machine Learning Applications Engineering</strong> and <strong>Software Engineering</strong>.</>,
                                <>Màster de dos anys en Informàtica, que combina assignatures troncals d'arquitectura de programari, aprenentatge automàtic, gràfics per ordinador i gestió de dades amb dues especialitzacions:{" "}<strong>Machine Learning Applications Engineering</strong> i <strong>Software Engineering</strong>.</>
                            )}
                        </p>

                        <div className="summary-pills">
                            <div className="pill"><Layers size={16} /> {t("Duration:", "Durada:")} <strong>{t("2 Years", "2 anys")}</strong></div>
                            <div className="pill"><BookOpen size={16} /> {t("Credits:", "Crèdits:")} <strong>120 ECTS</strong></div>
                        </div>
                    </div>
                </div>

                <div className="sub-section">
                    <h3>{t("Core Courses", "Assignatures troncals")}</h3>
                    <div className="grid-cards">
                        <div className="info-box">
                            <h4>Software Architecture</h4>
                            <p className="box-type">{t("Core · Compulsory", "Troncal · Obligatòria")}</p>
                            <p className="box-desc">{t("Designing, modelling and evaluating the architecture of large software systems, with lab work on real open-source projects.", "Dissenyar, modelar i evaluar l'arquitectura de grans sistemes de programari, amb pràctiques sobre projectes reals de codi obert.")}</p>
                        </div>
                        <div className="info-box">
                            <h4>Responsible Computer Science</h4>
                            <p className="box-type">{t("Core · Compulsory", "Troncal · Obligatòria")}</p>
                            <p className="box-desc">{t("Ethical and sustainable practice in computing: privacy, fairness, inclusivity and accountability.", "Pràctica ètica i sostenible en informàtica: privacitat, equitat, inclusió i rendició de comptes.")}</p>
                        </div>
                        <div className="info-box">
                            <h4>Machine and Deep Learning</h4>
                            <p className="box-type">{t("Core · Chosen", "Troncal · Escollida")}</p>
                            <p className="box-desc">{t("Supervised learning, model selection and deep architectures such as CNNs, RNNs and Transformers, and how to design ML experiments.", "Aprenentatge supervisat, selecció de models i arquitectures profundes com CNN, RNN i Transformers, i com dissenyar experiments d'aprenentatge automàtic.")}</p>
                        </div>
                        <div className="info-box">
                            <h4>3D Computer Graphics and Animation</h4>
                            <p className="box-type">{t("Core · Chosen", "Troncal · Escollida")}</p>
                            <p className="box-desc">{t("Algorithms for synthesising images, 3D objects and motion, as used in games, film and simulation.", "Algorismes per generar imatges, objectes 3D i moviment, com els que es fan servir en videojocs, cinema i simulació.")}</p>
                        </div>
                        <div className="info-box">
                            <h4>Web-Scale Data Management</h4>
                            <p className="box-type">{t("Core · Chosen", "Troncal · Escollida")}</p>
                            <p className="box-desc">{t("Distributed storage, from early systems to modern NoSQL databases, their trade-offs, and transactions at scale.", "Emmagatzematge distribuït, dels primers sistemes a les bases de dades NoSQL modernes, els seus compromisos i les transaccions a gran escala.")}</p>
                        </div>
                    </div>
                </div>

                <div className="sub-section">
                    <h3>{t("Specialisation Themes", "Especialitzacions")}</h3>
                    <div className="grid-cards">
                        <div className="info-box">
                            <h4>Machine Learning Applications Engineering</h4>
                            <p className="box-type">{t("Theme · 15 ECTS", "Especialització · 15 ECTS")}</p>
                            <p className="box-desc">{t("From classical machine learning to its applications in conversational AI and software engineering.", "De l'aprenentatge automàtic clàssic a les seves aplicacions en IA conversacional i enginyeria del programari.")}</p>
                            <ul className="theme-courses">
                                <li>Elements of Statistical Learning</li>
                                <li>Conversational Agents</li>
                                <li>Machine Learning for Software Engineering</li>
                            </ul>
                        </div>
                        <div className="info-box">
                            <h4>Software Engineering</h4>
                            <p className="box-type">{t("Theme · 15 ECTS", "Especialització · 15 ECTS")}</p>
                            <p className="box-desc">{t("Building and maintaining complex software systems, and automating key parts of how software is developed.", "Construir i mantenir sistemes de programari complexos, i automatitzar parts clau de com es desenvolupa el programari.")}</p>
                            <ul className="theme-courses">
                                <li>Development and Operation of Distributed Applications</li>
                                <li>Sustainable Software Engineering</li>
                                <li>Automated Software Testing</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- SECCIÓ 1: UNIVERSITY OF TWENTE --- */}
            <section className="education-card">
                <div className="card-header">
                    <div className="institution-info">
                        <div>
                            <h2>{t("University of Twente", "Universitat de Twente")}</h2>
                            <p className="degree-title">{t("Bachelor's Degree in Technical Computer Science (TCS)", "Grau en Informàtica (Technical Computer Science, TCS)")}</p>
                        </div>
                    </div>
                    <div className="date-badge">
                        <Calendar size={14} /> {t("Sept 2022 – Jan 2026", "Set. 2022 – gen. 2026")}
                    </div>
                </div>

                <div className="card-body">
                    <div className="details-container">
                        <h3>{t("Major Overview", "El grau")}</h3>
                        <p>
                            {t(
                                "Focused on software engineering, computer science fundamentals, algorithmics, distributed networks, web engineering, and cyber security.",
                                "Centrat en enginyeria del programari, fonaments d'informàtica, algorísmia, xarxes distribuïdes, enginyeria web i ciberseguretat."
                            )}
                        </p>

                        <div className="summary-pills">
                            <div className="pill"><Award size={16} /> {t("Grade:", "Nota:")} <strong>7.54/10</strong></div>
                            <div className="pill"><Layers size={16} /> {t("Duration:", "Durada:")} <strong>{t("3.5 Years", "3,5 anys")}</strong></div>
                            <div className="pill"><BookOpen size={16} /> {t("Credits:", "Crèdits:")} <strong>160 ECTS</strong></div>
                        </div>

                        <button className="btn-inline" onClick={openSubjectSummaryUTPopup}>
                            {t("View complete subject summary", "Veure el resum complet d'assignatures")}
                        </button>
                    </div>
                </div>

                {/* Minors & Electives Sub-Grid */}
                <div className="sub-section">
                    <h3>{t("Minors & Electives", "Minors i optatives")}</h3>
                    <div className="grid-cards">
                        
                        <div className="info-box">
                            <h4>Adapting to Climate Change with Spatial Engineering</h4>
                            <p className="box-type">{t("Minor", "Minor")}</p>
                            <p className="box-desc">{t("Offered by Master Spatial Engineering. I took the Spatial Information Science module, followed by the Q2 challenge.", "L'ofereix el màster en Spatial Engineering. Vaig fer el mòdul de Spatial Information Science i després el repte del Q2.")}</p>
                            <div className="badge-group">
                                <span {...clickable(openSISPopup)}>{t("SIS Module", "Mòdul SIS")}</span>
                                <span {...clickable(openChallengeQ2Popup)}>{t("Challenge Q2", "Repte Q2")}</span>
                            </div>
                        </div>

                        <div className="info-box" {...clickable(openDSAIPopup)}>
                            <h4>Data Science & AI: Seeing through the hype</h4>
                            <p className="box-type">{t("Elective", "Optativa")}</p>
                            <p className="box-desc">{t("Fundamentals & critical analysis of machine learning, NLP, and distributed big data.", "Fonaments i anàlisi crítica de l'aprenentatge automàtic, el PLN i les dades massives distribuïdes.")}</p>
                            <span className="card-cta">{t("Read details", "Veure els detalls")}</span>
                        </div>

                        <div className="info-box" {...clickable(openProgrammingParadigmsPopup)}>
                            <h4>Programming Paradigms</h4>
                            <p className="box-type">{t("Elective / Minor", "Optativa / Minor")}</p>
                            <p className="box-desc">{t("Functional programming, concurrency, GPU parallelism, and compiler development.", "Programació funcional, concurrència, paral·lelisme amb GPU i desenvolupament de compiladors.")}</p>
                            <span className="card-cta">{t("Read details", "Veure els detalls")}</span>
                        </div>

                    </div>
                </div>

                {/* Graduation Projects */}
                <div className="sub-section">
                    <h3>{t("Graduation Projects", "Projectes de final de grau")}</h3>
                    <div className="grid-cards">
                        
                        <div className="project-box">
                            <h4>{t("Design Project (Team of 5)", "Projecte de disseny (equip de 5)")}</h4>
                            <p>{t(
                                <>Developed a computer vision application for real-time LEGO brick recognition from video streams to generate <code>.bsx</code> files and assist in manufacturing accuracy.</>,
                                <>Vam desenvolupar una aplicació de visió per computador que reconeix peces de LEGO en temps real a partir de vídeo per generar fitxers <code>.bsx</code> i ajudar a la precisió en la fabricació.</>
                            )}</p>
                        </div>

                        <a className="project-box" href="https://purl.utwente.nl/essays/109398" target="_blank" rel="noopener noreferrer">
                            <h4>{t("Research Project (Thesis)", "Projecte de recerca (TFG)")}</h4>
                            <p>{t("Created a strongly-typed imperative programming language with ANTLR4, C++, and LLVM.", "Vaig crear un llenguatge de programació imperatiu amb tipatge fort amb ANTLR4, C++ i LLVM.")}</p>
                            <span className="paper-link">{t("Read research paper", "Llegir l'article de recerca")} <ExternalLink size={16} /></span>
                        </a>

                    </div>
                </div>
            </section>

            {/* --- SECCIÓ 2: AULA ESCOLA EUROPEA --- */}
            <section className="education-card">
                <div className="card-header">
                    <div className="institution-info">
                        <div>
                            <h2>Aula Escola Europea</h2>
                            <p className="degree-title">{t("High School & International Baccalaureate", "Secundària i Batxillerat Internacional")}</p>
                        </div>
                    </div>
                    <div className="date-badge">
                        <Calendar size={14} /> 2015 – 2022
                    </div>
                </div>

                <div className="card-body">
                    <div className="details-container full-width">
                        <p>{t("Completed the Spanish and the International Baccalaureate in parallel.", "Vaig fer el batxillerat i el Batxillerat Internacional alhora.")}</p>
                        <p>{t("Languages: Catalan and Spanish (native), English (fluent), French (B2).", "Idiomes: català i castellà (nadiua), anglès (fluid), francès (B2).")}</p>
                    </div>
                </div>

                <div className="overview-row">
                    <div className="overview-card" {...clickable(openSpanishBaccalaureatePopup)}>
                        <h4>{t("Spanish National Baccalaureate", "Batxillerat")}</h4>
                        <p>{t("Grade:", "Nota:")} <strong>8.18/10</strong> (PAU: 11.528/14)</p>
                        <span className="card-cta">{t("View grade breakdown", "Veure les notes")}</span>
                    </div>

                    <div className="overview-card" {...clickable(openInternationalBaccalaureatePopup)}>
                        <h4>{t("International Baccalaureate (IB)", "Batxillerat Internacional (BI)")}</h4>
                        <p>{t("Grade:", "Nota:")} <strong>34/45</strong></p>
                        <span className="card-cta">{t("View grade breakdown", "Veure les notes")}</span>
                    </div>
                </div>
            </section>
        </div>
    );
}