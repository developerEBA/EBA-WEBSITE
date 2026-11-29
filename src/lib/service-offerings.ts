import { serviceDetails } from "@/lib/services";

type ServiceNarrative = {
  workLead: string;
  work: string[];
  approach: string[];
  items: [string, string][];
  outcome: string;
};

const serviceNarratives: Record<string, ServiceNarrative> = {
  "brand-and-reputation": {
    workLead: "Define what you stand for, how you are understood and the reputation you want to build.",
    work: [
      "Your brand is what people say about you when you're not in the room. Most organisations leave that to chance. At EBA, we help you take that narrative back: deciding what you want to be known for, making sure it shows up consistently, and protecting the trust you earn along the way.",
      "We help brands define who they are, what they stand for and how they are perceived, creating a strong foundation for meaningful visibility.",
      "Whether you're launching, repositioning or recovering from a difficult moment, we give your brand a clear centre and a legacy reputation that can hold up, even under pressure.",
    ],
    approach: [
      "A strong brand begins with a clear position. We connect your purpose, your audience and your business ambitions into a consistent story that can guide every decision and communication.",
      "We start by listening to your leadership, your audiences and the market you operate in. Then we sharpen what makes you distinct, shape it into language and identity people can recognise, and build a plan for protecting your reputation as the conversation around you changes. Everything we create is designed to be used, so your team can apply it long after we've handed it over.",
    ],
    items: [
      ["Brand positioning", "Define your place in the market and the value that makes your brand relevant."],
      ["Messaging & identity", "Create a clear voice, narrative and identity that work together across touchpoints."],
      ["Reputation strategy", "Plan how your organisation builds credibility and responds when the conversation changes."],
      ["Brand architecture", "Organise your brands, products and offers into a structure that is easy to understand and grow."],
      ["Leadership & personal brand", "Build the public presence of your founder, executives and spokespeople so they strengthen the organisation they represent."],
      ["Crisis & issues readiness", "Prepare holding statements, response protocols and spokesperson guidance before you need them."],
      ["Brand guidelines & rollout", "Turn your strategy into practical tools and a launch plan your team can use from day one."],
    ],
    outcome: "A shared brand foundation: positioning, key messages and a practical direction for how you show up.",
  },
  "pr-and-strategic-communications": {
    workLead: "Build trust through considered narratives, media relationships, and communications with a clear purpose.",
    work: [
      "Visibility is easy to chase and hard to earn well. We help you communicate with purpose: getting the right message in front of the right people through the media, your stakeholders and your own channels. From announcements and press coverage to a thought leadership voice and sensitive moments, we make sure what you say is clear, credible and consistent.",
    ],
    approach: [
      "Good communication starts with knowing who you need to reach and what you need them to believe. We map your audiences, agree on the story worth telling, and build a communications plan with the timing, channels and spokespeople to deliver it.",
      "Everything we write is built to be picked up: sharp, newsworthy and ready for the people who decide what gets covered. We stay with it through delivery, tracking coverage and adjusting as the conversation moves.",
    ],
    items: [
      ["Media relations", "Build relationships with journalists and place your story in the outlets your audience trusts."],
      ["Press releases & announcements", "Write and distribute news that is clear, credible and ready to be published."],
      ["Communications strategy", "Plan the messages, channels and moments that move your audiences from awareness to action."],
      ["Press conferences & media events", "Prepare press kits, briefings and run-of-show for launches and announcements."],
      ["Corporate & executive communications", "Give your organisation consistent messages for stakeholders and public audiences."],
      ["Thought leadership & executive voice", "Position your leaders as trusted voices through op-eds, interviews and LinkedIn content."],
      ["Crisis & issues communications", "Respond quickly and calmly when the conversation turns, with statements and stakeholder updates you can stand behind."],
      ["Awards & recognition", "Craft entries and campaigns that earn your work the credit it deserves."],
    ],
    outcome: "A clear communications plan and press-ready materials, with the media relationships and spokesperson support to put them to work.",
  },
  "marketing-and-amplification": {
    workLead: "Connect your message with relevant audiences through campaigns, content and intentional distribution.",
    work: [
      "At EBA, we believe a strong story still needs reach. We turn your brand and communications into marketing that gets noticed and drives action: planned, paid and measured. From social and digital campaigns to influencer and partner activity, we put your message in front of the right people and keep improving how it performs.",
    ],
    approach: [
      "Amplification works when it is built on a clear objective. We start with what you need the campaign to achieve, then choose the audiences, channels and budget that will get you there. Every campaign is planned end to end: the creative idea, the content, the placement and the way we measure results.",
      "We don't set and forget. We track performance as it runs, learn from what is working, and adjust, so your spend and your message keep earning their place.",
    ],
    items: [
      ["Campaign strategy & planning", "Set clear objectives and build the plan, audience targeting and timeline to meet them."],
      ["Paid media & advertising", "Plan and manage paid placements across digital, social and out-of-home so every naira works harder."],
      ["Influencer & partnership marketing", "Match your brand with creators, ambassadors and partners your audience already trusts."],
      ["Performance tracking & reporting", "Measure reach, engagement and results, then turn the numbers into clear next steps."],
      ["Sponsorship & brand partnerships", "Find, negotiate and activate sponsorships that put your brand in the right rooms."],
    ],
    outcome: "A campaign plan with the content, channel mix and reporting to launch, track and improve your results.",
  },
  "experiences-and-activations": {
    workLead: "We create experiences that bring your brand into the room and stay meaningful after the moment.",
    work: [
      "Some of the strongest impressions are made in person. We design and deliver experiences that put your brand in front of the people who matter: launches, press events, conferences, community activations and stakeholder moments. Every detail, from the concept to the run of show, is planned to feel intentional and to carry your message long after the event ends.",
    ],
    approach: [
      "A good experience has a purpose beyond the room. We start with what the moment needs to achieve and who needs to be there, then build the concept, programme and production plan around it. We coordinate partners, sponsors, speakers and vendors so everything runs on time and on brand.",
      "We also plan for what happens after. Content captured on the day, press follow-up and post-event reporting turn a single moment into lasting visibility.",
    ],
    items: [
      ["Event concept & planning", "Shape the idea, format and programme, so your event has a clear purpose and a memorable identity."],
      ["Launches & press events", "Plan and run product launches, press conferences and announcements that draw the right attention."],
      ["Brand activations", "Create hands-on moments that connect your brand with audiences in person and online."],
      ["Sponsor & partner coordination", "Manage sponsor deliverables and partner relationships so every party gets value from the moment."],
      ["On-the-day production & coordination", "Run the schedule, vendors, speakers and guests so the event flows smoothly."],
      ["Event content & post-event reporting", "Capture the moment and report on its impact with photos, video, coverage and attendee insights."],
    ],
    outcome: "An event concept and production plan, with on-the-day coordination and post-event content and reporting.",
  },
  "content-and-creative": {
    workLead: "Turn strategy into stories, visuals and content people can understand and connect with.",
    work: [
      "Strategy needs substance. At EBA, we produce the content that carries your brand into the world: written stories, design, photography, video and social content that look sharp and sound like you. Every piece is made with an editorial eye, so what you publish is clear, consistent and worth paying attention to.",
    ],
    approach: [
      "Strong content starts with a clear idea. We define the story, the format and the audience for each piece, then bring together writers, designers and producers to make it. A consistent creative direction keeps everything feeling like one brand, whether it is a press feature, a social series or a campaign film.",
      "We plan content in rhythm. A content calendar keeps your publishing steady, and we review what resonates so your next round is stronger than the last.",
    ],
    items: [
      ["Content strategy & calendar", "Plan the themes, formats and publishing rhythm that keep your brand visible and consistent."],
      ["Editorial & long-form writing", "Produce features, articles, newsletters and thought-leadership pieces that tell your story well."],
      ["Graphic design & visual identity", "Design assets, templates and visuals that bring your brand to life across every channel."],
      ["Photography & video production", "Capture your people, products and events with imagery and film that feel polished and authentic."],
      ["Scripts, speeches & presentations", "Write and design the words and slides that help your leaders speak with clarity and impact."],
    ],
    outcome: "A content plan and creative direction, with finished written, visual and video assets ready to publish.",
  },
  "social-media-and-community": {
    workLead: "We build platforms and communities that spark relevant conversations, strengthen engagement and grow brand loyalty.",
    work: [
      "Social platforms are where your brand is met every day. We run your presence with a clear voice and a steady rhythm, and we build the community around it: answering people, starting conversations and turning followers into advocates. The result is a brand that feels active, approachable and worth following.",
    ],
    approach: [
      "A strong social presence starts with knowing why you are there and who you want to reach. We set the goals, choose the platforms that matter and agree a voice that sounds like you. Then we plan the content, publish consistently and manage the conversation as it happens.",
      "Community is built through response, not just posting. We monitor comments, messages and mentions, and report on what is growing your audience so each month improves on the last.",
    ],
    items: [
      ["Social media strategy", "Set the goals, platforms and voice that give your social presence a clear purpose."],
      ["Content planning & publishing", "Plan and publish a consistent calendar of posts, series and campaigns across your channels."],
      ["Community management", "Respond to comments, messages and mentions, and keep your audience engaged in the conversation."],
      ["LinkedIn & executive profiles", "Grow the visibility of founders and leaders through thought-leadership content and personal brand management."],
      ["Social listening & reputation monitoring", "Track mentions and sentiment so you can spot issues early and act on what your audience says."],
      ["Analytics & reporting", "Measure growth, engagement and reach, then turn the results into clear next steps."],
    ],
    outcome: "A social media strategy and content calendar, with active community management and regular performance reporting.",
  },
};

// One source for navigation, the six overview nodes and dedicated service pages.
export const allServiceOfferings = [...serviceDetails, {
  slug: "b2b",
  title: "B2B Solutions",
  line: "Build credibility. Connect with the right businesses.",
  intro: "Connect your business with the organisations, partners and decision-makers that matter.",
  description: "We bring strategy, communications and marketing together to help businesses explain their value, build trust and develop relevant business relationships.",
  items: [["Business positioning & messaging", "Clarify your offer and communicate its value to business audiences."], ["B2B marketing & communications", "Plan campaigns, thought leadership and content around your audience and business objectives."], ["Partnerships & business engagement", "Shape communications and experiences that support conversations with partners and industry stakeholders."]],
  outcome: "A clear business narrative and a coordinated direction for reaching relevant organisations and decision-makers.",
}, {
  slug: "social-media-and-community",
  title: "Social Media & Community",
  line: "Build a presence people want to come back to.",
  intro: "We build platforms and communities that spark relevant conversations, strengthen engagement and grow brand loyalty.",
  description: "We connect your brand voice, content and community care around the people you want to reach. Platform strategy and everyday conversations work together, rather than treating social media as a posting schedule.",
  items: [["Social strategy", "Set the role, audience and editorial direction for each platform."], ["Content planning & publishing", "Build a consistent content calendar around your brand and community."], ["Community management", "Support conversations, respond thoughtfully and track what your audience cares about."]],
  outcome: "A clear social direction, a practical content plan and an engaged community around your brand.",
}].map(service => {
  const narrative = serviceNarratives[service.slug];
  return {
  slug: service.slug,
  title: service.title,
  short: service.title,
  intro: service.line,
  description: service.intro,
  deliverables: service.items.map(([title]) => title),
  workLead: narrative?.workLead ?? service.intro,
  work: narrative?.work ?? [service.description],
  approach: narrative?.approach ?? [service.description],
  items: narrative?.items ?? service.items,
  outcome: narrative?.outcome ?? service.outcome,
};
});

const primaryOrder = ["brand-and-reputation", "pr-and-strategic-communications", "marketing-and-amplification", "social-media-and-community", "content-and-creative", "experiences-and-activations"];
export const serviceOfferings = primaryOrder.map(slug => allServiceOfferings.find(service => service.slug === slug)!);
export const navigationServiceOfferings = [...serviceOfferings, allServiceOfferings.find(service => service.slug === "b2b")!];
