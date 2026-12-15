/**
 * English texts of the team introductions on /en/subscribe. Team ids and block types come from teamIntros.ts;
 * only the text is translated.
 */
import { teamIntros as germanIntros, heading, paragraph, type IntroBlock } from './teamIntros'

const translations: Record<string, readonly IntroBlock[]> = {
  'ignite-relations': [
    paragraph(
      'We bring IGNITE together with the startup and business world! Our team builds partnerships with startups, companies and founder initiatives, strengthens our alumni network and creates new opportunities for exchange and collaboration.',
    ),
    paragraph(
      'Whether startup visits, joint projects or innovative cooperation formats: we connect our members with founders and companies, provide practical insights and create space for bringing in your own ideas.',
    ),
    paragraph(
      'Our goal is to build long-term partnerships from which concrete projects, valuable contacts and new opportunities for our members and partners emerge.',
    ),
  ],
  'ignite-marketing': [
    paragraph(
      'Want to combine fun, creativity and your own flair for social media? Then you are exactly right with us!',
    ),
    paragraph(
      "From TikTok to Instagram to event documentation, we take care of everything related to IGNITE's external image and representation. Each team member has their own tasks and interests, but nobody is on their own. We plan content together, brainstorm new ideas, try out different formats and support each other, including with tasks that go beyond classic marketing.",
    ),
    paragraph(
      'What makes marketing special? There are hardly any limits, and nobody tells you what your ideas have to look like. You can try things out, run your own projects and let your creativity run free. Whether it is a spontaneous content idea, an elaborate video or a new format for our social media channels, we welcome everything that makes IGNITE come alive to the outside world.',
    ),
  ],
  'ignite-hr': [
    paragraph(
      'We are Freya and Emma, the HR team of IGNITE! We are both in the 5th semester of IBAE and also study psychology. We have been part of IGNITE from the very beginning.',
    ),
    paragraph(
      'One of our main tasks is conducting the application interviews. If you apply to us, we are your first point of contact. We accompany you through the application process and always look forward to getting to know potential new members.',
    ),
    paragraph(
      'It matters to us that everyone in the team feels comfortable, which is why we regularly organize team building events together with Marie and always have an open ear for all of your concerns.',
    ),
    paragraph('Lots of love, HR <3'),
  ],
  'ignite-finance-legal': [
    paragraph(
      'We, Cornelis and Jasmin, are the Finance & Legal team of IGNITE. Cornelis takes care of finance, Jasmin looks after legal.',
    ),
    heading('Cornelis – Finance'),
    paragraph(
      '22, studying IBAE at Leuphana with a minor in Digital Business. He has already done quite a lot as an entrepreneur – his first venture was successfully sold. Now he is looking forward to continuing to take responsibility in finance.',
    ),
    heading('Jasmin – Legal'),
    paragraph(
      '19, studying IBAE at Leuphana with a minor in Business Law. She is fascinated by the interplay of finance and legal. Above all, she is looking forward to actively shaping the founding of the association at IGNITE and continuously deepening her knowledge of legal and finance.',
    ),
    heading('What does Finance do?'),
    paragraph(
      'Finance takes care of the operational financial processes and workflows around IGNITE – from planning to accounting. In addition, there is sponsorship: we bring on board the partners who make our projects possible.',
    ),
    heading('What does Legal do?'),
    paragraph(
      'Legal is currently entirely focused on the founding of the association and all legal questions for IGNITE 2027 – contracts, statutes and more.',
    ),
    heading('Why you are in the right place with us'),
    paragraph(
      "Quite honestly: without Finance, there is no event. We are the team that makes things possible – every project and every event stands or falls with financial clarity. That's exactly what makes it so exciting. And the best part: we are currently building a completely new team, and we are really up for it.",
    ),
    paragraph(
      'With us, you learn an incredible amount – responsibility, team leadership, project management, clean bookkeeping and using Excel properly. And you keep your financial overview, which is absolutely essential for any startup.',
    ),
    paragraph(
      'You can help shape a lot. Move fast, break things: if you want to do something, we will not get in your way – we push it through together as a team. Open communication, lots of exchange, full freedom.',
    ),
    paragraph('Sound like your thing? Then come by – anyone who wants to help shape things is warmly welcome.'),
  ],
  'ignite-infrastructure': [
    paragraph(
      'We make sure everything works flawlessly. Our tasks range from the tech for the weekly through organizing the communication channels to the further development of the website. We constantly come up with new ideas for even better and smoother processes so that others can focus on their planning.',
    ),
  ],
}

export const teamIntros: Readonly<Record<string, readonly IntroBlock[]>> = Object.fromEntries(
  Object.keys(germanIntros).map((id) => {
    if (!translations[id]) throw new Error(`Missing English team introduction for "${id}"`)
    return [id, translations[id]]
  }),
)
