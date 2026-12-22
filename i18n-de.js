// German text for the language switch. Keys match the data-i18n attributes in index.html.
// The English text stays in index.html, so it is shown if JavaScript is off or a key is missing.
window.I18N_DE = Object.freeze({
  'skip': 'Zum Inhalt springen',
  'nav.about': 'Über mich',
  'nav.skills': 'Kenntnisse',
  'nav.education': 'Ausbildung',
  'nav.experience': 'Erfahrung',
  'nav.projects': 'Projekte',
  'nav.contact': 'Kontakt',
  'cv.small': 'Lebenslauf&nbsp;(PDF)',

  'hero.lede':
    'Ich entwickle LLM-Anwendungen mit Retrieval-Augmented Generation und die Datenpipelines dahinter, ' +
    'und ich messe, ob sie funktionieren. Aktuell arbeite ich mit Databricks und PySpark bei der Wilo SE, ' +
    'mit einem Hintergrund in Robotik und Sensorfusion.',
  'facts.look': '<span class="facts__k">Gesucht</span>Vollzeitstelle als AI Engineer / Data Scientist',
  'facts.loc': '<span class="facts__k">Wohnort</span>Dortmund &rarr; Rhein-Main (Feb. 2027)',
  'facts.degree': '<span class="facts__k">Abschluss</span>M.Sc. Automation &amp; Robotics, TU Dortmund',
  'facts.lang': '<span class="facts__k">Sprachen</span>Englisch C2 &middot; Deutsch B1 (telc), B2 in Vorbereitung',
  'btn.cv': 'Lebenslauf ansehen',
  'btn.mail': 'E-Mail schreiben',
  'now':
    '<span class="now-card__k">Aktuell</span>Werkstudentin, Programmierung &amp; Datenanalyse' +
    '<span class="now-card__org">Wilo SE &middot; Global R&amp;D</span>',

  'h.about': 'Über mich',
  'h.skills': 'Kenntnisse',
  'h.education': 'Ausbildung',
  'h.experience': 'Berufserfahrung',
  'h.projects': 'Projekte',
  'h.credentials': 'Veröffentlichungen &amp; Zertifikate',
  'h.contact': 'Kontakt',

  'about.p1':
    'Ich schließe meinen M.Sc. in Automation &amp; Robotics an der TU Dortmund ab und entwickle GenAI- und ' +
    'Machine-Learning-Systeme von Anfang bis Ende: Retrieval-Augmented Generation, agentische Workflows mit ' +
    'LangChain und LangGraph sowie die Datenpipelines, die sie versorgen.',
  'about.p2':
    'Bei der Wilo SE bin ich Werkstudentin für Programmierung und Datenanalyse und arbeite mit industriellen ' +
    'IoT-Pumpendaten: Ich analysiere und optimiere Databricks-Structured-Streaming-Pipelines, entwerfe eine ' +
    'automatisierte Fehlermeldungslogik für Betriebsdaten und untersuche die Laufzeit von PySpark-Workloads. ' +
    'Daneben baue ich eigene GenAI-Projekte und messe sie: Jedes RAG-Projekt hat Tests, einen festen ' +
    'Fragenkatalog und veröffentlichte Retrieval-Ergebnisse, auch dort, wo es an Grenzen stößt.',
  'about.p3':
    'Mein technisches Fundament liegt in der Robotik und in autonomen Systemen, von sonarbasiertem SLAM und ' +
    'LSTM-Odometrie unter Wasser bis zu Computer Vision in der Fertigung. Deshalb sind mir Systeme wichtig, ' +
    'die mit echten Daten zurechtkommen: verrauscht, ungeordnet und selten so, wie die Spezifikation es verspricht.',

  // In German mode the short-profile box switches to English, so both languages stay on the page.
  'about.short':
    '<p class="about__de-k" id="about-short">Short profile &middot; English</p>' +
    '<p lang="en">Master’s student in Automation &amp; Robotics at TU Dortmund and working student at Wilo SE ' +
    '(programming &amp; data analysis with Databricks and PySpark). Own projects on RAG systems and agentic AI. ' +
    'Looking for a full-time AI Engineer or Data Scientist role in Germany, ideally in the Rhein-Main region ' +
    '(moving in February 2027) or remote.</p>',

  'sk.ai': 'KI, ML &amp; GenAI',
  'sk.data': 'Daten &amp; Entwicklung',
  'sk.robotics': 'Robotik &amp; autonome Systeme',
  'sk.industrial': 'Elektronik &amp; Automatisierung',
  'sk.lang': 'Sprachen',
  'sk.langlist':
    '<li>Englisch (C2)</li><li>Deutsch (B1 zertifiziert, B2 in Vorbereitung)</li><li>Tamil (Muttersprache)</li>',

  'edu.tu.when': 'Okt. 2022 &ndash; heute',
  'edu.tu.school': 'TU Dortmund, Deutschland',
  'edu.psg.school': 'PSG College of Technology, Coimbatore, Indien',

  'job.wilo.when': 'Dez. 2025 &ndash; heute',
  'job.thesis.when': 'Nov. 2024 &ndash; Juni 2025',
  'job.ra.when': 'Juni 2024 &ndash; Mai 2025',
  'job.aatek.when': 'Dez. 2021 &ndash; Mai 2022',
  'job.wilo.title': 'Werkstudentin, Programmierung &amp; Datenanalyse',
  'job.thesis.title': 'Masterarbeit',
  'job.ra.title': 'Wissenschaftliche Hilfskraft',
  'job.aatek.title': 'Projektpraktikantin',

  'cr.pub': 'Veröffentlichungen',
  'cr.cert': 'Zertifikate',
  'cr.ref': 'Referenzen',
  'cr.ref.wilo':
    '<strong>Zwischenzeugnis</strong><span>Wilo SE, Global R&amp;D &middot; auf Anfrage erhältlich</span>',
  'cr.ref.when': 'Aug. 2026',

  'ct.big': 'Offen für Vollzeitstellen als AI Engineer oder Data Scientist.',
  'ct.text':
    'Ich suche eine Vollzeitstelle in Deutschland, bevorzugt im Rhein-Main-Gebiet (Darmstadt, Frankfurt), ' +
    'wohin ich im Februar 2027 ziehe, oder remote. Gern spreche ich über RAG-Systeme, Datenpipelines auf ' +
    'Databricks oder eines der Projekte oben.',
  'ct.loc.k': 'Wohnort',
  'ct.loc.v': 'Dortmund (Umzug ins Rhein-Main-Gebiet, Feb. 2027)',
  'ct.cv.k': 'Lebenslauf',
  'ct.cv.v': 'PDF herunterladen (Englisch)',
  'top': 'Nach oben',
});
