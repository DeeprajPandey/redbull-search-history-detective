// Search History Detective - Main Application

document.addEventListener('alpine:init', () => {
  Alpine.store('game', {
    // State
    screen: 'intro',
    scenarioIndex: 0,
    visibleSearches: 0,
    attempts: 0,
    selectedAnswer: null,
    showTryAgain: false,
    email: '',
    completionData: null,

    // Computed-like getters
    get scenario() {
      return scenarios[this.scenarioIndex];
    },

    get allSearchesVisible() {
      return this.visibleSearches >= this.scenario.searches.length;
    },

    // Total items = searches + 1 question + number of answers
    get totalItems() {
      return this.scenario.searches.length + 1 + this.scenario.answers.length;
    },

    get allItemsVisible() {
      return this.visibleSearches >= this.totalItems;
    },

    // Parse time string like "2:34 PM" to minutes since midnight
    parseTime(timeStr) {
      const match = timeStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
      if (!match) return 0;
      let hours = parseInt(match[1]);
      const minutes = parseInt(match[2]);
      const period = match[3].toUpperCase();

      if (period === 'PM' && hours !== 12) hours += 12;
      if (period === 'AM' && hours === 12) hours = 0;

      return hours * 60 + minutes;
    },

    // Get time gap label for display between searches
    getTimeGap(index) {
      if (index === 0) return null;
      const searches = this.scenario.searches;
      const prevTime = this.parseTime(searches[index - 1].time);
      const currTime = this.parseTime(searches[index].time);

      // Handle day rollover (e.g., 11:55 PM -> 12:03 AM)
      let diffMin = currTime - prevTime;
      if (diffMin < 0) diffMin += 24 * 60;

      if (diffMin < 20) return null;
      if (diffMin < 60) return `${Math.round(diffMin)} MINUTES`;
      const hours = Math.round(diffMin / 60);
      return `${hours} HOUR${hours >= 2 ? 'S' : ''}`;
    },

    // Actions
    init() {
      this.selectScenario();
    },

    selectScenario() {
      const played = JSON.parse(localStorage.getItem('playedScenarios') || '[]');
      const unplayed = scenarios
        .map((s, i) => i)
        .filter(i => !played.includes(scenarios[i].id));

      if (unplayed.length > 0) {
        this.scenarioIndex = unplayed[Math.floor(Math.random() * unplayed.length)];
      } else {
        // All played, pick random
        this.scenarioIndex = Math.floor(Math.random() * scenarios.length);
      }
    },

    startGame() {
      this.screen = 'game';
      this.visibleSearches = 6; // Start with more visible for taller container
    },

    handleScroll(event) {
      const container = event.target;
      const scrollPercent = container.scrollTop / (container.scrollHeight - container.clientHeight);
      const totalItems = this.totalItems;

      // Calculate visible items based on scroll position
      // Start with 6, reveal rest as user scrolls
      const baseVisible = 6;
      const remaining = totalItems - baseVisible;
      const additionalVisible = Math.floor(scrollPercent * remaining * 1.5);

      this.visibleSearches = Math.min(baseVisible + additionalVisible, totalItems);
    },

    selectAnswer(key) {
      this.selectedAnswer = key;
      this.showTryAgain = false;

      if (key === this.scenario.correctAnswer) {
        this.completeScenario();
        this.screen = 'reveal';
        setTimeout(() => {
          this.screen = 'motoJam';
        }, 2000);
      } else {
        this.attempts++;
        if (this.attempts >= 2) {
          this.completeScenario();
          this.screen = 'reveal';
          setTimeout(() => {
            this.screen = 'motoJam';
          }, 2000);
        } else {
          this.showTryAgain = true;
          // Scroll back to top
          const container = document.getElementById('search-container');
          if (container) {
            container.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }
      }
    },

    completeScenario() {
      // Mark scenario as played
      const played = JSON.parse(localStorage.getItem('playedScenarios') || '[]');
      if (!played.includes(this.scenario.id)) {
        played.push(this.scenario.id);
        localStorage.setItem('playedScenarios', JSON.stringify(played));
      }

      // Generate completion data
      const timestamp = new Date().toISOString();
      this.completionData = {
        timestamp,
        scenarioId: this.scenario.id,
        hash: null, // Will be generated async
      };

      // Generate hash
      generateCompletionHash(timestamp, this.scenario.id).then(hash => {
        this.completionData.hash = hash;
      });
    },

    goToSignup() {
      this.screen = 'signup';
    },

    goToCompletion() {
      this.screen = 'completion';
    },

    formatTimestamp(isoString) {
      const date = new Date(isoString);
      return date.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      });
    },

    resetGame() {
      this.screen = 'intro';
      this.visibleSearches = 0;
      this.attempts = 0;
      this.selectedAnswer = null;
      this.showTryAgain = false;
      this.email = '';
      this.completionData = null;
      this.selectScenario();
    },
  });
});

// Verification hash generation using SubtleCrypto
async function generateCompletionHash(timestamp, scenarioId) {
  const secret = 'redbrick2026';
  const data = `${timestamp}-${scenarioId}-${secret}`;

  const encoder = new TextEncoder();
  const dataBuffer = encoder.encode(data);

  const hashBuffer = await crypto.subtle.digest('SHA-256', dataBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

  return hashHex.substring(0, 8).toUpperCase();
}
