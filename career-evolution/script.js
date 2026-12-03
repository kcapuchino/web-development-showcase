
(() => {

  /* =====================================
     CAREER DATA
  ===================================== */

  const milestones = [

    {
  year: "2003",
  period: "2003–2010",
  label: "Foundations",
  title: "Creativity meets entrepreneurship.",

  description:
    "My creative career began behind the salon chair. Through cosmetology and independent business ownership, I developed a foundation in color theory, composition, creative problem-solving and understanding individual needs. These principles continue to shape my approach to design today.",

  skills: [
    "Color Theory",
    "Visual Composition",
    "Creative Problem-Solving",
    "Client Experience",
    "Entrepreneurship"
  ],

  folder: "01-creative-foundations",

  images: [
  ["salon.jpg", "Independent salon career and entrepreneurship"],
  ["creative-color.jpg", "Experimental color inspired by sand art"],
  ["hair-design.jpg", "Sculptural styling and visual composition"],
  ["color-blending.jpg", "Creative color blending and tonal transitions"]
]
},

    {
  year: "2009",
  period: "20109",
  label: "Product",
  title: "Turning ideas into products.",

  description:
    "Through Hair-Sass, I explored physical product development, creating handcrafted hair accessories while developing a brand identity, photographing products and exploring online marketplaces. This was an early step toward connecting creativity, business and digital commerce.",

  skills: [
    "Product Development",
    "Brand Identity",
    "Product Photography",
    "E-commerce",
    "Entrepreneurship"
  ],

  folder: "02-product-development",

  images: [
  ["branding.jpg", "Original Hair-Sass brand identity"],
  ["collection.jpg", "Handwoven ribbon headband"],
  ["flower.jpg", "Handcrafted floral accessory"],
  ["headband.jpg", "Decorative patterned headband"]
]
},
    {
  year: "2012",
  period: "2012–2016",
  label: "Fine Art",
  title: "Learning to see differently.",

  description:
    "My fine art education at Herron School of Art and Design expanded my creative practice through figurative art, photography, printmaking, mixed media and installation art. Exploring different materials, perspectives and concepts shaped my approach to visual storytelling, experimentation and creative problem-solving.",

  skills: [
    "Visual Storytelling",
    "Visual Composition",
    "Conceptual Thinking",
    "Photography",
    "Creative Experimentation"
  ],

  folder: "03-fine-art",

  images: [
    ["figurative.jpg", "Figurative art and visual storytelling"],
    ["photography.jpg", "Urban photography and perspective"],
    ["printmaking.jpg", "Layered color and geometric composition"],
    ["exhibition.jpg", "Fine art exhibition and installation"]
  ]
},

    {
      year: "2016",
      period: "2016–2021",
      label: "Commerce",
      title: "Connecting creativity and business.",
      description:
        "Product photography, digital merchandising and automation introduced me to the relationship between creative decisions, customer experiences and business performance.",

      skills: [
        "Photography",
        "Digital Merchandising",
        "Automation"
      ],

      folder: "04-digital-commerce",

      images: [
        ["studio.jpg", "Behind the scenes of commercial photography"],
        ["beach-products.jpg", "Lifestyle photography and product merchandising"],
        ["outdoor-products.jpg", "Environmental product photography"],
        ["seasonal-products.jpg", "Seasonal styling and visual storytelling"]
        ]
        },

    {
      year: "2021",
      period: "2021–2023",
      label: "UX Design",
      title: "Designing around human needs.",
      description:
        "User research, interface design and prototyping brought a more structured approach to solving problems and creating meaningful digital experiences.",

      skills: [
        "UX/UI",
        "Research",
        "Prototyping",
        "Design Systems"
      ],

      folder: "05-experience-design",

      images: [
    ["bona-web.jpg", "Responsive website design and brand consistency"],
    ["learning-platform.jpg", "Digital learning experiences and interaction design"],
    ["information-architecture.jpg", "Information architecture and navigation strategy"],
    ["workflow.jpg", "Operational workflows and process optimization"]
    ]
    },

    {
  year: "2023",
  period: "2023",
  label: "Brand Design",
  title: "Building a brand with purpose.",

  description:
    "Enchanted Capuchino brought together illustration, merchandise design, brand identity, e-commerce and digital marketing to explore the intersection of creativity, business and sustainable living.",

  skills: [
    "Brand Identity",
    "Illustration",
    "Merchandise Design",
    "Digital Marketing",
    "E-commerce"
  ],

  folder: "07-brand-development",

  images: [
  ["brand-moodboard.jpg", "Brand identity and visual direction"],
  ["brand-campaign.jpg", "Lifestyle merchandise and brand campaign"],
  ["social-campaign.jpg", "Educational social media campaign"],
  ["botanical.jpg", "Botanical illustration and apparel design"]
]
},
{
  year: "You Are Here",
  period: "Now & Beyond",
  label: "Innovation",
   title: "Designing what's next.",
  description:
    "Bringing together two decades of creative, strategic and technical experience, I'm exploring the intersection of design, software and emerging technologies. My next chapter is focused on building intelligent digital experiences, solving complex problems and turning innovative ideas into meaningful solutions.",

  skills: [
    "Digital Experience Design",
    "Creative Technology",
    "Software Development",
    "Systems Thinking",
    "AI Innovation"
  ],

  folder: "06-digital-innovation",

  images: [
    ["website-design.jpg", "Enterprise digital experiences"],
    ["staff-portal-analytics.jpg", "Data-driven digital strategy"],

    ["budget-data.jpg", "Complex information visualization"],
    ["sitewise-dashboard.jpg", "AI-assisted software development"]
  ]
}
  ];


  /* =====================================
     ELEMENTS
  ===================================== */

  const timeline = document.getElementById("career-timeline");

  if (!timeline) return;

  const year = document.getElementById("career-year");
  const title = document.getElementById("career-title");
  const description = document.getElementById("career-description");
  const skills = document.getElementById("career-skills");
  const gallery = document.getElementById("career-gallery");

  const lightbox = document.getElementById("career-lightbox");
  const preview = document.getElementById("career-preview");
  const caption = document.getElementById("career-caption");

  let activeIndex = milestones.length - 1;
  let lastImageButton = null;


  /* =====================================
     BUILD TIMELINE
  ===================================== */

  milestones.forEach((milestone, index) => {

    const button = document.createElement("button");

    button.type = "button";
    button.className = "career-milestone";

    button.setAttribute("aria-pressed", "false");

    button.innerHTML = `
      <span class="career-dot" aria-hidden="true"></span>
      <strong>${milestone.year}</strong>
      <small>${milestone.label}</small>
    `;

    button.addEventListener("click", () => {
      renderMilestone(index);
    });

    timeline.appendChild(button);

  });


  /* =====================================
     RENDER SELECTED MILESTONE
  ===================================== */

  function renderMilestone(index) {

    activeIndex = index;

    const milestone = milestones[index];

    year.textContent = milestone.period;
    title.textContent = milestone.title;
    description.textContent = milestone.description;

    skills.replaceChildren();

    milestone.skills.forEach(skill => {

      const tag = document.createElement("span");

      tag.className = "career-skill";
      tag.textContent = skill;

      skills.appendChild(tag);

    });

    gallery.replaceChildren();

    milestone.images.forEach(([file, label]) => {

      const button = document.createElement("button");

      button.type = "button";
      button.className = "career-image";

      button.setAttribute(
        "aria-label",
        `Enlarge ${label}`
      );

      const img = document.createElement("img");

      img.alt = label;

      img.addEventListener("error", () => {

        const placeholder = document.createElement("div");

        placeholder.className = "career-placeholder";
        placeholder.textContent = label;

        button.replaceWith(placeholder);

      }, { once: true });

      button.appendChild(img);
      gallery.appendChild(button);

      img.src =
        `./career-evolution/images/${milestone.folder}/${file}`;

      button.addEventListener("click", () => {

        if (!img.naturalWidth) return;

        lastImageButton = button;

        preview.src = img.src;
        preview.alt = label;
        caption.textContent = label;

        lightbox.showModal();

      });

    });

    timeline.querySelectorAll("button")
      .forEach((button, i) => {

        button.classList.toggle(
          "is-active",
          i === index
        );

        button.setAttribute(
          "aria-pressed",
          String(i === index)
        );

      });

  }


  /* =====================================
     KEYBOARD NAVIGATION
  ===================================== */

  timeline.addEventListener("keydown", event => {

    let index = activeIndex;

    switch (event.key) {

      case "ArrowLeft":
        index--;
        break;

      case "ArrowRight":
        index++;
        break;

      case "Home":
        index = 0;
        break;

      case "End":
        index = milestones.length - 1;
        break;

      default:
        return;

    }

    event.preventDefault();

    index = Math.max(
      0,
      Math.min(index, milestones.length - 1)
    );

    renderMilestone(index);

    timeline.querySelectorAll("button")[index].focus();

  });


  /* =====================================
     LIGHTBOX
  ===================================== */

  document.getElementById("career-close")
    .addEventListener("click", () => {

      lightbox.close();

    });

  lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
      lightbox.close();
    }

  });

  lightbox.addEventListener("close", () => {

    preview.removeAttribute("src");

    if (lastImageButton?.isConnected) {
      lastImageButton.focus();
    }

  });


  /* =====================================
     INITIALIZE
  ===================================== */

  renderMilestone(activeIndex);

})();
