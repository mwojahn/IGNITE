/**
 * Introductions of the teams, shown under each team heading on the Community page (/subscribe).
 * Keyed by team id as in openTeams; the board has none. Blocks appear in order: a heading is a subheading inside the
 * team's section, a paragraph is body text.
 */
export interface IntroBlock {
  type: 'heading' | 'paragraph'
  text: string
}

export const paragraph = (text: string): IntroBlock => ({ type: 'paragraph', text })
export const heading = (text: string): IntroBlock => ({ type: 'heading', text })

export const teamIntros: Readonly<Record<string, readonly IntroBlock[]>> = {
  'ignite-relations': [
    paragraph(
      'Wir bringen IGNITE mit der Startup- und Unternehmenswelt zusammen! Unser Team baut Partnerschaften mit Startups, Unternehmen und Gründungsinitiativen auf, stärkt unser Alumni-Netzwerk und schafft neue Möglichkeiten für Austausch und Zusammenarbeit.',
    ),
    paragraph(
      'Ob Startup-Visits, gemeinsame Projekte oder innovative Kooperationsformate - wir bringen unsere Mitglieder mit Gründern und Unternehmen in Kontakt, ermöglichen praxisnahe Einblicke und schaffen Raum, um eigene Ideen einzubringen.',
    ),
    paragraph(
      'Unser Ziel ist es, langfristige Partnerschaften aufzubauen, aus denen konkrete Projekte, wertvolle Kontakte und neue Möglichkeiten für unsere Mitglieder und Partner entstehen.',
    ),
  ],
  'ignite-marketing': [
    paragraph(
      'Du möchtest Spaß, Kreativität und deinen eigenen Flair für Social Media vereinen? Dann bist du bei uns genau richtig!',
    ),
    paragraph(
      'Wir kümmern uns von TikTok über Instagram bis hin zur Eventdokumentation um alles, was mit der Außendarstellung und Repräsentation von IGNITE zu tun hat. Dabei hat jedes Teammitglied seine eigenen Aufgaben und Interessen, aber niemand ist auf sich allein gestellt. Wir planen Content gemeinsam, brainstormen neue Ideen, probieren verschiedene Formate aus und unterstützen uns gegenseitig – auch bei Aufgaben, die über das klassische Marketing hinausgehen.',
    ),
    paragraph(
      'Das Besondere am Marketing? Es gibt kaum Grenzen und niemand schreibt dir vor, wie deine Ideen aussehen müssen. Du kannst dich ausprobieren, eigene Projekte umsetzen und deiner Kreativität freien Lauf lassen. Ob spontane Content-Idee, aufwendiges Video oder ein neues Format für unsere Social-Media-Kanäle – wir freuen uns über alles, was IGNITE nach außen lebendig macht.',
    ),
  ],
  'ignite-hr': [
    paragraph(
      'Wir sind Freya und Emma, das HR-Team von IGNITE! Wir studieren beide IBAE im 5. Semester und nebenbei Psychologie. Bei IGNITE sind wir seit Anfang an mit dabei.',
    ),
    paragraph(
      'Zu unseren Hauptaufgaben zählt es unter anderem Bewerbungsgespräche zu führen. Wenn du dich bei uns bewirbst, sind wir deine ersten Ansprechpartner. Wir begleiten dich durch den Bewerbungsprozess und freuen uns immer sehr darüber neue potenzielle Mitglieder kennenzulernen.',
    ),
    paragraph(
      'Uns liegt am Herzen, dass sich alle im Team wohlfühlen, deshalb organisieren wir gemeinsam mit Marie regelmäßig Teambuilding-Events und haben jederzeit ein offenes Ohr für alle eure Anliegen.',
    ),
    paragraph('Ganz viel Liebe HR <3'),
  ],
  'ignite-finance-legal': [
    paragraph(
      'Wir, Cornelis und Jasmin, sind das Finance- & Legal-Team von IGNITE. Cornelis übernimmt Finance, Jasmin kümmert sich um Legal.',
    ),
    heading('Cornelis – Finance'),
    paragraph(
      '22, studiert IBAE an der Leuphana mit Minor Digital Business. Unternehmerisch hat er schon einiges gemacht – sein erstes Venture wurde erfolgreich verkauft. Jetzt freut er sich weiterhin, Verantwortung im Bereich Finance zu übernehmen.',
    ),
    heading('Jasmin – Legal'),
    paragraph(
      '19, studiert IBAE an der Leuphana mit Minor Wirtschaftsrecht. Sie fasziniert das Zusammenspiel aus Finance und Legal. Vor allem freut sie sich bei IGNITE, die Vereinsgründung aktiv mitzugestalten und ihr Wissen in Legal und Finance kontinuierlich zu verbessern.',
    ),
    heading('Was macht Finance?'),
    paragraph(
      'Finance kümmert sich um die operativen finanziellen Prozesse und Abläufe rund um IGNITE – von der Planung bis zur Abrechnung. Dazu kommt das Thema Sponsoring: Wir holen die Partner an Bord, die unsere Projekte möglich machen.',
    ),
    heading('Was macht Legal?'),
    paragraph(
      'Legal steht aktuell voll im Thema Vereinsgründung und allen rechtlichen Fragen für IGNITE 2027 – Verträge, Satzung und Co.',
    ),
    heading('Warum du bei uns richtig bist'),
    paragraph(
      "Ganz ehrlich: Ohne Finance kein Event. Wir sind der Bereich, der Dinge möglich macht – jedes Projekt und jedes Event steht und fällt mit finanzieller Klarheit. Genau das macht's so spannend. Und das Beste: Wir bauen gerade ein komplett neues Team auf und haben richtig Bock darauf.",
    ),
    paragraph(
      'Bei uns lernst du extrem viel – Verantwortung, Teamführung, Projektmanagement, saubere Buchhaltung und Excel richtig nutzen. Und du behältst den finanziellen Durchblick, was für jedes Startup total wichtig ist.',
    ),
    paragraph(
      'Du kannst extrem viel mitgestalten. Move fast, break things: Wenn du was machen willst, stehen wir dir nicht im Weg – wir ziehen das gemeinsam als Team durch. Offene Kommunikation, viel Austausch, volle Freiheit.',
    ),
    paragraph('Klingt nach deinem Ding? Dann komm vorbei – wer Lust hat mitzugestalten, ist herzlich willkommen.'),
  ],
  'ignite-infrastructure': [
    paragraph(
      'Wir kümmern uns darum, dass alles einwandfrei funktioniert. Unsere Aufgaben reichen von der Technik fürs Weekly über die Organisation der Kommunikationskanäle bis hin zur Weiterentwicklung der Website. Bei uns werden immer neue Ideen für noch bessere und reibungslosere Abläufe ausgetüftelt, damit sich andere auf ihre Planung konzentrieren können.',
    ),
  ],
}
