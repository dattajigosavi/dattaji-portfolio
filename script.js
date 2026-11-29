
/* =========================================
   DATTAJI GOSAVI — PORTFOLIO INTERACTIONS
========================================= */


/* -----------------------------------------
   1. MOBILE NAVIGATION
----------------------------------------- */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("show");

        const isOpen = navLinks.classList.contains("show");

        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    // Close menu when a navigation link is clicked

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("show");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

}


/* -----------------------------------------
   2. FOOTER YEAR
----------------------------------------- */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* -----------------------------------------
   3. ACADEMIC TAB CONTENT
----------------------------------------- */

const academicData = {

    
      education: {
          title: "Education",
          icon: "🎓",
          description: "Academic qualifications and the journey that shaped my engineering background.",
          cards: [
      
              {
                  category: "Postgraduate · Ongoing",
                  title: "M.Tech — Artificial Intelligence & Data Science",
                  subtitle: "Currently Pursuing",
                  description:
                      "Advanced studies in Artificial Intelligence and Data Science, exploring intelligent systems, machine learning and emerging technologies.",
                  extra: "Postgraduate Studies"
              },
      
              {
                  category: "Bachelor of Engineering",
                  title: "Electronics & Telecommunication Engineering",
                  subtitle: "Fr. Conceicao Rodrigues Institute of Technology",
                  description:
                      "Completed Bachelor of Engineering in Electronics & Telecommunication Engineering under the University of Mumbai.",
                  extra: "June 2021 · CGPI 9.14 · 82.24%"
              },
      
              {
                  category: "Higher Secondary · HSC",
                  title: "Higher Secondary Education",
                  subtitle: "85.6%",
                  description:
                      "Late Mrs. Housabai Jaypal Magdum Public High School, Kolhapur (CBSE)",
                  extra: "HSC"
              },
      
              {
                  category: "Secondary · SSC",
                  title: "Secondary School Education",
                  subtitle: "CGPA 9.6",
                  description:
                      "Completed secondary school education under the CBSE curriculum.",
                  extra: "Late Mrs. Housabai Jaypal Magdum Public High School, Kolhapur (CBSE)"
              }
      
          ]
      },


    
      research: {
          title: "Research",
          icon: "🔬",
          description: "Current research, technical focus and areas of academic exploration.",
          cards: [
      
              {
                  category: "M.Tech · Ongoing Research",
                  title: "Federated Learning Based Smart Agriculture using Edge AI and IoT",
                  subtitle: "Privacy-Aware · Distributed · Energy-Efficient Intelligence",
                  description:
                      "Researching a conceptual framework for intelligent smart agriculture integrating Federated Learning, Edge AI and IoT. The study focuses on distributed model learning, data privacy, reduced dependency on centralized processing and energy-aware intelligent agricultural systems.",
                  extra: "Research Status: Ongoing"
              },
      
              {
                  category: "Research Domain",
                  title: "Artificial Intelligence & Machine Learning",
                  subtitle: "Intelligent Learning Systems",
                  description:
                      "Exploring machine learning approaches, intelligent decision-making, predictive models, data-driven systems and AI-enabled applications."
              },
      
              {
                  category: "Research Domain",
                  title: "Federated Learning & Edge AI",
                  subtitle: "Distributed and Edge Intelligence",
                  description:
                      "Interest in decentralized machine learning, privacy-aware model training, edge-based inference, distributed computing and intelligent processing closer to data sources."
              },
      
              {
                  category: "Research Domain",
                  title: "Internet of Things & Embedded Systems",
                  subtitle: "Connected Systems and Intelligent Devices",
                  description:
                      "Exploring IoT architectures, embedded technologies, sensor-based monitoring, connected devices, real-time data acquisition and intelligent automation."
              },
      
              {
                  category: "Research Domain",
                  title: "Smart Agriculture & Sustainable Technology",
                  subtitle: "Technology for Agriculture and Sustainability",
                  description:
                      "Investigating technology-driven agricultural applications, smart monitoring, resource optimization, energy efficiency and sustainable engineering solutions."
              }
      
          ]
      },



          
      publications: {
          title: "Publications",
          icon: "📄",
          description: "Published research, engineering applications and technical contributions.",
          cards: [
      
              {
                  category: "Journal Publication · April 2025",
                  title: "Solar Power Inverter",
                  subtitle: "IJARSCT",
                  description:
                      "Research on solar power inverter technology and its role in solar energy conversion and electrical applications.",
                  extra: "Vol. 5, Issue 1 · DOI: 10.48175/IJARSCT-24805"
              },
      
              {
                  category: "Journal Publication · April 2025",
                  title: "Energy Generation Using Conveyor Belt",
                  subtitle: "IJARSCT",
                  description:
                      "Engineering study exploring energy generation through a conveyor belt mechanism and its potential energy-harvesting application.",
                  extra: "Vol. 5, Issue 3 · DOI: 10.48175/IJARSCT-25066"
              },
      
              {
                  category: "Journal Publication · April 2025",
                  title: "Plastic Waste Management",
                  subtitle: "IJARSCT",
                  description:
                      "Technical contribution focused on plastic waste management and approaches towards addressing environmental waste challenges.",
                  extra: "Vol. 5, Issue 4 · DOI: 10.48175/IJARSCT-25117"
              },
      
              {
                  category: "Journal Publication · April 2025",
                  title: "Solar Operated Agriculture Spray Pump",
                  subtitle: "IJSDR",
                  description:
                      "An engineering project focused on a solar-operated agricultural spray pump, combining solar energy with agricultural spraying applications.",
                  extra: "Vol. 10, Issue 4 · Paper ID: IJSDR2504038"
              },
      
              {
                  category: "Journal Publication · March 2026",
                  title: "Smart Helmet System for Road Safety",
                  subtitle: "IJVRA",
                  description:
                      "Technical work addressing smart helmet technology and intelligent safety approaches for road users.",
                  extra: "Paper ID: IJVRA2603890"
              },
      
              {
                  category: "Conference / Publication · 2026",
                  title: "A Case Study on Piezoelectric Road in Kolhapur City",
                  subtitle: "IJSREM · AITCON 2K26",
                  description:
                      "A case study exploring piezoelectric road technology and its potential for energy generation and application in the urban context of Kolhapur City.",
                  extra: "DOI: 10.55041/ijsrem.AITCON041"
              }
      
          ]
      },


   
      conferences: {
          title: "Conferences",
          icon: "🏛️",
          description: "Research presentations, conference participation and academic engagement.",
          cards: [
      
              {
                  category: "Research Paper Presentation · October 2026",
                  title: "Hierarchical Federated Learning with Edge AI and IoT for Smart Agriculture",
                  subtitle: "1st International Conference on Intelligent Networking, Computing, and Data Science (ICINCDS 2026)",
                  description:
                      "Presented research exploring challenges, a conceptual framework and research directions for hierarchical federated learning integrated with Edge AI and IoT in smart agriculture.",
                  extra: "30–31 October 2026 · Rademics Research Institute"
              },
      
              {
                  category: "International Research Forum · October 2019",
                  title: "43rd Meeting of Wireless World Research Forum (WWRF)",
                  subtitle: "Research & Technical Participation",
                  description:
                      "Participation and co-author activity associated with the 43rd Meeting of the Wireless World Research Forum, engaging with research and developments in wireless communication technologies.",
                  extra: "9–10 October 2019"
              }
      
          ]
      },



       projects: {
       title: "Projects",
       icon: "⚙️",
       description: "Engineering projects, innovative concepts and practical technology development.",
       cards: [
   
           {
               category: "Road Safety · Electronics",
               title: "Driver Drowsiness Detection",
               subtitle: "Intelligent Driver Safety System",
               description:
                   "An engineering project focused on driver drowsiness detection, exploring technology-based approaches to identify signs of fatigue and improve road safety.",
               extra: "Road Safety Innovation"
           },
   
           {
               category: "Engineering Education · Hardware",
               title: "Trainer Kit for Linear Integrated Circuits Experiments",
               subtitle: "Electronics Laboratory Learning Platform",
               description:
                   "A laboratory trainer kit developed to support practical learning of linear integrated circuits through hands-on experimentation, circuit testing and electronics laboratory activities.",
               extra: "Educational Hardware Development"
           },
   
           {
               category: "Innovation · Sustainable Technology",
               title: "Eco-Friendly Smart Shoe",
               subtitle: "Sustainable Wearable Concept",
               description:
                   "An innovative footwear concept exploring the integration of technology, wearable applications and eco-friendly design principles.",
               extra: "Sustainable Engineering Concept"
           },
   
           {
               category: "Electronics · Creative Design",
               title: "Diwali Decoration Lamp Using LEDs to Create a Pattern",
               subtitle: "Pattern-Based LED Lighting",
               description:
                   "A decorative electronics project using LEDs to create attractive lighting patterns, combining basic electronic concepts with creative lighting design for festive decoration.",
               extra: "LED Pattern Design"
           }
   
       ]
   },

       achievements: {
       title: "Achievements",
       icon: "🏆",
       description: "Recognition, leadership, innovation and contributions to academic and professional activities.",
       cards: [
   
           {
               category: "Innovation · Recognition",
               title: "Runner-up — Innovation for Environment",
               subtitle: "Department Mini Project Competition",
               description:
                   "Recognized as runner-up for an innovative environmental-focused project, demonstrating creativity, problem-solving and an interest in sustainable engineering solutions.",
               extra: "Competition Recognition"
           },
   
           {
               category: "Academic Service · Peer Review",
               title: "Research Paper Reviewer",
               subtitle: "IEEE ICBDS 2025",
               description:
                   "Contributed to the academic peer-review process through research paper reviewing, supporting the evaluation of research quality and scholarly contributions.",
               extra: "Certificate of Appreciation · 30 October – 1 November 2025"
           },
   
           {
               category: "Leadership · Student Organization",
               title: "Joint Secretary — IETE-ETSA College Council",
               subtitle: "June 2018 – March 2019",
               description:
                   "Served as Joint Secretary of the IETE-ETSA College Council, contributing to student organization activities, coordination and leadership responsibilities.",
               extra: "Student Leadership"
           },
   
           {
               category: "Leadership · Student Organization",
               title: "Member — ETSA College Council",
               subtitle: "June 2019 – March 2020",
               description:
                   "Participated as a member of the ETSA College Council, contributing to student activities, departmental engagement and college-level initiatives.",
               extra: "Student Council Participation"
           }
   
       ]
   },
   
};


/* -----------------------------------------
   4. RENDER ACADEMIC CARDS
----------------------------------------- */

const academicContent = document.getElementById("academicContent");
const academicTabs = document.querySelectorAll(".academic-tab");


function renderAcademic(category) {

    if (!academicContent) return;

    const section = academicData[category];

    if (!section) return;

    let cardsHTML = section.cards.map(card => {

        return `
            <article class="academic-card">

                <div class="academic-card-top">
                    <span class="academic-card-category">
                        ${card.category || ""}
                    </span>
                    <span class="academic-card-icon">
                        ${section.icon}
                    </span>
                </div>

                <h3>${card.title}</h3>

                <h4>${card.subtitle || ""}</h4>

                <p>${card.description || ""}</p>

                ${
                    card.extra
                    ? `<div class="academic-card-extra">${card.extra}</div>`
                    : ""
                }

            </article>
        `;

    }).join("");


    academicContent.innerHTML = `

        <div class="academic-section-intro">

            <h2>${section.title}</h2>

            <p>${section.description}</p>

        </div>

        <div class="academic-card-grid">

            ${cardsHTML}

        </div>

    `;

}


academicTabs.forEach(tab => {

    tab.addEventListener("click", () => {

        academicTabs.forEach(item => {
            item.classList.remove("active");
        });

        tab.classList.add("active");

        const category = tab.dataset.category;

        renderAcademic(category);

    });

});


/* Initial academic tab */

renderAcademic("education");


/* -----------------------------------------
   5. SCROLL REVEAL ANIMATION
----------------------------------------- */

const revealElements = document.querySelectorAll(
    ".section-heading, .about-grid, .feature-card, .beyond-card, .contact-box"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});


const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


revealElements.forEach(element => {
    revealObserver.observe(element);
});


/* -----------------------------------------
   6. BUTTON & LINK FEEDBACK
----------------------------------------- */

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("mouseenter", () => {
        button.style.transition = "all 0.3s ease";
    });

});


/* -----------------------------------------
   7. HERO VISUAL INTERACTION
----------------------------------------- */

const heroVisual = document.querySelector(".hero-visual");

if (heroVisual && window.matchMedia("(hover: hover)").matches) {

    heroVisual.addEventListener("mousemove", (event) => {

        const rect = heroVisual.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        const orbitOne = heroVisual.querySelector(".orbit-one");
        const orbitTwo = heroVisual.querySelector(".orbit-two");

        if (orbitOne) {
            orbitOne.style.transform =
                `rotate(${x * 25}deg) translate(${(x - 0.5) * 8}px, ${(y - 0.5) * 8}px)`;
        }

        if (orbitTwo) {
            orbitTwo.style.transform =
                `rotate(${y * 25}deg) translate(${(0.5 - x) * 8}px, ${(0.5 - y) * 8}px)`;
        }

    });

    heroVisual.addEventListener("mouseleave", () => {

        const orbitOne = heroVisual.querySelector(".orbit-one");
        const orbitTwo = heroVisual.querySelector(".orbit-two");

        if (orbitOne) orbitOne.style.transform = "";
        if (orbitTwo) orbitTwo.style.transform = "";

    });

}


/* -----------------------------------------
   8. CONSOLE MESSAGE
----------------------------------------- */

console.log(
    "%c Welcome to Dattaji Gosavi's Portfolio 🌿 ",
    "background: #174d3b; color: white; padding: 10px; border-radius: 5px;"
);
