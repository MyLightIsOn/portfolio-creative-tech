import type { Block } from "@/lib/types";

const IMG = "/work/ai-policy-brief";
/** A page of the designed PDF. The text around it says the same thing, so the alt text describes the layout. */
const page = (n: number, alt: string, caption: string): Block => ({ type: "figure", src: `${IMG}/page-${n}.webp`, width: 1200, height: 1552, alt, caption });

/** Inline markup: *italic* and [text](url). The intro lives in `projects.ts` as the summary. */
export const body: Block[] = [
  { type: "p", text: "*AI and Education in Indiana: Policies for a Smarter Future.* By Lawrence Moore, December 8, 2024." },
  { type: "p", text: "I wrote this as coursework for my master's degree. It is not an official publication of the Indiana Department of Education." },
  page(1, "Cover page of the brief: a navy header with the title, a photo of a teacher high-fiving a young student, and the executive summary beside a shaded box of recommendations.", "Page 1: cover and executive summary"),

  { type: "h2", text: "Executive summary" },
  { type: "p", text: "Over the next year, a selection of Indiana schools will integrate artificial intelligence (AI) into their curriculum, exploring benefits and challenges of AI adoption. In education, AI offers transformative potential, enabling personalized learning, administrative efficiency, and enhanced student engagement. However, gaps in ethical guidelines, data privacy, and educator training pose significant barriers. Current policies like the AI Systems Policy and Senate Enrolled Act 150 provide a foundation but require further alignment with education-specific needs. New policies should be created that focus directly on AI in Indiana schools. The State should also provide funded-training for school districts that will be using AI in their curriculum." },

  { type: "h2", text: "Introduction" },
  { type: "p", text: "The implementation of artificial intelligence in education represents both an opportunity and a challenge for Indiana schools. As adaptive learning technologies and AI-powered platforms become integral to modern pedagogy, state-level actors are seeking to understand how best to incorporate these tools while navigating associated risks. The purpose of this policy brief is to provide a comprehensive analysis of the current landscape of artificial intelligence in education, with a focus on its integration in Indiana schools." },

  { type: "h2", text: "Background" },
  { type: "p", text: "Indiana has taken significant steps to integrate artificial intelligence into education, starting with local pilots and expanding into broader statewide initiatives. In the spring of 2023, the School City of Hobart partnered with Khan Academy to pilot Khanmigo, an AI-powered platform designed to support both teaching and learning. Teachers in Hobart utilized the platform as a \"teacher assistant,\" streamlining tasks such as lesson planning, rubric creation, and student engagement strategies. Students also benefited from interactive features, including storytelling and college admissions preparation, showcasing the potential of AI to enhance educational experiences. [1]" },
  { type: "p", text: "Building on this success, the Indiana Department of Education (IDOE) launched the AI-Powered Platform Pilot Grant. This competitive grant awarded over $2 million to 36 school districts, supporting 112 schools and over 45,000 students during the 2023-2024 academic year. The grant aims to fund AI subscriptions and professional development, addressing two key goals: providing high-dosage tutoring for students and reducing teacher workload. Furthermore, 2,500 educators across the state will receive training to integrate AI tools into their instructional practices, addressing a national gap where 87% of educators have reported no prior AI-focused professional development. [1, 2]" },

  { type: "h3", text: "Key stakeholders" },
  {
    type: "ul",
    items: [
      "*Indiana school administrators:* These stakeholders, including superintendents and deans, are tasked with the operational and strategic implementation of AI tools within schools.",
      "*Indiana state legislators:* As policymakers, legislators will play a critical role in defining the frameworks and regulations that guide AI adoption.",
      "*Parents and students:* As AI becomes part of student lives, the parents and students themselves need to be involved.",
    ],
  },

  { type: "h3", text: "Problem statement" },
  { type: "p", text: "Adaptive learning platforms, powered by artificial intelligence, are gaining traction in education for their ability to personalize instruction and enhance student engagement. [3] However, the rapid adoption of these technologies has outpaced the development of comprehensive policies to address the ethical, legal, and operational challenges associated with their use. [4]" },
  { type: "p", text: "Key gaps in AI policy for education include the lack of clear ethical guidelines for deploying AI tools in classrooms. This absence of guidance leaves schools vulnerable to issues such as algorithmic bias, inequities in access, and reduced accountability. [4]" },
  page(2, "Second page: introduction and background text beside an image of a person's profile overlaid with technical diagrams, with key stakeholders and the problem statement in a shaded sidebar.", "Page 2: background, with stakeholders and the problem in a sidebar"),

  { type: "h2", text: "AI in education: benefits" },
  { type: "h3", text: "Personalized learning" },
  { type: "p", text: "AI facilitates personalized learning by leveraging adaptive systems to cater to individual student needs. These systems analyze learner data, such as performance and engagement metrics, to deliver customized content, feedback, and instructional strategies. By dynamically adjusting the pace and level of difficulty, AI-powered tools enable students to learn at their own pace, thereby enhancing academic outcomes and engagement. [5]" },
  { type: "p", text: "Furthermore, personalized learning environments foster deeper understanding by addressing individual strengths and weaknesses, ensuring that educational resources align closely with each learner’s goals and abilities. [6]" },
  { type: "h3", text: "Enhanced engagement, retention, and support for diverse learners" },
  { type: "p", text: "AI technologies enhance student engagement and retention by personalizing content delivery and adjusting difficulty levels based on performance. These adaptive systems, such as Yixue Squirrel AI, provide timely feedback and use gamified elements to sustain motivation. [5] [7]" },
  { type: "p", text: "Simultaneously, AI tools support diverse learners through features like real-time translation and text-to-speech, enabling non-native speakers and students with disabilities to access content effectively. By tailoring solutions to individual needs, AI fosters equity and accessibility, ensuring that learning environments accommodate varied demographic groups and promote inclusive educational outcomes. [6]" },
  { type: "h3", text: "Administrative efficiency" },
  { type: "p", text: "AI technologies streamline administrative tasks such as grading, attendance tracking, and resource management, enabling educators to focus on teaching. AI platforms automate routine inquiries and provide actionable insights through data analytics, helping institutions allocate resources effectively and address student needs proactively. [7] By reducing human errors and improving accuracy in workflows, AI enhances operational efficiency." },
  { type: "p", text: "However, successful implementation requires robust infrastructure and staff training. When properly deployed, AI-driven administrative tools significantly improve school operations, ultimately supporting better educational outcomes." },
  page(3, "Third page: three shaded cards on benefits, each pairing a classroom photo with text.", "Page 3: benefits"),

  { type: "h2", text: "AI in education: challenges" },
  { type: "h3", text: "Ethical challenges" },
  { type: "p", text: "The integration of AI in education raises ethical concerns requiring careful oversight. A key issue is the lack of transparency in AI decision-making, often referred to as the \"black box\" problem, which complicates accountability and heightens risks of bias in areas like grading and admissions. [8] Additionally, AI systems collect extensive personal data, raising privacy concerns, particularly if this data is misused or leads to unintended biases, such as inferring sensitive attributes like socioeconomic status. [9]" },
  { type: "h3", text: "Data privacy" },
  { type: "p", text: "AI systems in education collect vast amounts of personal data, including academic records and behavioral metrics, raising significant privacy concerns. Without strong safeguards, this data is vulnerable to misuse and breaches, exposing students and educators to harm [9]. Many schools lack standardized data governance policies and struggle to meet basic compliance standards, let alone address unique risks posed by AI technologies [9]. Transparency about data use and secure storage practices is often inadequate, further complicating issues of consent [8]. To mitigate these risks, institutions must adopt robust frameworks with encryption, regular audits, and clear vendor obligations to prioritize data protection and privacy." },
  { type: "h3", text: "Educator readiness and training" },
  { type: "p", text: "The integration of AI in education requires educators to be adequately trained, yet 87% have never received AI-focused professional development, highlighting a critical readiness gap. [10] Without targeted training, educators may struggle to interpret AI outputs or align them with curriculum goals, limiting their effectiveness. [9] Many existing programs focus on operational use rather than addressing AI ethics, data privacy, and bias mitigation. [8] Policymakers must prioritize comprehensive professional development emphasizing hands-on practice, ethical considerations, and collaborative learning." },
  page(4, "Fourth page: three shaded cards on challenges, each pairing text with a photo: scales of justice, a padlock on a keyboard and a person using a laptop.", "Page 4: challenges"),

  { type: "h2", text: "Current policies and frameworks" },
  { type: "p", text: "Currently artificial intelligence in education is governed by a patchwork of policies at the state, federal, and institutional levels, each addressing specific aspects of its implementation." },
  { type: "p", text: "However, these policies often lack cohesion, creating gaps in regulation and leaving schools without clear guidance for integrating AI effectively." },
  { type: "p", text: "This section explores existing policy frameworks relevant to AI in education, highlighting their strengths, limitations, and implications for Indiana schools." },
  { type: "h3", text: "State of Indiana AI Systems Policy" },
  { type: "p", text: "The State of Indiana’s AI Systems Policy is a robust framework for ethical and secure AI use in state agencies, emphasizing transparency and accountability. Guided by the NIST AI Risk Management Framework, it mandates strong data privacy practices, oversight by the Office of the Chief Data Officer, and stringent vendor requirements. This policy demonstrates Indiana’s leadership in balancing innovation with public trust through responsible AI governance. [11]" },
  { type: "h3", text: "Senate Enrolled Act 150: Artificial intelligence and cybersecurity" },
  { type: "p", text: "Indiana’s Senate Enrolled Act 150 establishes AI governance for state agencies. A 15-member AI Task Force evaluates AI technologies, offering policy recommendations. By 2025, agencies must inventory AI use, detailing risks and fiscal impacts. The act mandates cybersecurity training, bias testing, and documentation of AI’s privacy and rights impacts. Annual reports ensure transparency and legislative insights, demonstrating Indiana’s commitment to ethical, responsible AI and data protection. [12]" },
  { type: "h3", text: "Planning Guide for AI: A framework for school districts" },
  { type: "p", text: "The Planning Guide for AI, developed by Michigan Virtual and adapted by CIESC, helps school districts integrate AI responsibly. It emphasizes alignment with district goals, data privacy, equity, personalized learning, and innovative teaching. Key areas include educator training, stakeholder engagement, and regular risk assessments to tackle privacy, bias, and infrastructure issues. The guide offers actionable steps to foster trust, ensure ethical practices, and leverage AI inclusively. [13]" },
  page(5, "Fifth page: an introduction and three shaded boxes, one for each existing policy.", "Page 5: existing policies side by side"),

  { type: "h2", text: "Recommendations" },
  { type: "p", text: "To successfully integrate artificial intelligence in education, it is essential to expand the exploration and analysis of current and emerging policies. State policymakers and educational leaders should develop AI-specific policies for Indiana education at both the state and local school district levels. Since AI implementations will vary statewide, school districts can use statewide guidance as a foundation for local policies. This proactive approach addresses critical gaps that could hinder AI program’s effectiveness. With AI already introduced in schools combined with the rapidly evolving pace of AI advancements, these recommendations should be prioritized in the legislative session." },
  {
    type: "ul",
    items: [
      "*Create local education policy:* Create a statewide \"AI Ethics in Education\" framework aligned with the principles in existing policies such as the AI Bill of Rights or Senate Enrolled Act 150. This policy would address bias, accountability, and inclusiveness. This policy would also serve as a foundation for school districts that need to create local policies that fit their specific needs.",
      "*Educator training:* Expand professional development programs to equip educators with the skills to use AI tools effectively and ethically. Establish state-funded professional development programs focused on the practical application of AI, ethical considerations, and strategies for addressing algorithmic bias. The benchmark for the number of educators trained should aim for at 75% in the districts that are part of AI pilot programs.",
    ],
  },

  { type: "h2", text: "Conclusion" },
  { type: "p", text: "Indiana’s integration of artificial intelligence in education highlights its transformative potential, offering personalized learning, enhanced student engagement, and improved administrative efficiency. Policies such as the State AI Systems Policy and Senate Enrolled Act 150 provide a strong foundation, focusing on ethical AI use, data privacy, and oversight. However, critical gaps remain in transparency, addressing algorithmic bias, and equipping educators with the necessary skills." },
  { type: "p", text: "To fully realize the benefits of AI, Indiana must strengthen its approach by developing clearer ethical guidelines, implementing comprehensive data governance, and expanding professional development opportunities for educators. These actions will ensure equitable and responsible AI deployment, fostering trust among stakeholders. By addressing these challenges, Indiana can serve as a model for integrating AI into education, transforming it into a more accessible, innovative, and future-ready system that benefits students, educators, and administrators alike." },
  page(6, "Sixth page: recommendations beside a photo of a graduate in cap and gown facing city buildings, followed by the conclusion.", "Page 6: recommendations and conclusion"),

  { type: "h2", text: "Notes" },
  {
    type: "ol",
    items: [
      "Indiana Department of Education. (n.d.).",
      "AI Grant 2023 Award Memo.docx. (n.d.).",
      "Gligorea, I., Cioca, M., Oancea, R., Gorski, A.-T., Gorski, H., & Tudorache, P. (2023).",
      "Schiff, D. (2022).",
      "Gligorea, I., Cioca, M., Oancea, R., Gorski, A.-T., Gorski, H., & Tudorache, P. (2023).",
      "Vincent-Lancrin, S., & van der Vlies, R. (2020).",
      "Owoc, M. L., Sawicka, A., & Weichbroth, P. (2021).",
      "Schiff, D. (2022).",
      "Central Indiana Educational Service Center. (2023).",
      "An Update From the Indiana Department of Education for September 29, 2023. (n.d.).",
      "Office of the Chief Data Officer. (2024).",
      "Indiana General Assembly. (2024).",
      "Central Indiana Educational Service Center. (2023).",
    ],
  },

  { type: "h2", text: "References" },
  { type: "ref", text: "An Update From the Indiana Department of Education for September 29, 2023. (n.d.). Indiana Department of Education. Retrieved October 21, 2024, from [https://content.govdelivery.com/accounts/INDOE/bulletins/372fd58](https://content.govdelivery.com/accounts/INDOE/bulletins/372fd58)" },
  { type: "ref", text: "AI Grant 2023 Award Memo.docx. (n.d.). Google Docs. Retrieved October 21, 2024, from [https://drive.google.com/file/d/1Ga2yUYBwy3xINTSJwA8i1V57-0bIA4WN/view](https://drive.google.com/file/d/1Ga2yUYBwy3xINTSJwA8i1V57-0bIA4WN/view)" },
  { type: "ref", text: "Central Indiana Educational Service Center. (2023). *Planning guide for AI: A framework for school districts.* [https://indianaonline.wpenginepowered.com/wp-content/uploads/2024/02/CIESC-KINL-IO-Branded-AI-Planning-Guide.pdf](https://indianaonline.wpenginepowered.com/wp-content/uploads/2024/02/CIESC-KINL-IO-Branded-AI-Planning-Guide.pdf)" },
  { type: "ref", text: "Gligorea, I., Cioca, M., Oancea, R., Gorski, A.-T., Gorski, H., & Tudorache, P. (2023). Adaptive learning using artificial intelligence in e-learning: A literature review. *Education Sciences, 13,* 1216. [https://doi.org/10.3390/educsci13121216](https://doi.org/10.3390/educsci13121216)" },
  { type: "ref", text: "Indiana General Assembly. (2024). *Senate Bill 150: Artificial intelligence and cybersecurity.* [https://iga.in.gov/legislative/2024/bills/senate/150/details](https://iga.in.gov/legislative/2024/bills/senate/150/details)" },
  { type: "ref", text: "Menon, M., & Chen, Y.-C. (2023). Analyzing US federal action on artificial intelligence education using a process governance framework. In *24th Annual International Conference on Digital Government Research* (DGO 2023), July 11–14, 2023, Gdańsk, Poland. Association for Computing Machinery. [https://doi.org/10.1145/3598469.3598546](https://doi.org/10.1145/3598469.3598546)" },
  { type: "ref", text: "Office of the Chief Data Officer. (2024). *State of Indiana policy: State agency artificial intelligence implementations* (Version 1.0). State of Indiana. [https://www.in.gov/mph/cdo/files/State-of-Indiana-State-Agency-AI-Systems-Policy.pdf](https://www.in.gov/mph/cdo/files/State-of-Indiana-State-Agency-AI-Systems-Policy.pdf)" },
  { type: "ref", text: "Owoc, M. L., Sawicka, A., & Weichbroth, P. (2021). Artificial intelligence technologies in education: Benefits, challenges and strategies of implementation. *AI4KM 2019, IFIP AICT, 599,* 37–58. Springer Nature Switzerland AG. [https://doi.org/10.1007/978-3-030-85001-2_4](https://doi.org/10.1007/978-3-030-85001-2_4)" },
  { type: "ref", text: "Schiff, D. (2022). Education for AI, not AI for education: The role of education and ethics in national AI policy strategies. *International Journal of Artificial Intelligence in Education, 32*(2), 527–563. [https://doi.org/10.1007/s40593-021-00270-2](https://doi.org/10.1007/s40593-021-00270-2)" },
  { type: "ref", text: "U.S. Senate Committee on Commerce, Science, and Transportation. (n.d.). *American Privacy Rights Act: Section-by-section summary.* [https://www.commerce.senate.gov/services/files/E7D2864C-64C3-49D3-BC1E-6AB41DE863F5](https://www.commerce.senate.gov/services/files/E7D2864C-64C3-49D3-BC1E-6AB41DE863F5)" },
  { type: "ref", text: "White House Office of Science and Technology Policy. (2022). *Blueprint for an AI Bill of Rights: Making automated systems work for the American people.* Retrieved from Office of the Chief Data Officer. (2024). State of Indiana Policy: State agency artificial intelligence implementations (Version 1.0). State of Indiana. [https://www.in.gov/mph/cdo/files/State-of-Indiana-State-Agency-AI-Systems-Policy.pdf](https://www.in.gov/mph/cdo/files/State-of-Indiana-State-Agency-AI-Systems-Policy.pdf)" },
];
