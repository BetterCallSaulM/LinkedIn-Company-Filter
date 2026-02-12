let totalHiddenCount = 0;
const hiddenJobIds = new Set();
let BLOCKED_COMPANIES = [];

chrome.storage.local.get({ blockedCompanies : [] }, data => {
    BLOCKED_COMPANIES = data.blockedCompanies;
    hideBlockedJobs();
});

chrome.storage.onChanged.addListener((changes) => {
    if (changes.blockedCompanies) {
        BLOCKED_COMPANIES = changes.blockedCompanies.newValue || [];
        hideBlockedJobs();
    }
});

const getCompanyName = (card) => {
    const lines = card.innerText.split('\n');
    return lines[2] || null;
};

const getJobId = (card) => {
    const link = card.querySelector('a[href*="/jobs/view/"]');
    if (!link) return null;

    const match = link.href.match(/\/jobs\/view\/(\d+)/);
    return match ? match[1] : link.href;
};

const waitForJobCards = () => 
    new Promise(resolve => {
        const interval = setInterval(() => {
            const cards = document.querySelectorAll('li.scaffold-layout__list-item');
            if (cards.length > 0) {
                clearInterval(interval);
                resolve(cards);
            }
        }, 300);
    });

const hideBlockedJobs = () => {
    document.querySelectorAll('li.scaffold-layout__list-item').forEach(card => {
        const company = getCompanyName(card);
        if (!company) return;

        if (!BLOCKED_COMPANIES.some(blocked =>
            company.toLowerCase().includes(blocked.toLowerCase())
        )) {
            return;
        }

        const jobId = getJobId(card);
        if (!jobId) return;

        if (!card.dataset.hiddenByExtension) {
            const content = card.querySelector('.base-card__content');
            if (content) content.style.setProperty('display', 'none', 'important');
            else card.style.setProperty('display', 'none', 'important');
            card.dataset.hiddenByExtension = 'true';
        }
        
        if (!hiddenJobIds.has(jobId)) {
            hiddenJobIds.add(jobId);
            totalHiddenCount++;
        }
    });

    updateResultsText();
};

const updateResultsText = () => {
    const resultsCountEl = document.querySelector('div.jobs-search-results-list__subtitle');
    if (!resultsCountEl) return;

    if (!resultsCountEl.dataset.originalText) {
        resultsCountEl.dataset.originalText = resultsCountEl.innerText;
    }

    resultsCountEl.innerText = `${resultsCountEl.dataset.originalText} (${totalHiddenCount} results hidden)`;
};

waitForJobCards().then(() => {
    hideBlockedJobs();
})

const jobListContainer = document.querySelector('.jobs-search-results__list') || document.body;

let hideTimeout;
const observer = new MutationObserver(() => {
    if (hideTimeout) clearTimeout(hideTimeout);
    hideTimeout = setTimeout(hideBlockedJobs, 100);
});

observer.observe(jobListContainer, { childList: true, subtree: true });