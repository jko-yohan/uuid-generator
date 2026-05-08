(() => {
    function generateUUID() {
        return crypto.randomUUID();
    }

    function formatUUID(uuid, upper, noHyphens) {
        if (noHyphens) uuid = uuid.replace(/-/g, '');
        if (upper) uuid = uuid.toUpperCase();
        return uuid;
    }

    const singleDisplay = document.getElementById('single-uuid');

    function generateSingle() {
        singleDisplay.textContent = generateUUID();
    }

    document.getElementById('btn-generate').addEventListener('click', generateSingle);

    document.getElementById('btn-copy-single').addEventListener('click', () => {
        navigator.clipboard.writeText(singleDisplay.textContent);
    });

    document.getElementById('btn-bulk').addEventListener('click', () => {
        const count = Math.max(1, Math.min(1000, parseInt(document.getElementById('bulk-count').value) || 10));
        const upper = document.getElementById('uppercase').checked;
        const noHyphens = document.getElementById('no-hyphens').checked;
        const uuids = [];
        for (let i = 0; i < count; i++) {
            uuids.push(formatUUID(generateUUID(), upper, noHyphens));
        }
        document.getElementById('bulk-output').value = uuids.join('\n');
    });

    document.getElementById('btn-copy-bulk').addEventListener('click', () => {
        const text = document.getElementById('bulk-output').value;
        if (text) navigator.clipboard.writeText(text);
    });

    generateSingle();
})();
