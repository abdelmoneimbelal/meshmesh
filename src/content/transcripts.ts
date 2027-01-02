/**
 * What each bundled clip says, in the words the voice actually speaks.
 *
 * These are the transcripts the parent's recordings were checked against, and
 * they are the only text a learner sees beside a clip. A clip without a
 * transcript fails the build rather than shipping a listening lesson the learner
 * cannot check themselves against.
 */
export const TRANSCRIPTS: Record<string, string> = {
    'a1-lx-01': 'Good morning. I am at the cafe with my sister. We want two coffees, please.',
    'a1-lx-02': 'The shop opens at nine and closes at six. It is closed on Sunday.',
    'a1-lx-03': 'My brother is twenty years old. He lives in Cairo with my parents.',
    'a1-lx-04': 'Excuse me, where is the station? Go straight, then turn left at the bank.',
    'a1-lx-07': 'Hello, my name is Hana. I am a nurse at a small hospital in Cairo. I start work at seven in the morning and finish at three. I work five days a week, and I am free on Friday. My brother is a driver. He works in the city centre.',
    'a1-lx-05': 'I have three classes today. English at ten, Arabic at one, and maths at four.',
    'a1-u2-lx-01': 'My flat is on the third floor. There are two rooms and a small kitchen. The bedroom has a bed, a desk and a window. There is no lift in the building.',
    'a1-lx-06': 'The train leaves at seven thirty. Please be at the platform ten minutes early.',
    'a1-lx-08': 'Hello. How much is this bag? It is two hundred pounds. Do you have it in black? Yes, we have black and brown. I take the black one. Do you pay in cash or by card? Cash, please. Here is your change.',
    'a1-lx-09': 'Good morning. What is the problem? I have a bad headache and my back hurts. How long have you had it? Two days. Do you have a temperature? No, but I am very tired. Take this medicine twice a day, and come back on Thursday.',
    'a1-lx-10': 'In my free time I play football with my friends. We play every Friday in the square near my house. My sister does not like football. She likes reading and music, and she plays the piano at home. On Saturday we watch a film together.',
    'a1-lx-11': 'We are going to Alexandria next Friday. The bus leaves at eight in the morning from the station. I have two tickets. We need a small bag and our passports. The journey is about three hours, so we arrive before lunch.',
    'a1-lx-12': 'My neighbour is an old man with white hair and glasses. He is short and he walks slowly. He lives in the big house with the green door. He has a small garden with many flowers, and he sits there every morning.',
    'a2-lx-01': 'Last Friday I went to the market with my brother. We bought bread, cheese and two kilos of tomatoes.',
    'a2-lx-02': 'The train to Alexandria leaves at six fifteen from platform two. It arrives at nine, so the journey is about three hours.',
    'a2-lx-03': 'I paid forty pounds for the shirt, but the receipt says thirty. I think the shop made a mistake.',
    'a2-lx-04': 'My new phone was more expensive than the old one, but it is much faster and the battery lasts longer.',
    'b1-lx-01': 'Hello, this is Nadia from the Cedar Hotel. I am calling about your interview on Thursday. The time has changed from ten to half past eleven, in the same office on the second floor. Please bring your passport. If the new time is difficult, call me back before Wednesday.',
    'b1-lx-02': 'I used to drink three cups of coffee before noon. Then I started sleeping badly, and my doctor told me to stop after eleven. For two weeks I was tired and angry. Now I sleep at eleven every night and I wake up before my alarm. I still drink one cup, but only in the morning.',
    'b1-lx-03': 'Good evening. The train to Alexandria, the eight fifteen service, is delayed by forty minutes because of work on the line. Passengers for this service should wait on platform four. The cafe on the platform stays open until ten, and tickets can be changed at the desk without a fee.',
    'b1-lx-04': 'People say the new bus line is a waste of money. I disagree. I take it every morning, and it is full by the third stop. Yes, it is slow in the centre, but it costs a quarter of a taxi. I think the city should add two more lines before it decides the first one failed.',
    'b2-lx-01': 'Before we finish, one change from next month. The team will be in the office on Tuesdays and Wednesdays, and at home the rest of the week. Tuesday mornings are for training, so please keep them free of client calls. The survey we ran in March showed that new staff learn faster when they sit with someone, and that is the reason for the change.',
    'b2-lx-02': 'The city says traffic inside the closed streets of the old centre has fallen by thirty per cent in the first year. According to a spokesperson for the transport authority, two bus lines will be added in September. Some shop owners say deliveries still arrive late, and the authority says a loading bay will open on each street before the end of the summer.',
    'b2-lx-03': 'A company in the eastern district says it will open a new factory in April. The company claims the factory will employ four hundred people, though the figure has not been confirmed by the local authority. A spokesperson said the building work was finished in December. Residents we spoke to asked about the traffic the new site will bring.',
    'b2-lx-04': 'I do not think social media pushed people apart. My brother lives in another country, and I see his face every week, which was impossible twenty years ago. What I do think is that we use it badly. A family can sit in one room and speak to nobody. The tool is not the problem; the way we hold it is.',
    'c1-lx-01': 'Our data suggest that the effect may be temporary. We followed two hundred households for a year, and the reduction in energy use held for the first six months before it began to fade. I would not claim that the policy failed. What I would claim is that a one-off intervention tends to need a second one, and that the second one is cheaper if it comes early.',
    'c1-lx-02': 'I can hold the price until March, provided that the order stays above four hundred units. Below that, the margin disappears and I would have to reprice. If you had told me in December that the volume was uncertain, we would have written a different clause, so let us write one now: a price that holds, and a review in April.',
    'c1-lx-03': 'People say the language is being ruined by messages and shortcuts. Admittedly, a short message loses some precision; that said, more people write every day than at any point in our history, and a language that is written every day tends to survive. What worries me is not the shortening. It is the schools that stopped teaching the long form.',
    'c1-lx-04': 'The scheme costs 1.8 million a year and carries about four hundred thousand journeys, which is roughly four and a half per journey against sixty for a taxi. While the cost is significant, the payback appears within five years once the late-night subsidies are counted. I am not asking for a network. I am asking for two corridors and a date.',
    'c2-lx-01': 'The prose is spare, almost stubbornly so. Whole years pass in a paragraph, and a single afternoon takes forty pages. For all its slowness, the novel earns its ending, and the last thirty pages are as controlled as anything published this year. The weakness is not the pace. It is the dialogue, which occasionally explains what the scene has already shown.',
    'c2-lx-02': 'Admittedly, a crossing costs money, and I will not pretend it does not. Yet the alternative has already been paid for, twice in six years, in the only currency that matters. We are asked to choose between speed and safety. That is the wrong question: a crossing is not slower for the driver, it is slower for the street, and the street is where the children live. So I ask for one thing: a date.',
    'c2-lx-03': "The tenant shall pay within fourteen days of the date of each invoice. The landlord may charge interest on any sum unpaid after that period. The tenant may end this agreement on 30 days written notice, provided that no sum remains unpaid at the date of the notice, save for sums disputed in writing before that date.",
    'c2-lx-04': 'The Arabic image mentions breaking a world, and a literal rendering would be nonsense in English. I translated the intention instead: the event was a huge success. I lost the picture and kept the meaning, which is the choice a translator makes every page. Where the picture mattered more than the meaning, I would have explained it in a clause.',
};
