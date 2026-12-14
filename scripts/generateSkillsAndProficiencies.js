// const SKILLS = [
//     {
//         title: "JavaScript",
//         cursiveTitle: "",
//         en: "Most experience in this, used it actively since around 2022",
//         sv: "Mest erfarenhet med denna, använt aktivt sedan ungefär 2022",
//     },
//     {
//         title: "HTML",
//         cursiveTitle: "",
//         en: "Used actively since around 2022 together with JS",
//         sv: "Använt aktivt sedan ungefär 2022 tillsammans med JS",
//     },
//     {
//         title: "CSS",
//         cursiveTitle: "",
//         en: "Used since around 2022 together with HTML",
//         sv: "Använt sedan ungefär 2022 tillsammans med HTML",
//     },
//     {
//         title: "TypeScript",
//         cursiveTitle: "(tsx)",
//         en: "Primarly used when creating Playwright tests and while using the Next.js framework",
//         sv: "Primärt använts vid skapandet av Playwright tester och med Next.js framework",
//     },
//     {
//         title: "Python",
//         cursiveTitle: "",
//         en: "My first real programming language, always comfortable when using",
//         sv: "Mitt första riktiga programmeringsspråk, alltid bekväm att använda",
//     },
//     {
//         title: "Java",
//         cursiveTitle: "",
//         en: "Basic knowledge",
//         sv: "Grundläggande kunskaper",
//     },
//     {
//         title: "GDShader",
//         cursiveTitle: "",
//         en: "Created a collection of different shaders for a Godot game",
//         sv: "Gjort en samling olika shaders till ett Godot spel",
//     },
// ];

var skills = [];
var professions = [];

async function loadJson(file) {
    const response = await fetch(file);
    if (!response.ok) {
        console.error(`${response.status} ${response.statusText}`);
        return;
    }
    const data = await response.json();
    return data;
}


// const PROFESSIONS = [
//     {
//         title: "Git",
//         cursiveTitle: "(GitHub)",
//         en: "Essential basic knowledge and prefers branches and conventional commits",
//         sv: "Väsentlig grundkunskap och föredrar branches samt conventional commits",
//     },
//     {
//         title: "Node",
//         cursiveTitle: "",
//         en: "Practical experience through Playwright, Next.js and npm",
//         sv: "Praktisk erfarenhet från Playwright, Next.js och npm",
//     },
//     {
//         title: "Playwright",
//         cursiveTitle: "",
//         en: "Written a collection of web tests",
//         sv: "Skrivit en samling webbtester",
//     },
//     {
//         title: "Next.js",
//         cursiveTitle: "",
//         en: "Used as the main framework for a couple of web projects",
//         sv: "Använt som huvud framework för ett par webb project",
//     },
//     {
//         title: "React",
//         cursiveTitle: "",
//         en: "Experience from Next.js",
//         sv: "Erfarenhet från Next.js",
//     },
//     {
//         title: "Tailwind",
//         cursiveTitle: "",
//         en: "Basic knowledge from standalone usage, mainly from Next.js projects",
//         sv: "Grundläggande kunskap från enskilt användande, huvudsakligen från Next.js projekt",
//     },
//     {
//         title: "Windows",
//         cursiveTitle: "(10 / 11)",
//         en: "Main OS",
//         sv: "Huvudsakligt OS",
//     },
//     {
//         title: "Linux",
//         cursiveTitle: "(Ubuntu / Mint)",
//         en: "Experience through school and my server computer",
//         sv: "Erfarenhet från skolan och min serverdator",
//     },
//     {
//         title: "Autodesk - Fusion",
//         cursiveTitle: "",
//         en: "Basic knowledge, moved on to Inventor",
//         sv: "Grundläggande kunskap, bytte till Inventor",
//     },
//     {
//         title: "Autodesk - Inventor",
//         cursiveTitle: "",
//         en: "Most of my CAD projects are made in Inventor",
//         sv: "Majoriteten av mina CAD project är gjorda i Inventor",
//     },
//     {
//         title: "Scrum",
//         cursiveTitle: "",
//         en: "Practical experience through my upper secondary school engineer education",
//         sv: "Praktisk erfarenhet från min gymnasieingenjörs utbildning",
//     },
// ];

function createListItem(title, cursiveTitle = "", en, sv) {
    const li = document.createElement("li");

    li.innerHTML = `
        <details>
            <summary>${title}${cursiveTitle ? ` <i>${cursiveTitle}</i>` : ""}</summary>
            <p>
                <span class="lang">
                    ${en}
                </span>
                <span class="lang visible-toggle">
                    ${sv}
                </span>
            </p>
        </details>
    `
    return li;
}

async function generateSkillsList() {
    if (skills.length === 0) {
        skills = await loadJson("/data/skills.json");
    }

    const skillsList = document.getElementById("skills-list");

    for (const skill of skills.skills) {
        const title = skill.title;
        const cursiveTitle = skill.cursiveTitle;
        const en = skill.en;
        const sv = skill.sv;

        skillsList.appendChild(createListItem(title, cursiveTitle, en, sv));
    }
}

async function generateProfessionsList() {
    if (professions.length === 0) {
        professions = await loadJson("/data/professions.json");
    }

    const professionsList = document.getElementById("professions-list");

    for (const profession of professions.professions) {
        const title = profession.title;
        const cursiveTitle = profession.cursiveTitle;
        const en = profession.en;
        const sv = profession.sv;

        professionsList.appendChild(createListItem(title, cursiveTitle, en, sv));
    }
}