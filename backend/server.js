function getJobSuggestion(input) {
    input = input.toLowerCase();

    if (input.includes("python") && input.includes("machine learning")) {
        return "Best Role: AI Engineer 🤖";
    }
    else if (input.includes("python")) {
        return "Roles: Data Scientist / Backend Developer 👨‍💻";
    }
    else if (input.includes("java")) {
        return "Roles: Backend Developer / Android Developer ☕";
    }
    else if (input.includes("html") || input.includes("css")) {
        return "Role: Frontend Developer 🎨";
    }
    else {
        return "Please tell me your skills like Python, Java, React 😊";
    }
}