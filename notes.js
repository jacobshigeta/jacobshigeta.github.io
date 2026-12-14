const notes = [
    {
        "id":  "s01",
        "date":  "2026-08-26",
        "title":  "Ethan Chung (UH) — Syllabus, Introduction to the Professional Program, and Evolution of AI",
        "body":  "*In the next stage of AI competition, which will create the greatest advantage: the strongest model,*\n*the most efficient model, or the best system built around it? Why?*\n\nWhile I can see an advantage for all three of them, I feel like the AI with the best system built around it will have the greatest advantage. Sure, a strong AI and an efficient AI will be better at completing certain tasks, but if they have a chance to hallucinate or start training themselves wrong, then having them will become more of a hinderance. There is also the risk of having a public facing AI leaking information it is not supposed to due to a lack of guardrails or being unable to find the lapse in judgement the AI made. With a better system built around it, an AI model will have less of a chance to hallucinate and leak important data due to there being more restrictions and being able to trace the logic. With enough training and human/hardware optimization the AI will become stronger and faster while also keeping its accuracy and security."
    },
    {
        "id":  "s02",
        "date":  "2026-09-02",
        "title":  "Workshop — LLM APIs: Experimenting with Temperature, Top-P, and Top-K",
        "body":  "*REFLECTION:*\nI tested top_p\n\nFor task 1, I predicted a lower top_p would lead to more consistent facts and for task 2, the higher top_p will lead to more distinct core ideas. In the extraction task, I observed more consistent results for the lower top_p, such as most of the outputs being exactly the same and the others with a few words added or removed. In the brainstorming task, I observed more distinct results for the higher top_p since they all had completely different ideas on how we can implement the intervention. I recommend top_p = 0.2 for extraction and top_p = 1.0 for brainstorming because a lower top_p leads to more precise answers, making it produce more accurate solutions, whereas a higher top_p allows for a wider range of answers, leading to more creative solutions. However, my experiment cannot establish if the AI would start to hallucinate or not be able to reason truthfully.\n\n*BONUS REFLECTION:*\nI predicted that medium would be more consistent, that latency and token usage would increase as the reasoning effort goes from none to low to medium, and that the improvement will be worth the additional costs. With all three reasoning values, I experienced a perfect 5/5 for all three trials, although a couple of the low and all the medium reasonings did not mention\"up to 48 hours late\" for request A. There was no change in accuracy, while the latency for low was the lowest, followed by none then medium, and the cost for none was the lowest, with low and medium having the same cost. For this task, I recommend setting the reasoning effort to low because it has the least latency and the scale of this task is very small so the cost is not that much of an issue. For a larger number of requests though, I would say the reasoning effort should be set to none because of the cost. However, this experiment cannot establish the outputs of a prompt with rules not clearly defined in the prompt, or one that is way more complicated than this one since that might change the latency, cost, and accuracy of each reasoning effort."
    },
    {
        "id":  "s03",
        "date":  "2026-09-09",
        "title":  "David Lim (Tatsu Works) — Working in the Agentic Era",
        "body":  "David\u0027s talk was very interesting and enjoyable. First off, it was visually pleasing to look at and follow along with the children\u0027s book formatting and simple characters and scenes. Secondly, and more importantly, he explained AI in a way that I understood. As someone with very little experience in making or even using AI, hearing it explained using less technical terms made it easier for me to understand how an AI works and how to more properly build one. He also gave clearer insight on the innerworkings of an AI and how it makes decisions to get to an answer. I also enjoyed how he brought a lot of his personal experiences into this talk. Him using personal experiences made this talk feel more informative and made him feel more human, while also keeping that \"wow\" factor in his presentation.\nWhen it came to the question part of the talk too, he answered everyone\u0027s questions in a similar way to his presentation, meaning that he not only knows what he is talking about, but also knows how to word it in a way to make even people with little knowledge of AI (like myself) follow along. One part in the question section that stood out to me however, was when someone asked about having a junior role vs having an AI fill that role. As someone who has no where near enough experience for a senior role, his response really made me feel like there are still going to be jobs out there for me and I will not be replaced by an AI."
    },
    {
        "id":  "s04",
        "date":  "2026-09-16",
        "title":  "Thomas Decloedt (Webco Hawaii) — Data Democracy Through Data Warehousing",
        "body":  "I found Thomas\u0027s talk very informative since I have not heard of the terms \"data democracy\" and \"dimensional data warehouse\" before this. Also, I have not heard about Snowflake before, but after he described it and went in depth on it, I feel like it could have been helpful, or at least worth bringing up, at my previous job since we were looking for a central data warehouse to store data from a bunch of different sources. At my previous job, we wanted a central data warehouse that can store data from multiple sources and answer questions relating to it, including computational ones. In my time there, I managed to get pretty close to making it with the current API we had, but I could not figure out how to make the AI agent do the computations directly through the API. Now that I know about Snowflake, it would have been a really good fit there, especially if that AI interface can be public facing.\nThomas\u0027s analogy of a dimensional data warehouse was very helpful to me too. I like to use analogies to relate things as it makes it easier for me to remember them and his restaurant one did just that, especially since he related each step of the storage and analysis part to things you would have to do in the kitchen."
    },
    {
        "id":  "s05",
        "date":  "2026-09-23",
        "title":  "Workshop — Data Access \u0026 Role-Based Controls with Chat Agents",
        "body":  ""
    },
    {
        "id":  "s06",
        "date":  "2026-09-30",
        "title":  "Anthony Maisonet (Holocron Security) — AI Security: Adversarial Testing, Misuse \u0026 Defense in High-Stakes Settings (moderated conversation)",
        "body":  "I found Anthony\u0027s talk very informative, even though he could not go too in depth on certain topics for confidentiality reasons. It was interesting how as he talked about being compliant does not mean secure and that people would scare him before AI. It seems like the main way confidential information gets leaked is through human error, rather than through the agent itself. This shows that AI governance is not that well known and should be spread more to tell others what not to input into an AI. It is also interesting how it can be hard to find attackers because they could use existing user credentials to gain access to a certain database and run wild in there. This makes me wonder how they get access to that in the first place and what can we do (besides making stronger credentials) to prevent this from happening.\n\nI also like his talk about AI provenance. I have never heard about this before, but after hearing him talk about it and doing a bit more research on the topic afterwards, I am very hopeful on where that can lead. I have only heard of seeing the function calls and what tools the AI chooses to use (like what we have been learning), but seeing things from the AI\u0027s point of view would be a nice addition to that. It could also lead to us being more in tune with our agents and give us more control on how they should think and respond."
    },
    {
        "id":  "s07",
        "date":  "2026-10-07",
        "title":  "Meilin Zhan (Airbnb) — Loop Engineering: Building AI Systems That Act, Evaluate and Improve",
        "body":  "I found Meilin\u0027s slides to be very informative. It is interesting to see how the backend of coding agents, like Codex, work especially since that is what we just covered in class. Personally, I think that making an AI agent is quite daunting since it is basically building a brain from scratch, but this makes it a bit more manageable. It is also interesting to see how an agent learns since they are usually improving their outputs on their own.\nWhile this was mentioned in class before, it is crazy that we can run LLMs locally on our own computers assuming they are strong enough.\nI did not know that if an open model had a lot of users, it would put you in a queue and your prompt will be answered when the queue progresses. This makes me wonder if that is how other models like ChatGPT, Gemini, etc. work and if so, how is the response still very fast?"
    },
    {
        "id":  "s08",
        "date":  "2026-10-14",
        "title":  "Charley (Snorkel AI) — Evaluations: How Industry Tests Models Before and After Deployment",
        "body":  "Charlie\u0027s talk went over topics that I did not realize existed. Before his talk, I kind of assumed that there was a way the AI Chatbots were training their knowledge instead of simply just pulling information out of their database and sharing it to the user, but now I know that there are benchmarks being used. I also found it quite interesting that AI is growing so fast that even the benchmarks that are being used to train them are becoming too easy for them. This does make me wonder if one day, AI will surpass our knowledge and start to come up with ideas that we have not thought of yet, such as a new formula.\nBefore his talk, I also wondered why some chatbots are specialized for coding whereas others are more generalized and the code they output might not be correct. Now I realize that they have been using certain benchmarks on those agents to get them specialized to coding. I can also infer that there are most likely other agents out there that specialize in a plethora of different tasks. This makes me wonder what other tasks in my day to day life or in my job I would want assistance from an AI agent for that may be too mundane or slow if I were to get help from another person. If there are agents that specialize in data analysis or analytics, that would be great, but the data I will be working with will include PII so I would either have to sensor that or find another work around to make sure those stay out of the agent."
    },
    {
        "id":  "s09",
        "date":  "2026-10-21",
        "title":  "Francisco Gonzalez (Google) — AI in the Cloud: Data Sovereignty, Infrastructure, and Real-World Tradeoffs (moderated conversation)",
        "body":  "I found Francisco\u0027s talk very entertaining while also being very informative. I especially enjoyed how he made connections between technology and the living world. As someone who has a B.S. in Data Science and a minor in Biology, hearing about those comparisons really interested me, especially since I considered going into something related to either ecology or genetics. Hearing him compare the different parts of an AI model to an ecosystem also helped me make more correlations in this very confusing topic.\nI also like how he mentioned to not fall for the \"AI doom\" and I found that very relieving to hear. Especially with the news nowadays, its almost always negative and this causes me to think about it more often than I should, even though it does not directly impact me or my family/friends. Just taking one more thought out of my mind makes me feed more relaxed overall too. Also, I have family members that are pretty against AI and think that they will take over so now I can try to explain to them in this way since I did not really understand how AI worked when we first had that debate."
    },
    {
        "id":  "s10",
        "date":  "2026-10-28",
        "title":  "Workshop — Local AI \u0026 Semantic Routing",
        "body":  "MISS expect explain  got unsure   gap 0.006  What changes can be made to load_stops so it does not get this error?\nok   expect explain  got explain  gap 0.024  What changes can be made to load_stops so it does not get this error?"
    }
];
const assignments = [
  {
    id:"assignment-1",
    title:"Assignment 1 — Auditable AI Token Usage Analysis",
    image:"Summary Output.png",
    alt:"Expected and actual totals match for 16 sessions and 3,597 tokens, including 1,362 query tokens and 2,235 response tokens.",
    body:"One failure I had while doing this assignment was figuring out how to append or add to a dictionary. Since it has been a while since I coded on Python, I forgot that we had to initialize the dictionary using the curly brackets, {}, beforehand instead of assigning it as a dict. To correct this, I just did a simple Google search and ended up finding my answer through Google's AI Overview. With this being said, I did not have a conversation with any AI tool to help me on this assignment. The most help I got from AI was searching up my problem and seeing what Google's AI Overview had to say."
  },
  {
    id:"assignment-2",
    title:"Assignment 2 — Build Your Own LLM Chat App",
    image:"image.png",
    alt:"The iHelp chat interface shows model settings, a two-turn conversation, and token and cost estimates.",
    sketch:"Chatbot Sketch.pdf",
    body:""
  },
  {
    id:"assignment-3",
    title:"Assignment 3 — Test and Restructure Your Chat App",
    image:"image.png",
    alt:"The chatbot recalls that the user’s favorite color is red when asked in a follow-up message.",
    body:"For this check, I am supposed to send my chatbot a message allowing it to remember something I say and have it repeat it back to me in a later message. The expected result is for it to return what I told it to remember. As expected, I told the agent my favorite color is red and when asked for my favorite color, it told me it was red. This screenshot is the proof:"
  }
];
