document.addEventListener('DOMContentLoaded', () => {
    const talks = [
        {
            title: "The Future of AI in Web Development",
            speakers: ["Dr. Ada Lovelace"],
            category: ["AI", "Web Development"],
            duration: 60, // minutes
            description: "An insightful look into how artificial intelligence is shaping the future of web development, from intelligent interfaces to automated code generation."
        },
        {
            title: "Mastering Node.js Performance",
            speakers: ["John Doe", "Jane Smith"],
            category: ["Node.js", "Performance", "Backend"],
            duration: 60,
            description: "Dive deep into advanced Node.js techniques for optimizing application performance and scalability."
        },
        {
            title: "Modern CSS Techniques for Responsive Design",
            speakers: ["Emily White"],
            category: ["CSS", "Frontend", "Design"],
            duration: 60,
            description: "Explore the latest CSS features and best practices for creating stunning, responsive user interfaces across all devices."
        },
        {
            title: "Demystifying JavaScript Event Loop",
            speakers: ["Robert Green"],
            category: ["JavaScript", "Fundamentals"],
            duration: 60,
            description: "Understand the core mechanics of JavaScript's event loop and how it impacts asynchronous programming."
        },
        {
            title: "Building Microservices with Express.js",
            speakers: ["Sarah Brown", "David Lee"],
            category: ["Node.js", "Microservices", "Backend"],
            duration: 60,
            description: "Learn how to design and implement robust microservices architectures using Express.js."
        },
        {
            title: "Introduction to WebAssembly",
            speakers: ["Michael Blue"],
            category: ["WebAssembly", "Performance"],
            duration: 60,
            description: "Get started with WebAssembly and discover its potential for high-performance web applications."
        }
    ];

    const scheduleContainer = document.getElementById('schedule');
    const categorySearchInput = document.getElementById('categorySearch');
    const searchButton = document.getElementById('searchButton');
    const resetButton = document.getElementById('resetButton');

    const eventStartTime = new Date();
    eventStartTime.setHours(10, 0, 0, 0); // Event starts at 10:00 AM

    function formatTime(date) {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    function renderSchedule(filterCategory = '') {
        scheduleContainer.innerHTML = '<h2>Event Schedule</h2>';
        let currentTime = new Date(eventStartTime);
        let talkCounter = 0;

        talks.forEach((talk, index) => {
            const talkCategories = talk.category.map(cat => cat.toLowerCase());
            const filter = filterCategory.toLowerCase();

            if (filterCategory === '' || talkCategories.includes(filter)) {
                // Add talk
                const talkEndTime = new Date(currentTime.getTime() + talk.duration * 60 * 1000);
                
                const talkElement = document.createElement('div');
                talkElement.classList.add('talk');
                talkElement.innerHTML = `
                    <span class="time">${formatTime(currentTime)} - ${formatTime(talkEndTime)}</span>
                    <h3>${talk.title}</h3>
                    <p class="speakers"><strong>Speakers:</strong> ${talk.speakers.join(', ')}</p>
                    <p class="category"><strong>Category:</strong> ${talk.category.join(', ')}</p>
                    <p>${talk.description}</p>
                `;
                scheduleContainer.appendChild(talkElement);
                currentTime = new Date(talkEndTime.getTime());

                talkCounter++;
                
                // Add 10-minute transition after each talk, except the last one
                if (talkCounter < 6) { // There are 6 talks in total, so 5 transitions and 1 lunch break
                    currentTime = new Date(currentTime.getTime() + 10 * 60 * 1000); // Add 10 mins transition
                }

                // Add lunch break after 3rd talk (0-indexed 2nd talk + transition)
                if (talkCounter === 3) {
                    const lunchStartTime = new Date(currentTime.getTime());
                    const lunchEndTime = new Date(lunchStartTime.getTime() + 60 * 60 * 1000); // 1 hour lunch
                    const lunchElement = document.createElement('div');
                    lunchElement.classList.add('lunch-break');
                    lunchElement.innerHTML = `
                        <span class="time">${formatTime(lunchStartTime)} - ${formatTime(lunchEndTime)}</span>
                        <p>LUNCH BREAK (1 hour)</p>
                    `;
                    scheduleContainer.appendChild(lunchElement);
                    currentTime = new Date(lunchEndTime.getTime());
                }
            }
        });

        if (scheduleContainer.children.length === 1) { // Only the H2 title is present
            const noResults = document.createElement('p');
            noResults.textContent = 'No talks found for this category.';
            scheduleContainer.appendChild(noResults);
        }
    }

    searchButton.addEventListener('click', () => {
        renderSchedule(categorySearchInput.value);
    });

    resetButton.addEventListener('click', () => {
        categorySearchInput.value = '';
        renderSchedule();
    });

    // Initial render
    renderSchedule();
});
