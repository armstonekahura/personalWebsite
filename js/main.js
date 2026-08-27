// ==========================================
// SUPABASE CONFIGURATION
// ==========================================

const SUPABASE_URL =
    "https://xvoszarnmifdwqgkazsr.supabase.co";

const SUPABASE_ANON_KEY =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh2b3N6YXJubWlmZHdxZ2thenNyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY3OTgyODEsImV4cCI6MjA5MjM3NDI4MX0.BFY0_ff_C-gJ7HFMqP835npZQ1PZ3Fo1E5soJlvqU6M";


const supabaseClient =
    supabase.createClient(
        SUPABASE_URL,
        SUPABASE_ANON_KEY
    );


// ==========================================
// INITIALIZE WEBSITE
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Website initialized.");

    loadProfile();
    loadSkills();
    loadProjects();

});


// ==========================================
// LOAD PROFILE
// ==========================================

async function loadProfile() {

    try {

        const { data, error } =
            await supabaseClient
                .from("profiles")
                .select("*")
                .limit(1)
                .single();


        if (error) {

            console.error(
                "Error loading profile:",
                error
            );

            return;
        }


        console.log(
            "Profile loaded:",
            data
        );


        displayProfile(data);


    } catch (error) {

        console.error(
            "Unexpected error loading profile:",
            error
        );

    }

}


// ==========================================
// DISPLAY PROFILE
// ==========================================

function displayProfile(profile) {

    // --------------------------------------
    // HERO
    // --------------------------------------

    const nameElement =
        document.getElementById("profile-name");

    const titleElement =
        document.getElementById("profile-title");

    const taglineElement =
        document.getElementById("profile-tagline");

    const imageElement =
        document.getElementById("profile-image");


    if (nameElement) {

        nameElement.textContent =
            `${profile.surname} ${profile.first_name}`;

    }


    if (titleElement) {

        titleElement.textContent =
            profile.professional_title || "";

    }


    if (taglineElement) {

        taglineElement.textContent =
            profile.tagline || "";

    }


    if (
        imageElement &&
        profile.profile_image_url
    ) {

        imageElement.src =
            profile.profile_image_url;

    }


    // --------------------------------------
    // ABOUT
    // --------------------------------------

    const aboutElement =
        document.getElementById("profile-about");


    if (aboutElement) {

        aboutElement.textContent =
            profile.about || "";

    }


    // --------------------------------------
    // GITHUB
    // --------------------------------------

    const githubLink =
        document.getElementById("github-link");


    if (
        githubLink &&
        profile.github_url
    ) {

        githubLink.href =
            profile.github_url;

    }


    // --------------------------------------
    // LINKEDIN
    // --------------------------------------

    const linkedinLink =
        document.getElementById("linkedin-link");


    if (
        linkedinLink &&
        profile.linkedin_url
    ) {

        linkedinLink.href =
            profile.linkedin_url;

    }


    // --------------------------------------
    // EMAIL
    // --------------------------------------

    const emailLink =
        document.getElementById("email-link");


    if (
        emailLink &&
        profile.email
    ) {

        emailLink.href =
            `mailto:${profile.email}`;

    }

}


// ==========================================
// LOAD SKILLS
// ==========================================

async function loadSkills() {

    const container =
        document.getElementById("skills-container");


    if (!container) {
        return;
    }


    try {

        const { data, error } =
            await supabaseClient
                .from("skills")
                .select("*")
                .order(
                    "display_order",
                    { ascending: true }
                );


        if (error) {

            console.error(
                "Error loading skills:",
                error
            );


            container.innerHTML = `
                <p class="col-span-full text-center text-color-text-dark">
                    Unable to load skills.
                </p>
            `;

            return;
        }


        console.log(
            "Skills loaded:",
            data
        );


        displaySkills(data);


    } catch (error) {

        console.error(
            "Unexpected error loading skills:",
            error
        );

    }

}


// ==========================================
// DISPLAY SKILLS
// ==========================================

function displaySkills(skills) {

    const container =
        document.getElementById("skills-container");


    if (!container) {
        return;
    }


    if (
        !skills ||
        skills.length === 0
    ) {

        container.innerHTML = `
            <p class="col-span-full text-center text-color-text-dark">
                Skills will be added soon.
            </p>
        `;

        return;
    }


    container.innerHTML = skills.map(skill => `

        <div
            class="group p-6 rounded-lg bg-color-primary border border-color-text-mary/30 hover:border-color-text-mary transition duration-200"
        >

            <div class="flex items-center gap-3 mb-4">

                ${
                    skill.icon
                    ? `
                        <span class="text-2xl">
                            ${escapeHTML(skill.icon)}
                        </span>
                      `
                    : ""
                }

                <h3 class="text-lg font-semibold text-color-text-light">
                    ${escapeHTML(skill.name)}
                </h3>

            </div>


            <p class="text-sm text-color-text-dark mb-4">
                ${escapeHTML(
                    skill.description ||
                    skill.category ||
                    ""
                )}
            </p>


            <span class="text-xs text-color-text-mary">
                ${escapeHTML(
                    skill.category || ""
                )}
            </span>

        </div>

    `).join("");

}

// ==========================================
// LOAD PROJECTS
// ==========================================

async function loadProjects() {

    const container =
        document.getElementById("projects-container");


    if (!container) {
        return;
    }


    try {

        const { data, error } =
            await supabaseClient
                .from("projects")
                .select("*")
                .eq("featured", true)
                .order(
                    "display_order",
                    { ascending: true }
                );


        if (error) {

            console.error(
                "Error loading projects:",
                error
            );


            container.innerHTML = `
                <p class="col-span-full text-center text-color-text-dark">
                    Unable to load projects.
                </p>
            `;

            return;
        }


        console.log(
            "Projects loaded:",
            data
        );


        displayProjects(data);


    } catch (error) {

        console.error(
            "Unexpected error loading projects:",
            error
        );

    }

}


// ==========================================
// DISPLAY PROJECTS
// ==========================================

function displayProjects(projects) {

    const container =
        document.getElementById("projects-container");


    const emptyMessage =
        document.getElementById("projects-empty");


    if (!container) {
        return;
    }


    // --------------------------------------
    // EMPTY STATE
    // --------------------------------------

    if (!projects || projects.length === 0) {

        container.innerHTML = "";

        if (emptyMessage) {
            emptyMessage.classList.remove("hidden");
        }

        return;
    }


    if (emptyMessage) {
        emptyMessage.classList.add("hidden");
    }


    // --------------------------------------
    // PROJECT CARDS
    // --------------------------------------

    container.innerHTML = projects.map(project => {

        const technologies =
            Array.isArray(project.technologies)
                ? project.technologies
                : [];


        // Format project date

        let formattedDate = "";

        if (project.project_date) {

            const date =
                new Date(project.project_date);

            formattedDate =
                date.toLocaleDateString(
                    "en-US",
                    {
                        year: "numeric",
                        month: "short"
                    }
                );

        }


        // Status

        const status =
            project.status
                ? project.status.replace(
                    /^./,
                    letter => letter.toUpperCase()
                )
                : "";


        return `

            <article
                class="group overflow-hidden rounded-lg bg-color-primary border border-color-text-mary/30 hover:border-color-text-mary transition-all duration-300 hover:-translate-y-1 shadow-xl"
            >


                <!-- ==================================
                     PROJECT IMAGE
                =================================== -->

                <div class="relative h-48 overflow-hidden">

                    ${
                        project.image_url
                        ? `

                            <img
                                src="${escapeHTML(project.image_url)}"
                                alt="${escapeHTML(project.title)}"
                                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                loading="lazy"
                            >

                          `
                        : `

                            <div
                                class="w-full h-full flex items-center justify-center bg-color-background"
                            >

                                <span
                                    class="text-color-text-mary text-4xl font-bold"
                                >
                                    &lt;/&gt;
                                </span>

                            </div>

                          `
                    }


                    <!-- Status Badge -->

                    ${
                        status
                        ? `

                            <span
                                class="absolute top-3 right-3 px-3 py-1 rounded-full bg-color-background/95 text-color-text-mary text-xs"
                            >
                                ${escapeHTML(status)}
                            </span>

                          `
                        : ""
                    }

                </div>


                <!-- ==================================
                     PROJECT CONTENT
                =================================== -->

                <div class="p-6">


                    <!-- Category -->

                    ${
                        project.category
                        ? `

                            <p
                                class="text-xs text-color-text-mary uppercase tracking-wider mb-2"
                            >
                                ${escapeHTML(project.category)}
                            </p>

                          `
                        : ""
                    }


                    <!-- Title -->

                    <h3
                        class="text-xl font-semibold text-color-text-light mb-3"
                    >
                        ${escapeHTML(project.title)}
                    </h3>


                    <!-- Description -->

                    <p
                        class="text-sm text-color-text-dark leading-relaxed mb-4"
                    >
                        ${escapeHTML(project.description || "")}
                    </p>


                    <!-- Role -->

                    ${
                        project.role
                        ? `

                            <p
                                class="text-sm text-color-text-dark mb-3"
                            >
                                <span class="text-color-text-mary">
                                    Role:
                                </span>

                                ${escapeHTML(project.role)}
                            </p>

                          `
                        : ""
                    }


                    <!-- Date -->

                    ${
                        formattedDate
                        ? `

                            <p
                                class="text-xs text-color-text-dark mb-4"
                            >
                                ${escapeHTML(formattedDate)}
                            </p>

                          `
                        : ""
                    }


                    <!-- Technologies -->

                    ${
                        technologies.length
                        ? `

                            <div
                                class="flex flex-wrap gap-2 mb-6"
                            >

                                ${technologies.map(technology => `

                                    <span
                                        class="px-3 py-1 text-xs rounded-full bg-color-background text-color-text-dark"
                                    >
                                        ${escapeHTML(technology)}
                                    </span>

                                `).join("")}

                            </div>

                          `
                        : ""
                    }


                    <!-- ==================================
                         PROJECT LINKS
                    =================================== -->

                    <div class="flex flex-wrap gap-3">


                        ${
                            project.github_url
                            ? `

                                <a
                                    href="${escapeHTML(project.github_url)}"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    class="px-4 py-2 rounded-md border border-color-text-mary text-color-text-mary hover:bg-color-text-mary hover:text-color-primary transition duration-200 text-sm"
                                >
                                    GitHub
                                </a>

                              `
                            : ""
                        }


                        ${
                            project.live_url
                            ? `

                                <a
                                    href="${escapeHTML(project.live_url)}"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    class="px-4 py-2 rounded-md bg-color-secondary text-color-text-light hover:opacity-80 transition duration-200 text-sm"
                                >
                                    Live Demo
                                </a>

                              `
                            : ""
                        }

                    </div>

                </div>

            </article>

        `;

    }).join("");

}


// ==========================================
// ESCAPE HTML
// ==========================================

function escapeHTML(value) {

    const div =
        document.createElement("div");

    div.textContent =
        value ?? "";

    return div.innerHTML;

}