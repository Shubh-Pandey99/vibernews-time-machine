# 📰 ViberNews Time Machine

<div align="center">

![Shell](https://img.shields.io/badge/Shell-Bash-4EAA25?style=for-the-badge&logo=gnu-bash&logoColor=white)
![Hacker News](https://img.shields.io/badge/Hacker%20News-FF6600?style=for-the-badge&logo=y-combinator&logoColor=white)
![Status](https://img.shields.io/badge/Status-Active-brightgreen?style=for-the-badge)

**Browse Hacker News as it appeared on any date in the past. A CLI time machine for the developer community's favourite news source.**

</div>

---

## 🕹️ What It Does

Ever wanted to see what the HN front page looked like on the day a major tech announcement dropped? This shell tool fetches and displays archived Hacker News stories from any past date using the Wayback Machine and HN's ALGOLIA API.

```bash
$ ./vibernews.sh --date 2023-01-01

📰 Hacker News — January 1, 2023
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. [847 points] Show HN: I built X in Y days...
2. [534 points] Ask HN: What are you working on?
...
```

## 🚀 Usage

```bash
# Clone the repo
git clone https://github.com/Shubh-Pandey99/vibernews-time-machine.git
cd vibernews-time-machine

# Make executable
chmod +x vibernews.sh

# Browse HN from a specific date
./vibernews.sh --date YYYY-MM-DD

# Browse today's top stories
./vibernews.sh
```

## 📦 Requirements

- `bash` 4.0+
- `curl`
- `jq` (for JSON parsing)

```bash
# macOS
brew install jq

# Ubuntu/Debian
apt-get install jq
```

## 🛠️ How It Works

1. Takes a date input from the user
2. Queries the HN Algolia API with a timestamp range
3. Fetches top stories sorted by points
4. Displays them in a clean, readable CLI format

---

<div align="center">

Made with ❤️ by [Shubh Pandey](https://github.com/Shubh-Pandey99)

</div>
