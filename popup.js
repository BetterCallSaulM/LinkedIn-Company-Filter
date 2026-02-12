const input = document.getElementById('companyInput');
const list = document.getElementById('companyList');

const loadCompanies = () => {
    chrome.storage.local.get({blockedCompanies : []}, ({ blockedCompanies }) => {
        list.innerHTML = '';
        blockedCompanies.forEach(company => {
            const li = document.createElement('li');
            li.textContent = company;

            const removeBtn = document.createElement('button');
            removeBtn.textContent = 'x';
            removeBtn.className = 'remove-btn';
            removeBtn.onclick = () => removeCompany(company);

            li.appendChild(removeBtn);
            list.appendChild(li);
        });
    });
};

const addCompany = () => {
    const company = input.value.trim();
    if (!company) return;

    chrome.storage.local.get({ blockedCompanies : []}, ({ blockedCompanies }) => {
        if (!blockedCompanies.includes(company)) {
            blockedCompanies.push(company);
            chrome.storage.local.set({ blockedCompanies }, loadCompanies);
        }
    });

    input.value = '';
}

const removeCompany = (company) => {
    chrome.storage.local.get({ blockedCompanies : [] }, ({ blockedCompanies }) => {
        chrome.storage.local.set({
            blockedCompanies : blockedCompanies.filter(c => c !== company)
        }, loadCompanies);
    });
};

document.getElementById('addBtn').onclick = addCompany;
loadCompanies();