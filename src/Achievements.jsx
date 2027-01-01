import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ExternalLink, Calendar, Compass } from "lucide-react";
import { BlockMath, InlineMath } from "./Math.jsx";

import Popup from "./PopupInterface.jsx";
import { clickable } from "./clickable.js";
import { useT } from "./i18n.js";


import "./css/achievements.css";

import diagram from "./assets/images/theoretical-diagram.png";

import diploma from "./assets/images/Diploma_Mireia.png";

export default function Achievements() {
    const navigate = useNavigate();
    const t = useT();

    // Estat únic per controlar quin popup està actiu
    const [activePopup, setActivePopup] = useState(null);
    const closePopup = () => setActivePopup(null);

    // Contingut del Popup: First Summer (MonNatura)
    const firstSummerJicContent = (
        <div>
            <p>
                {t("I was one of 12 candidates selected to participate in the program: 'Looking from the Sky: How Does Climate Change Affect Our Forests?'. The program lasted two weeks. We attended theoretical lessons by researchers at 'Universitat de Lleida' and conducted field analysis in mountain forests to answer two main research questions:", "Vaig ser una de les 12 persones seleccionades per participar al programa «Mirant des del cel: com afecta el canvi climàtic els nostres boscos?». Va durar dues setmanes. Vam assistir a classes teòriques d'investigadors de la Universitat de Lleida i vam fer anàlisis de camp en boscos de muntanya per respondre dues preguntes de recerca:")}
            </p>
            <ol>
                <li>{t("How can climate change affect mountain forests?", "Com pot afectar el canvi climàtic els boscos de muntanya?")}</li>
                <li>{t("After a disturbance, some trees survive: How does the disturbance affect the resilience of these trees to climate change?", "Després d'una pertorbació, alguns arbres sobreviuen: com afecta la pertorbació la resiliència d'aquests arbres al canvi climàtic?")}</li>
            </ol>
            <p>
                {t("Following the program, I wrote a systematic review supervised by a Lleida researcher on the factors altering urban tree carbon storage and pollution effects on tree growth.", "Després del programa vaig escriure una revisió sistemàtica, supervisada per un investigador de Lleida, sobre els factors que alteren l'emmagatzematge de carboni dels arbres urbans i els efectes de la contaminació en el seu creixement.")}
            </p>
            <a 
                className="paper-link" 
                href="https://drive.google.com/file/d/1_YvJ4za5SmY7GrqMH3CNjQNX1AtdQxy1/view?usp=sharing" 
                target="_blank" 
                rel="noopener noreferrer"
            >
                {t("Read scientific article", "Llegir l'article científic")} <ExternalLink size={16} />
            </a>
        </div>
    );

    // Contingut del Popup: Second Summer (ESSYI)
    const secondSummerJicContent = (
        <div>
            <p>
                {t("For the second summer, 'La Pedrera' Foundation reserved places in national and international research centers based on scientific article evaluations.", "Per al segon estiu, la Fundació La Pedrera reservava places en centres de recerca nacionals i internacionals segons l'avaluació dels articles científics.")}
            </p>
            <p>
                {t(
                    <>I was selected for the <a href="http://essyi.hws.edu/" target="_blank" rel="noopener noreferrer">Environmental Studies Summer Youth Institute (ESSYI)</a> in Geneva, NY, USA (July 10 – July 23, 2022).</>,
                    <>Em van seleccionar per a l'<a href="http://essyi.hws.edu/" target="_blank" rel="noopener noreferrer">Environmental Studies Summer Youth Institute (ESSYI)</a> a Geneva, Nova York, Estats Units (del 10 al 23 de juliol de 2022).</>
                )}
            </p>
            <p>
                {t("During the first week, we attended lectures and academic workshops. In the second week, our team designed a sustainable eco-lodge, modeling energy consumption, waste management, site location, local activities, and financial budgeting.", "La primera setmana vam assistir a classes i tallers acadèmics. La segona, el nostre equip va dissenyar un allotjament ecològic sostenible, modelant el consum d'energia, la gestió de residus, la ubicació, les activitats locals i el pressupost.")}
            </p>
        </div>
    );

    // Contingut del Popup: Third Summer (Oxford)
    const thirdSummerJicContent = (
        <div>
            <p>
                {t(
                    <>In my third summer, I attended the course <i>'Artificial Intelligence and Machine Learning: Theory and Practice'</i> at <a href="https://www.lmh.ox.ac.uk/prospective-students/lmh-summer-programmes" target="_blank" rel="noopener noreferrer">Lady Margaret Hall College</a>, University of Oxford.</>,
                    <>El tercer estiu vaig fer el curs <i>«Artificial Intelligence and Machine Learning: Theory and Practice»</i> al <a href="https://www.lmh.ox.ac.uk/prospective-students/lmh-summer-programmes" target="_blank" rel="noopener noreferrer">Lady Margaret Hall College</a> de la Universitat d'Oxford.</>
                )}
            </p>
            <p>
                {t("This 3-week program combined morning lectures, afternoon seminars, and tutorial defense sessions. We completed three key assignments:", "Aquest programa de 3 setmanes combinava classes al matí, seminaris a la tarda i sessions de defensa amb tutors. Vam fer tres treballs principals:")}
            </p>
            <ol>
                <li>
                    {t(
                        <><strong>Linear Regression:</strong> Predicted bicycle traffic across Seattle's Fremont Bridge based on historical weather, seasonality, and environmental factors.</>,
                        <><strong>Regressió lineal:</strong> predir el trànsit de bicicletes pel pont Fremont de Seattle a partir de l'historial del temps, l'estacionalitat i factors ambientals.</>
                    )}
                </li>
                <li>
                    {t(
                        <><strong>Neural Networks:</strong> Implemented deep learning models to predict housing prices using spatial and architectural feature sets.</>,
                        <><strong>Xarxes neuronals:</strong> models d'aprenentatge profund per predir el preu dels habitatges a partir de característiques espacials i arquitectòniques.</>
                    )}
                </li>
                <li>
                    {t(
                        <><strong>Convolutional Neural Networks:</strong> Trained CNNs and fine-tuned pre-trained ResNet18 models on the CIFAR-10 dataset, comparing execution time, accuracy, and loss metrics.</>,
                        <><strong>Xarxes neuronals convolucionals:</strong> entrenar CNN i ajustar models ResNet18 preentrenats amb el conjunt de dades CIFAR-10, comparant el temps d'execució, la precisió i la pèrdua.</>
                    )}
                </li>
            </ol>
        </div>
    );

    // Contingut del Popup: Fisidabo
    const fisidaboPopupContent = (
        <div>
            <h3>{t("Theoretical Diagram", "Diagrama teòric")}</h3>
            <div className="popup-image-container">
                <img src={diagram} alt={t("Diavolo experiment theoretical diagram", "Diagrama teòric de l'experiment al Diavolo")} width="80%" />
            </div>

            <h3>{t("Description of the Experiment", "Descripció de l'experiment")}</h3>
            <p>
                {t(
                    <>To measure how the degree of inclination of a Diavolo chair affects its rotational velocity, we attached a lightweight sensor box to one of the chairs. Inside, a force sensor recorded tension from a known mass, while a mobile video camera tracked an inclinometer. We measured the initial radius (<InlineMath math="r" />) to the central axis and recorded full trajectory dynamics during motion.</>,
                    <>Per mesurar com afecta la inclinació d'una cadira del Diavolo a la seva velocitat de rotació, vam fixar una caixa lleugera amb sensors a una de les cadires. A dins, un sensor de força registrava la tensió d'una massa coneguda, mentre una càmera de mòbil enregistrava un inclinòmetre. Vam mesurar el radi inicial (<InlineMath math="r" />) fins a l'eix central i vam registrar tota la dinàmica de la trajectòria durant el moviment.</>
                )}
            </p>

            <h3>{t("Physical Concept & Equations", "Concepte físic i equacions")}</h3>
            <p>
                {t("By applying Thales's theorem to proportional mass-tension dynamics, the relationship between chair and box mass/tension simplifies to:", "Aplicant el teorema de Tales a la proporció entre massa i tensió, la relació entre la massa i la tensió de la cadira i de la caixa se simplifica així:")}
            </p>
            <BlockMath math="\frac{T_1 \cos\theta}{m_1 g} = \frac{T_2 \cos\theta}{m_2 g} \implies \frac{T_1}{m_1} = \frac{T_2}{m_2}" />

            <ul>
                <li>{t("Distance equation:", "Equació de la distància:")} <InlineMath math="d = L \sin \theta + r" /></li>
                <li>{t("Force components:", "Components de la força:")}
                    <ul>
                        <li><InlineMath math="T \cos{\theta} = m g" /></li>
                        <li><InlineMath math="T \sin{\theta} = \frac{mv^2}{d}" /></li>
                    </ul>
                </li>
                <li>{t("Velocity derivation:", "Velocitat:")} <InlineMath math="v = \sqrt{\frac{(L \sin \theta + r)T \sin \theta}{m}}" /></li>
            </ul>
        </div>
    );

    // Contingut del Popup: Diploma OIFem
    const diplomaPopupContent = (
        <div className="popup-image-container">
            <img src={diploma} alt={t("OIFem 2021 Finalist Diploma", "Diploma de finalista de l'OIFem 2021")} width="90%" />
        </div>
    );

    return (
        <div className="achievements-page">
            {/* Popup Únic */}
            <Popup
                isOpen={!!activePopup}
                onRequestClose={closePopup}
                title={
                    activePopup === "first" ? "MonNatura Pirineus" :
                    activePopup === "second" ? "ESSYI - Geneva, NY" :
                    activePopup === "third" ? t("LMH Summer Programme - Oxford", "Programa d'estiu LMH - Oxford") :
                    activePopup === "fisidabo" ? t("Fisidabo Hypatia Experiment", "Experiment Fisidabo Hypatia") :
                    activePopup === "diploma" ? t("OIFem 2021 Diploma", "Diploma OIFem 2021") : ""
                }
                content={
                    activePopup === "first" ? firstSummerJicContent :
                    activePopup === "second" ? secondSummerJicContent :
                    activePopup === "third" ? thirdSummerJicContent :
                    activePopup === "fisidabo" ? fisidaboPopupContent :
                    activePopup === "diploma" ? diplomaPopupContent : null
                }
            />

            <header className="achievements-header">
                <h1>{t("Achievements & Research", "Assoliments i recerca")}</h1>
                <p className="sub-header">{t("Scientific research programs, competitions, and physics experiments.", "Programes de recerca científica, competicions i experiments de física.")}</p>
            </header>

            {/* --- SECCIÓ 1: YOUTH AND SCIENCE --- */}
            <section className="achievement-card">
                <div className="card-header">
                    <div className="title-group">
                        <div>
                            <h2>{t("Youth and Science (Joves i Ciència)", "Joves i Ciència")}</h2>
                            <p className="subtitle">{t("La Pedrera Foundation • 3-Year Research Program", "Fundació La Pedrera • Programa de recerca de 3 anys")}</p>
                        </div>
                    </div>
                    <span className="year-badge"><Calendar size={14} aria-hidden="true" /> 2021 – 2023</span>
                </div>

                <p className="description-text">
                    {t(
                        <>A three-year programme by <a href="https://www.fundaciocatalunya-lapedrera.com/en/youth-and-science" target="_blank" rel="noopener noreferrer">La Pedrera Foundation</a> that introduces selected secondary-school students to scientific research, with one summer each at a regional, a national and an international research centre.</>,
                        <>Un programa de tres anys de la <a href="https://www.fundaciocatalunya-lapedrera.com/en/youth-and-science" target="_blank" rel="noopener noreferrer">Fundació La Pedrera</a> que introdueix estudiants de secundària seleccionats a la recerca científica, amb un estiu en un centre de recerca regional, un de nacional i un d'internacional.</>
                    )}
                </p>

                <div className="overview-cards-grid">
                    
                    {/* Estiu 1 */}
                    <div className="overview-item" {...clickable(() => setActivePopup("first"))}>
                        <div className="item-header">
                            <h3>MonNatura Pirineus</h3>
                            <span className="badge">{t("1st Summer (2021)", "1r estiu (2021)")}</span>
                        </div>
                        <p className="item-location"><Compass size={14} /> {t("Catalan Pyrenees, Spain", "Pirineu català")}</p>
                        <p className="item-desc">{t("Selected as 1 of 12 candidates to study climate change impacts on mountain forest resilience.", "Una de les 12 persones seleccionades per estudiar l'impacte del canvi climàtic en la resiliència dels boscos de muntanya.")}</p>
                        <span className="btn-read-more">{t("Read details", "Veure els detalls")}</span>
                    </div>

                    {/* Estiu 2 */}
                    <div className="overview-item" {...clickable(() => setActivePopup("second"))}>
                        <div className="item-header">
                            <h3>ESSYI Institute</h3>
                            <span className="badge">{t("2nd Summer (2022)", "2n estiu (2022)")}</span>
                        </div>
                        <p className="item-location"><Compass size={14} /> {t("Geneva, NY, USA", "Geneva, Nova York, Estats Units")}</p>
                        <p className="item-desc">{t("Interdisciplinary environmental science program focusing on sustainability models and eco-lodge engineering.", "Programa interdisciplinari de ciències ambientals centrat en models de sostenibilitat i el disseny d'un allotjament ecològic.")}</p>
                        <span className="btn-read-more">{t("Read details", "Veure els detalls")}</span>
                    </div>

                    {/* Estiu 3 */}
                    <div className="overview-item" {...clickable(() => setActivePopup("third"))}>
                        <div className="item-header">
                            <h3>LMH Oxford</h3>
                            <span className="badge">{t("3rd Summer (2023)", "3r estiu (2023)")}</span>
                        </div>
                        <p className="item-location"><Compass size={14} /> {t("Oxford, United Kingdom", "Oxford, Regne Unit")}</p>
                        <p className="item-desc">{t("Intensive 3-week course on AI & Machine Learning theory, neural networks, and computer vision (ResNet18).", "Curs intensiu de 3 setmanes de teoria d'IA i aprenentatge automàtic, xarxes neuronals i visió per computador (ResNet18).")}</p>
                        <span className="btn-read-more">{t("Read details", "Veure els detalls")}</span>
                    </div>

                </div>
            </section>

            {/* --- SECCIÓ 2: OIFEM --- */}
            <section className="achievement-card">
                <div className="card-header">
                    <div className="title-group">
                        <div>
                            <h2>OIFem (Olimpíada Informàtica Femenina)</h2>
                            <p className="subtitle">{t("Competitive Programming Olympiad", "Olimpíada de programació competitiva")}</p>
                        </div>
                    </div>
                    <span className="year-badge"><Calendar size={14} aria-hidden="true" /> 2021</span>
                </div>

                <p className="description-text">
                    {t(
                        <>Participated in the inaugural edition of the <a href="https://oifem.es/" target="_blank" rel="noopener noreferrer">Women's Spanish Informatics Olympiad</a>. Successfully qualified in the top 15 candidates nationally during the classification round to advance to the national finals.</>,
                        <>Vaig participar a la primera edició de l'<a href="https://oifem.es/" target="_blank" rel="noopener noreferrer">Olimpíada Informàtica Femenina</a>. A la ronda classificatòria vaig quedar entre les 15 primeres d'Espanya i vaig passar a la final.</>
                    )}
                </p>
                <button className="btn-secondary-action" onClick={() => setActivePopup("diploma")}>
                    {t("View finalist diploma", "Veure el diploma de finalista")}
                </button>
                
            </section>

            {/* --- SECCIÓ 3: FISIDABO --- */}
            <section className="achievement-card">
                <div className="card-header">
                    <div className="title-group">
                        <div>
                            <h2>Fisidabo Hypatia</h2>
                            <p className="subtitle">{t("Applied Physics Experiment at Tibidabo Amusement Park", "Experiment de física aplicada al Parc d'Atraccions Tibidabo")}</p>
                        </div>
                    </div>
                    <span className="year-badge"><Calendar size={14} aria-hidden="true" /> 2022</span>
                </div>

                <p className="description-text">
                    {t(
                        <>Selected by Universitat Politècnica de Catalunya (UPC), through its <a href="https://fisidabo.upc.edu/ca" target="_blank" rel="noopener noreferrer">Fisidabo</a> programme, to conduct a real-world physics experiment on the <i>Diavolo</i> rotational attraction to analyze circular motion, conical pendulum tension, and inclination dynamics.</>,
                        <>Seleccionada per la Universitat Politècnica de Catalunya (UPC), amb el seu programa <a href="https://fisidabo.upc.edu/ca" target="_blank" rel="noopener noreferrer">Fisidabo</a>, per fer un experiment de física real a l'atracció giratòria <i>Diavolo</i> i analitzar el moviment circular, la tensió d'un pèndol cònic i la dinàmica de la inclinació.</>
                    )}
                </p>

                <button className="btn-secondary-action" onClick={() => setActivePopup("fisidabo")}>
                    {t("Read experiment details", "Veure els detalls de l'experiment")}
                </button>
            </section>
        </div>
    );
}