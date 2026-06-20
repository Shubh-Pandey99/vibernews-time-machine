<div align="center">

# 📰 ViberNews Time Machine

![Shell](https://img.shields.io/badge/Shell-Bash-4EAA25?style=for-the-badge&logo=gnu-bash&logoColor=white)
![Hacker News](https://img.shields.io/badge/Hacker%20News-FF6600?style=for-the-badge&logo=y-combinator&logoColor=white)
![Status](https://img.shields.io/badge/Status-Active-brightgreen?style=for-the-badge)

**Browse Hacker News as it appeared on any date in the past. A fast, CLI-native time machine for the developer community's favourite news source.**

</div>

---

## 🕹️ What It Does

Ever wanted to see what the HN front page looked like on the day a major tech announcement dropped? This elegant shell tool fetches and displays archived Hacker News stories from any past date using the Wayback Machine and HN's native ALGOLIA API.

### Output Example
```bash
$ ./vibernews.sh --date 2023-01-01

📰 Hacker News — January 1, 2023
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. [847 points] Show HN: I built X in Y days...
2. [534 points] Ask HN: What are you working on?
...
```

---

## 🚀 Installation & Usage

### 1. Clone & Prepare
```bash
# Clone the repository
git clone https://github.com/Shubh-Pandey99/vibernews-time-machine.git
cd vibernews-time-machine

# Make the script executable
chmod +x vibernews.sh
```

### 2. Run the Time Machine
```bash
# Browse HN from a specific date (Format: YYYY-MM-DD)
./vibernews.sh --date 2023-01-01

# Browse today's top stories
./vibernews.sh
```

---

## 📦 Requirements

- **`bash`**: Version 4.0 or higher
- **`curl`**: For executing network requests
- **`jq`**: For robust JSON parsing

### Installing Dependencies

**macOS (via Homebrew):**
```bash
brew install jq
```

**Ubuntu/Debian:**
```bash
sudo apt-get install jq
```

---

## 🛠️ How It Works Under the Hood

1. **Input Parsing**: Takes a strict date input (or defaults to current).
2. **API Querying**: Queries the HN Algolia API with precise timestamp ranges spanning the 24 hours of your chosen date.
3. **Data Aggregation**: Fetches the top stories and sorts them exclusively by their points.
4. **CLI Rendering**: Prints them in a clean, readable, terminal-friendly layout.

---

<div align="center">
  Made with ❤️ by <b>Shubh Pandey</b><br/>
  <a href="https://linkedin.com/in/shubhpandey9">LinkedIn</a> • <a href="https://github.com/Shubh-Pandey99">GitHub</a>
</div>
