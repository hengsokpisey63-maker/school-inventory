(function () {
  const storageKey = "schoolSystemRequests";

  function getRequests() {
    const savedRequests = localStorage.getItem(storageKey);
    if (savedRequests === null) return [];
    const requests = JSON.parse(savedRequests);
    if (!Array.isArray(requests)) {
      throw new Error("Saved requests must be a list.");
    }
    return requests;
  }

  function saveRequests(requests) {
    if (!Array.isArray(requests)) {
      throw new Error("Requests must be saved as a list.");
    }
    localStorage.setItem(storageKey, JSON.stringify(requests));
  }

  function addRequest(request) {
    const requests = getRequests();
    requests.push(request);
    saveRequests(requests);
  }

  function updateRequest(id, updates) {
    const requests = getRequests();
    const request = requests.find(item => item.id === id);
    if (!request) return false;
    Object.assign(request, updates);
    saveRequests(requests);
    return true;
  }

  window.schoolSystemRequestStore = {
    getRequests,
    addRequest,
    updateRequest
  };
})();
