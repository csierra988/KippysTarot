//shared definitions to be used in frontend and backend for different types of readings
export const readingTypes = {
    general: {
        name: "General",
        description: "Advice on your current situation and next steps",
        intentionEx: "What deserves my attention right now?",
        positions: [
            {
                label: "Situation",
                explanation: "Something significant to focus on",
            },
            {
                label: "New Perspective",
                explanation: "What you may not have considered",
            },
            {
                label: "Action",
                explanation: "A step you could take next"
            },
        ],
    },
    ppf: {
        name: "Past, Present, Future",
        description: "How past influences connect to the present and a path forward",
        intentionEx: "What patterns are shaping my next chapter?",
        positions: [
            {
                label: "Past",
                explanation: "Past experiences shaping the situation",
            },
            {
                label: "Present",
                explanation: "What's relevant to the situation now",
            },
            {
                label: "Future",
                explanation: "Potential outcome based on current patterns"
            },
        ],
    },
    spiritual: {
        name: "Mind, Body, Spirit",
        description: "Reflect on the mind, body, and spirit to reconnect with yourself",
        intentionEx: "How can I feel more balanced?",
        positions: [
            {
                label: "Mind",
                explanation: "Current thoughts and state of mind",
            },
            {
                label: "Body",
                explanation: "Physical feelings and where you may need rest",
            },
            {
                label: "Spirit",
                explanation: "What helps you feel connected to yourself"
            },
        ],
    },
    relationship: {
        name: "Relationship",
        description: "How you each show up and the dynamic between you",
        intentionEx: "How can I show up more thoughtfully in this relationship?",
        positions: [
            {
                label: "Your Role",
                explanation: "Your actions and how they affect the relationship",
            },
            {
                label: "Their Role",
                explanation: "Their actions and how they affect the relationship",
            },
            {
                label: "Connection",
                explanation: "The dynamic between you and what may need attention"
            },
        ],
    },
};