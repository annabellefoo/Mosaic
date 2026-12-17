/* Project modals — copy and layout taken from the Figma modal frames (800px wide, scrolls inside).
   Block types:
     text   {sections:[{label, paras}]}            brand / task
     img    {h}                                    full-width image (736 wide)
     ci     {h, cap}                               full-width image with a caption under it
     p      {text, w}                              a loose paragraph between images
     group  {items:[...]}                          accomplishments + the media that follows (56px rhythm)
       sec  {label, paras}
       ci   {h, cap}
       row  {lh, cap, align}                      tall image left, square image + caption right
       pair {h, cap}                              two images side by side (356 each), optional caption
   Images are loaded from images/modal-<id>-hero.jpg and images/modal-<id>-1.jpg, -2.jpg ... in reading order.
*/
window.MODALS = {
  armadillo: {
    eyebrow: "An Elevated E-commerce Experience", title: "Armadillo Rugs", hg: 8,
    role: { label: "Pitch Work", cat: "pitch" }, timeline: "OCT 2025",
    blocks: [
      { t: "text", sections: [
        { label: "THE BRAND", paras: ["Armadillo is an Australian luxury rug brand known for its handcrafted rugs, considered materials, and attention to craftsmanship and elegance."] },
        { label: "THE TASK", paras: ["To explore how the brand’s luxury positioning could translate into a more elevated e-commerce experience, mirroring its emphasis on quality and timelessness."] }
      ] },
      { t: "img", h: 516 },
      { t: "group", items: [
        { t: "sec", label: "ACCOMPLISHMENTS", paras: [
          "The process included several rounds of design iterations, looking at other premium names and exploring distinct experiences that could refine the product discovery journey.",
          "I executed several design concepts for the Product Landing Page and Product Listing Pages for Desktop and Mobile, ensuring that it gave a refreshed experience yet retained the existing brand identity."
        ] },
        { t: "row", cap: "The goal was to let the product speak for itself, harnessing on the rich imagery of intricate textures.", align: "end" }
      ] },
      { t: "img", h: 516 },
      { t: "p", text: "Establishing a new grid system also helped to break the monotony of having similar sized product imagery throughout the whole site, allowing the visitor to breathe and browse with ease.", w: 546 },
      { t: "row", cap: "Overall, this initiative was about striking the right balance between imagery, product information, navigation, and storytelling.", align: "start" },
      { t: "img", h: 516 }
    ]
  },

  ethical: {
    eyebrow: "A Reimagined App", title: "Australian Ethical Super", hg: 0,
    role: { label: "Pitch Work", cat: "pitch" }, timeline: "MAY – DEC 2025",
    blocks: [
      { t: "text", sections: [
        { label: "THE BRAND", paras: ["Australian Ethical Super is a superannuation and investment provider focused on helping Australians grow their long-term savings through nature-positive and environmentally conscious investments."] },
        { label: "THE TASK", paras: ["A mobile app design exploration for Australian Ethical Super, focused on making long-term superannuation and investment management feel more accessible and engaging."] }
      ] },
      { t: "img", h: 516 },
      { t: "group", items: [
        { t: "sec", label: "ACCOMPLISHMENTS", paras: [
          "Designed key experiences including the dashboard for viewing balances, managing money and navigating investments, as well as features to reward long-term good behaviour such as Impact Highlights.",
          "The concept explored how the experience could move beyond the traditional, corporate feel of financial services — taking cues from consumer finance and digital products such as Robinhood, Coinbase and Spotify to create an interface with more personality."
        ] },
        { t: "row", cap: "Developed a more personality-driven visual language through colour, typography and interface details.", align: "end" }
      ] },
      { t: "img", h: 516 },
      { t: "p", text: "At the start, a few iterations were directed towards a more minimal approach and pops of vibrant colours which can be seen from the dashboard.", w: 546 },
      { t: "img", h: 516 },
      { t: "row", cap: "Overall, this initiative was about striking the right balance between imagery, product information, navigation, and storytelling.", align: "end" },
      { t: "img", h: 400 }
    ]
  },

  shaver: {
    eyebrow: "An Elevated E-commerce Experience", title: "Shaver Shop", hg: 0,
    role: { label: "Pitch Work", cat: "pitch" }, timeline: "OCT - NOV 2025",
    blocks: [
      { t: "text", sections: [
        { label: "THE BRAND", paras: ["Shaver Shop is Australia's leading retailer specialising in personal care products, offering shavers, trimmers, grooming tools and accessories from leading brands for men and women."] },
        { label: "THE TASK", paras: [
          "A UI design exploration focused on elevating Shaver Shop’s product detail page and creating a more premium e-commerce experience.",
          "The brief was not to rethink the content or information structure, but to improve the visual hierarchy, interface quality and overall perception of the product, reflecting the quality of the products being sold."
        ] }
      ] },
      { t: "img", h: 516 },
      { t: "group", items: [
        { t: "sec", label: "ACCOMPLISHMENTS", paras: [
          "Developed multiple PDP design directions focused on a premium, sophisticated and product-led aesthetic for Desktop and Mobile.",
          "These refinements covered visual and information hierarchy, typography balance and experimenting with product presentation to create a more elevated shopping experience."
        ] },
        { t: "ci", h: 516, cap: "Early thumbnail grid explorations." },
        { t: "ci", h: 516, cap: "Key colour to differentiate hero section." },
        { t: "ci", h: 516, cap: "Scrollable image gallery." },
        { t: "row", cap: "The updated PDP design prioritised sufficient breathing space to allow product imagery and information to shine though with clarity.", align: "end" }
      ] },
      { t: "ci", h: 516, cap: "Besides long folds of information, the new design explored a bento approach that highlighted main features, allowing potential buyers to make an informed decision from the get-go." },
      { t: "pair", h: 356, cap: "Product feature render exploration." },
      { t: "pair", h: 356, cap: "Another render focused on macro angles." },
      { t: "pair", h: 356, cap: "Product-in-use shots and cultural representation." },
      { t: "pair", h: 574, cap: "Product image to 360 product demo." },
      { t: "img", h: 516 }
    ]
  },

  eightcap: {
    eyebrow: "Web Design & Design System", title: "Eightcap", hg: 0,
    role: { label: "UI/UX", cat: "uiux" }, timeline: "NOV 2025 - FEB 2026",
    blocks: [
      { t: "text", sections: [
        { label: "THE BRAND", paras: ["Eightcap is a global online trading platform providing access to financial markets through a range of trading products and services such as cryptocurrencies, gold, stocks, and indices."] },
        { label: "THE TASK", paras: [
          "A website design and design system project focused on creating a scalable and consistent digital experience across its marketing and informational pages.",
          "The project covered the development of 11 website templates, supported by a foundational design system covering colour, spacing, typography and radius. The work was designed to give the client and development team a consistent set of building blocks that could scale across the wider website."
        ] }
      ] },
      { t: "img", h: 516 },
      { t: "group", items: [
        { t: "sec", label: "ACCOMPLISHMENTS", paras: [
          "Designed a dynamic and dedicated landing page template, enabling Eightcap to collaborate with partners and influencers through a consistent co-branded digital experience.",
          "This required building a consistent visual framework that would build credibility while accommodating different campaign identities."
        ] },
        { t: "ci", h: 516, cap: "Made to be responsive across Desktop, Tablet and Mobile, the template allows for customisation, ensuring that third-parties can infuse their own branding into the website." },
        { t: "ci", h: 516, cap: "The modular design covered flexible content sections spanning campaign introductions, challenges, articles and interactive experiences." },
        { t: "ci", h: 516, cap: "Another accomplishment was to grow Eightcap’s design system and ensure consistency was maintained. This entailed designing more components, and working closely with developers to communicate component requirements and interaction details." },
        { t: "row", cap: "Other areas covered a cookie consent design and live chat feature.", align: "start" }
      ] }
    ]
  },

  spotlight: {
    eyebrow: "EDM Design", title: "Spotlight", hg: 12,
    role: { label: "EDM", cat: "edm" }, timeline: "JAN 2026",
    blocks: [
      { t: "text", sections: [
        { label: "THE BRAND", paras: [
          "Spotlight is a home furnishing and lifestyle retailer offering a wide range of products for home improvement, décor, crafting and creative living.",
          "Its EDMs play an important role in communicating promotional campaigns, product offerings and customer lifecycle updates."
        ] },
        { label: "THE TASK", paras: [
          "The project involved a complete redesign of Spotlight's existing EDM templates to create a more flexible and modular system for campaign and lifecycle communications.",
          "The scope included developing 20 individual content modules that could be used across five EDM templates. These modules needed to be interchangeable and adaptable to different campaign objectives and communication needs, while reducing reliance on static image exports."
        ], tight: true }
      ] },
      { t: "img", h: 516 },
      { t: "group", items: [
        { t: "sec", label: "ACCOMPLISHMENTS", paras: [
          "Redesigned the existing EDM templates with a refreshed visual direction, improving the overall presentation and establishing a more consistent design approach across Spotlight's email communications.",
          "The EDMs needed to have reusable building blocks that could be combined and adapted to suit different campaign formats and communication needs such as VIP callouts, new product launches and Monday Madness discounts."
        ] },
        { t: "ci", h: 516, cap: "Made to be responsive across Desktop, Tablet and Mobile, the template allows for customisation, ensuring that third-parties can infuse their own branding into the website." },
        { t: "row", cap: "Many explorations were required for different types of elements like backgrounds and discount combination.", align: "start" }
      ] }
    ]
  },

  nissan: {
    eyebrow: "Campaign EDM Retainers", title: "Nissan", hg: 12,
    role: { label: "EDM", cat: "edm" }, timeline: "JAN 2026",
    blocks: [
      { t: "text", sections: [
        { label: "THE BRAND", paras: ["Nissan is a global automotive brand with a focus on delivering customer-centric experiences throughout the ownership journey. Its customer communications help strengthen relationships, encourage continued engagement and keep customers informed about relevant offers and benefits."] },
        { label: "THE TASK", paras: [
          "The project involved supporting Nissan's ongoing campaign EDM retainer, designing email communications based on individual campaign briefs and customer engagement objectives.",
          "The workflow involved reviewing briefs and supporting materials provided through Jira, identifying any missing information or assets, and collaborating with the copywriter in Figma to develop the first creative round."
        ] }
      ] },
      { t: "img", h: 516 },
      { t: "group", items: [
        { t: "sec", label: "ACCOMPLISHMENTS", paras: [
          "Developed EDM creatives for different campaigns such as Reconnect Revamp and Navara Stimulate. Different EDMs had different roles of reconnecting with loyal customers to upgrade their ride, find out about upcoming car launches or be part of test drives.",
          "The role also required working and collaborating closely with copywriters from AKQA, ensuring that both design and copy could intertwine to deliver a cohesive experience."
        ] },
        { t: "ci", h: 516, cap: ["Most of the EDMs used gifs to highlight movement and impact, brought to life by different parts of the vehicles.", "The templates were made using modular sections from the existing design system, maintaining a consistent visual identity and component usage throughout."] },
        { t: "img", h: 516 }
      ] }
    ]
  },

  kwench: {
    eyebrow: "Web Design", title: "KFC Kwench Microsite", hg: 12,
    role: { label: "UI/UX", cat: "uiux" }, timeline: "JAN - MAR 2026",
    blocks: [
      { t: "text", sections: [
        { label: "THE BRAND", paras: ["Who doesn’t know Finger Lickin’ Good chicken?"] },
        { label: "THE TASK", paras: [
          "But this time, the mission was to announce KFC’s new line of refreshing, quench-thirsting iced beverages: the Kwench lineup.",
          "This required a website launch that would grab attention and display the wide range of drinks available. Customers residing in Australia could also type in their location to find out where the drinks were available."
        ] }
      ] },
      { t: "img", h: 516 },
      { t: "group", items: [
        { t: "sec", label: "ACCOMPLISHMENTS", paras: [
          "Designed a bold, lively and intuitive microsite that accurately displayed the bright flavours of the Kwench lineup.",
          "Each drink had a description of its flavour notes along with its respective nutritional details. For such a visual-driven showcase, it was really refreshing to be able to use high-quality photography of the drinks instead of overly polished generated images."
        ] },
        { t: "img", h: 516 },
        { t: "pair", h: 574 },
        { t: "img", h: 516 }
      ] }
    ]
  },

  helium: {
    eyebrow: "Web Design & Rebranding", title: "KFC Helium + Loyalty", hg: 12,
    role: { label: "UI/UX", cat: "uiux" }, timeline: "FEB - JULY 2026",
    blocks: [
      { t: "text", sections: [
        { label: "THE BRAND", paras: ["KFC here, KFC there, KFC everywhere."] },
        { label: "THE TASK", paras: ["The Helium Project, an official term for KFC’s major rebranding entailed a whole reskin for the website and app. The main bulk of work included creating boilerplates, template creations, component updates and concept explorations."] }
      ] },
      { t: "img", h: 516 },
      { t: "group", items: [
        { t: "sec", label: "ACCOMPLISHMENTS", paras: [
          "Worked on crafting and executing many brand elements for KFC’s Loyalty module which included a lot of typographical explorations, visual treatments and journey refinements.",
          "KFC is such a familiar close-to-heart brand, and being able to work on it with the AKQA team for many months was a valuable and rewarding experience."
        ] },
        { t: "img", h: 516 },
        { t: "pair", h: 574 },
        { t: "p", text: "Given that the new look was heavily catered towards Gen Z’s, this allowed more room for edgier, fun and expressive visual experimentations for both the lifestyle photography and typographic usage.", w: 736 },
        { t: "img", h: 375 },
        { t: "img", h: 516 },
        { t: "img", h: 516 },
        { t: "pair", h: 574 }
      ] }
    ]
  }
};
