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
    loadEducation();
    loadExperience();
    loadCV()
    
    submitContactForm()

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

        // --------------------------------------
    // CONTACT EMAIL
    // --------------------------------------

    const contactEmail =
        document.getElementById("contact-email");

    const contactEmailText =
        document.getElementById("contact-email-text");


    if (contactEmail && profile.email) {

        contactEmail.href =
            `mailto:${profile.email}`;

    }


    if (contactEmailText) {

        contactEmailText.textContent =
            profile.email || "Email unavailable";

    }


    // --------------------------------------
    // CONTACT PHONE
    // --------------------------------------

    const contactPhone =
        document.getElementById("contact-phone");

    const contactPhoneText =
        document.getElementById("contact-phone-text");


    if (contactPhone && profile.phone) {

        contactPhone.href =
            `tel:${profile.phone}`;

    }


    if (contactPhoneText) {

        contactPhoneText.textContent =
            profile.phone || "Phone unavailable";

    }


    // --------------------------------------
    // CONTACT LINKEDIN
    // --------------------------------------

    const contactLinkedin =
        document.getElementById("contact-linkedin");


    if (
        contactLinkedin &&
        profile.linkedin_url
    ) {

        contactLinkedin.href =
            profile.linkedin_url;

    }


    // --------------------------------------
    // CONTACT GITHUB
    // --------------------------------------

    const contactGithub =
        document.getElementById("contact-github");


    if (
        contactGithub &&
        profile.github_url
    ) {

        contactGithub.href =
            profile.github_url;

    }

}

// ==========================================
// LOAD CV
// ==========================================

async function loadCV() {

    const downloadLink =
        document.getElementById("cv-download");

    const downloadText =
        document.getElementById("cv-download-text");


    if (!downloadLink) {
        return;
    }


    try {

        const { data, error } =
            await supabaseClient
                .from("cv")
                .select("*")
                .eq("is_active", true)
                .order(
                    "uploaded_at",
                    { ascending: false }
                )
                .limit(1)
                .maybeSingle();


        if (error) {

            console.error(
                "Error loading CV:",
                error
            );

            if (downloadText) {
                downloadText.textContent =
                    "CV unavailable";
            }

            downloadLink.removeAttribute("href");

            return;
        }


        if (!data) {

            console.warn(
                "No active CV found."
            );

            if (downloadText) {
                downloadText.textContent =
                    "CV unavailable";
            }

            downloadLink.removeAttribute("href");

            return;
        }


        console.log(
            "CV loaded:",
            data
        );


        downloadLink.href =
            data.file_url;


        downloadLink.target =
            "_blank";


        downloadLink.rel =
            "noopener noreferrer";


        if (downloadText) {

            downloadText.textContent =
                "Download CV";

        }


    } catch (error) {

        console.error(
            "Unexpected error loading CV:",
            error
        );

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
// LOAD EDUCATION
// ==========================================

async function loadEducation() {

    const container =
        document.getElementById("education-container");


    if (!container) {
        return;
    }


    try {

        const { data, error } =
            await supabaseClient
                .from("education")
                .select("*")
                .order(
                    "display_order",
                    { ascending: true }
                );


        if (error) {

            console.error(
                "Error loading education:",
                error
            );


            container.innerHTML = `
                <p class="text-center text-color-text-dark">
                    Unable to load education information.
                </p>
            `;

            return;
        }


        console.log(
            "Education loaded:",
            data
        );


        displayEducation(data);


    } catch (error) {

        console.error(
            "Unexpected error loading education:",
            error
        );

    }

}


// ==========================================
// DISPLAY EDUCATION
// ==========================================

function displayEducation(education) {

    const container =
        document.getElementById("education-container");


    const emptyMessage =
        document.getElementById("education-empty");


    if (!container) {
        return;
    }


    // --------------------------------------
    // EMPTY STATE
    // --------------------------------------

    if (!education || education.length === 0) {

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
    // EDUCATION CARDS
    // --------------------------------------

    container.innerHTML = education.map(item => {

        const startDate =
            formatDate(item.start_date);

        const endDate =
            formatDate(item.end_date);


        let dateRange = "";

        if (startDate && endDate) {

            dateRange =
                `${startDate} – ${endDate}`;

        } else if (startDate) {

            dateRange =
                `${startDate} – Present`;

        } else if (endDate) {

            dateRange =
                endDate;

        }


        return `

            <article
                class="relative bg-color-primary border border-color-text-mary/30 rounded-lg p-6 md:p-8 shadow-xl hover:border-color-text-mary transition-all duration-300"
            >

                <!-- Timeline Indicator -->

                <div
                    class="absolute -left-2 top-8 hidden md:block w-4 h-4 rounded-full bg-color-text-mary border-4 border-color-background"
                ></div>


                <!-- Date -->

                ${
                    dateRange
                    ? `

                        <p
                            class="text-sm text-color-text-mary font-semibold mb-3"
                        >
                            ${escapeHTML(dateRange)}
                        </p>

                      `
                    : ""
                }


                <!-- Qualification -->

                <h3
                    class="text-xl md:text-2xl font-semibold text-color-text-light mb-2"
                >
                    ${escapeHTML(item.qualification)}
                </h3>


                <!-- Field -->

                ${
                    item.field_of_study
                    ? `

                        <p
                            class="text-lg text-color-text-mary mb-2"
                        >
                            ${escapeHTML(item.field_of_study)}
                        </p>

                      `
                    : ""
                }


                <!-- Institution -->

                <div class="mb-4">

                    ${
                        item.institution_url
                        ? `

                            <a
                                href="${escapeHTML(item.institution_url)}"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="text-color-text-light hover:text-color-text-mary transition"
                            >
                                ${escapeHTML(item.institution)}
                            </a>

                          `
                        : `

                            <p class="text-color-text-light">
                                ${escapeHTML(item.institution)}
                            </p>

                          `
                    }

                </div>


                <!-- Description -->

                ${
                    item.description
                    ? `

                        <p
                            class="text-color-text-dark leading-relaxed"
                        >
                            ${escapeHTML(item.description)}
                        </p>

                      `
                    : ""
                }

            </article>

        `;

    }).join("");

}

// ==========================================
// LOAD EXPERIENCE
// ==========================================

async function loadExperience() {

    const container =
        document.getElementById("experience-container");

    if (!container) {
        return;
    }

    try {

        const { data, error } =
            await supabaseClient
                .from("experience")
                .select("*")
                .order(
                    "display_order",
                    { ascending: true }
                );

        if (error) {

            console.error(
                "Error loading experience:",
                error
            );

            container.innerHTML = `
                <p class="text-center text-color-text-dark">
                    Unable to load experience information.
                </p>
            `;

            return;
        }

        console.log(
            "Experience loaded:",
            data
        );

        displayExperience(data);

    } catch (error) {

        console.error(
            "Unexpected error loading experience:",
            error
        );

    }
}


// ==========================================
// DISPLAY EXPERIENCE
// ==========================================

function displayExperience(experience) {

    const container =
        document.getElementById("experience-container");

    const emptyMessage =
        document.getElementById("experience-empty");

    if (!container) {
        return;
    }


    // Empty state

    if (!experience || experience.length === 0) {

        container.innerHTML = "";

        if (emptyMessage) {
            emptyMessage.classList.remove("hidden");
        }

        return;
    }


    if (emptyMessage) {
        emptyMessage.classList.add("hidden");
    }


    // Experience cards

    container.innerHTML = experience.map(item => {

        const startDate =
            formatDate(item.start_date);

        const endDate =
            formatDate(item.end_date);

        let dateRange = "";

        if (startDate && endDate) {

            dateRange =
                `${startDate} – ${endDate}`;

        } else if (startDate) {

            dateRange =
                `${startDate} – Present`;

        } else if (endDate) {

            dateRange =
                endDate;

        }


        const responsibilities =
            Array.isArray(item.responsibilities)
                ? item.responsibilities
                : [];


        return `

            <article
                class="relative bg-color-primary border border-color-text-mary/30 rounded-lg p-6 md:p-8 shadow-xl hover:border-color-text-mary transition-all duration-300"
            >

                <!-- Timeline Indicator -->

                <div
                    class="absolute -left-2 top-8 hidden md:block w-4 h-4 rounded-full bg-color-text-mary border-4 border-color-background"
                ></div>


                <!-- Date -->

                ${
                    dateRange
                    ? `

                        <p
                            class="text-sm text-color-text-mary font-semibold mb-3"
                        >
                            ${escapeHTML(dateRange)}
                        </p>

                      `
                    : ""
                }


                <!-- Position -->

                <h3
                    class="text-xl md:text-2xl font-semibold text-color-text-light mb-2"
                >
                    ${escapeHTML(item.position)}
                </h3>


                <!-- Organization -->

                <div class="mb-3">

                    ${
                        item.organization_url
                        ? `

                            <a
                                href="${escapeHTML(item.organization_url)}"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="text-lg text-color-text-mary hover:underline"
                            >
                                ${escapeHTML(item.organization)}
                            </a>

                          `
                        : `

                            <p
                                class="text-lg text-color-text-mary"
                            >
                                ${escapeHTML(item.organization)}
                            </p>

                          `
                    }

                </div>


                <!-- Employment Type / Location -->

                <div
                    class="flex flex-wrap gap-3 mb-5 text-sm text-color-text-dark"
                >

                    ${
                        item.employment_type
                        ? `

                            <span>
                                ${escapeHTML(item.employment_type)}
                            </span>

                          `
                        : ""
                    }


                    ${
                        item.location
                        ? `

                            <span>
                                • ${escapeHTML(item.location)}
                            </span>

                          `
                        : ""
                    }

                </div>


                <!-- Description -->

                ${
                    item.description
                    ? `

                        <p
                            class="text-color-text-dark leading-relaxed mb-5"
                        >
                            ${escapeHTML(item.description)}
                        </p>

                      `
                    : ""
                }


                <!-- Responsibilities -->

                ${
                    responsibilities.length
                    ? `

                        <div>

                            <h4
                                class="text-color-text-light font-semibold mb-3"
                            >
                                Responsibilities
                            </h4>


                            <ul
                                class="space-y-2 text-color-text-dark"
                            >

                                ${responsibilities.map(
                                    responsibility => `

                                        <li class="flex gap-2">

                                            <span
                                                class="text-color-text-mary"
                                            >
                                                →
                                            </span>

                                            <span>
                                                ${escapeHTML(responsibility)}
                                            </span>

                                        </li>

                                    `
                                ).join("")}

                            </ul>

                        </div>

                      `
                    : ""
                }

            </article>

        `;

    }).join("");

}

// ==========================================
// CONTACT FORM
// ==========================================

function submitContactForm() {

    const form =
        document.getElementById("contact-form");


    if (!form) {
        return;
    }


    form.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();


            const nameInput =
                document.getElementById("contact-name");

            const emailInput =
                document.getElementById("contact-email-input");

            const subjectInput =
                document.getElementById("contact-subject");

            const messageInput =
                document.getElementById("contact-message");

            const statusElement =
                document.getElementById("contact-status");

            const submitButton =
                document.getElementById("contact-submit");

            const submitText =
                document.getElementById("contact-submit-text");


            const fullName =
                nameInput.value.trim();

            const email =
                emailInput.value.trim();

            const subject =
                subjectInput.value.trim();

            const message =
                messageInput.value.trim();


            // --------------------------------------
            // VALIDATION
            // --------------------------------------

            if (
                !fullName ||
                !email ||
                !message
            ) {

                showContactStatus(
                    "Please fill in your name, email address, and message.",
                    "error"
                );

                return;
            }


            // Basic email validation

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


            if (!emailPattern.test(email)) {

                showContactStatus(
                    "Please enter a valid email address.",
                    "error"
                );

                return;
            }


            // --------------------------------------
            // DISABLE BUTTON
            // --------------------------------------

            submitButton.disabled =
                true;


            submitText.textContent =
                "Sending...";


            hideContactStatus();


            try {

                const { error } =
                    await supabaseClient
                        .from("contacts")
                        .insert([
                            {
                                full_name:
                                    fullName,

                                email:
                                    email,

                                subject:
                                    subject || null,

                                message:
                                    message,

                                status:
                                    "new"
                            }
                        ]);


                if (error) {

                    console.error(
                        "Error submitting contact form:",
                        error
                    );


                    showContactStatus(
                        "Sorry, your message could not be sent. Please try again.",
                        "error"
                    );

                    return;
                }


                // --------------------------------------
                // SUCCESS
                // --------------------------------------

                showContactStatus(
                    "Thank you! Your message has been sent successfully.",
                    "success"
                );


                form.reset();


            } catch (error) {

                console.error(
                    "Unexpected contact form error:",
                    error
                );


                showContactStatus(
                    "Something went wrong. Please try again.",
                    "error"
                );


            } finally {

                submitButton.disabled =
                    false;

                submitText.textContent =
                    "Send Message";

            }

        }
    );

}



// ==========================================
// CONTACT STATUS
// ==========================================

function showContactStatus(
    message,
    type
) {

    const statusElement =
        document.getElementById("contact-status");


    if (!statusElement) {
        return;
    }


    statusElement.textContent =
        message;


    statusElement.classList.remove(
        "hidden",
        "text-red-400",
        "text-green-400",
        "bg-red-400/10",
        "bg-green-400/10"
    );


    if (type === "success") {

        statusElement.classList.add(
            "text-green-400",
            "bg-green-400/10"
        );

    } else {

        statusElement.classList.add(
            "text-red-400",
            "bg-red-400/10"
        );

    }

}



// ==========================================
// HIDE CONTACT STATUS
// ==========================================

function hideContactStatus() {

    const statusElement =
        document.getElementById("contact-status");


    if (statusElement) {

        statusElement.classList.add(
            "hidden"
        );

    }

}

// ==========================================
// FORMAT DATE
// ==========================================

function formatDate(dateString) {

    if (!dateString) {
        return "";
    }


    const date =
        new Date(dateString);


    if (Number.isNaN(date.getTime())) {
        return "";
    }


    return date.toLocaleDateString(
        "en-US",
        {
            year: "numeric",
            month: "short"
        }
    );

}


// ==========================================
// ESCAPE HTML
// ==========================================

function escapeHTML(value) {

    if (value === null || value === undefined) {
        return "";
    }


    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}