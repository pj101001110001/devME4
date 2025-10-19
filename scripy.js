// User state management
let currentUserType = null;
let currentUserRole = null; // 'creator', 'user', or 'guest'

// Programs data
const programs = [
  {title: 'Weather App', author: 'Amit Sharma', description: 'A real-time weather dashboard using OpenWeather API and responsive charts.'},
  {title: 'Markdown Editor', author: 'Sara Kapoor', description: 'Edit, preview, and export Markdown with live rendering and syntax highlighting.'},
  {title: 'Expense Tracker', author: 'Yash Raj', description: 'Track your monthly expenses and generate graphs with easy CSV export.'},
  {title: 'Chatbot AI', author: 'Priya Sengupta', description: 'An interactive AI-powered chatbot built with modern JavaScript libraries.'},
  {title: 'Personal Diary', author: 'Rahul Kanojia', description: 'Keep your secrets safe in an encrypted online diary with mood tracking.'},
  {title: 'Portfolio Template', author: 'Megha Rathi', description: 'A customizable, modern portfolio template for developers and designers.'},
  {title: 'Task Manager', author: 'Dinu', description: 'Manage your daily tasks with priority tagging and calendar integration.'},
  {title: 'Fitness Tracker', author: 'Prakhar', description: 'Track workouts, calories, and fitness goals with interactive charts.'},
  {title: 'News Aggregator', author: 'Arnav', description: 'Fetch and categorize news from multiple sources in real-time.'},
  {title: 'Recipe Book', author: 'Ravi', description: 'Organize, rate, and share your favorite recipes with an easy-to-use interface.'},
  {title: 'Expense Splitter', author: 'Sarthak', description: 'Split bills and expenses with friends fairly and settle balances quickly.'},
  {title: 'Language Tutor', author: 'Nihal', description: 'A language learning app offering quizzes, flashcards, and progress tracking.'}
];

const teaCupImageURL = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="%23fff" stroke-width="2"%3E%3Cpath d="M17 8h1a4 4 0 1 1 0 8h-1"/%3E%3Cpath d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/%3E%3Cline x1="6" y1="2" x2="6" y2="4"/%3E%3Cline x1="10" y1="2" x2="10" y2="4"/%3E%3Cline x1="14" y1="2" x2="14" y2="4"/%3E%3C/svg%3E';

// DOM elements
const roleModal = document.getElementById('role-selection-modal');
const authModal = document.getElementById('auth-modal');
const authSelection = document.getElementById('auth-selection');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const mainHeader = document.getElementById('main-header');
const mainContent = document.getElementById('main-content');
const mainFooter = document.getElementById('main-footer');
const userTypeBadge = document.getElementById('user-type-badge');

// Role selection logic
document.querySelectorAll('.role-card').forEach(card => {
  card.addEventListener('click', () => {
    const role = card.dataset.role;
    currentUserType = role;
    
    // Update auth modal content based on role
    updateAuthModal(role);
    
    // Hide role selection, show auth modal
    roleModal.classList.add('hidden');
    authModal.classList.remove('hidden');
  });
});

// Browse as guest
document.getElementById('browse-as-guest').addEventListener('click', () => {
  currentUserRole = 'guest';
  showMainWebsite();
});

// Update auth modal content based on user type
function updateAuthModal(userType) {
  const isCreator = userType === 'creator';
  const authTitle = document.getElementById('auth-title');
  const authMsg = document.getElementById('auth-msg');
  const loginTitle = document.getElementById('login-title');
  const signupTitle = document.getElementById('signup-title');
  const submitButtons = document.querySelectorAll('.auth-btn-blue');
  
  if (isCreator) {
    authTitle.textContent = 'Join as Creator';
    authMsg.textContent = 'Create your account to start sharing your projects';
    loginTitle.textContent = 'Login as Creator';
    signupTitle.textContent = 'Sign Up as Creator';
    submitButtons.forEach(btn => btn.classList.add('auth-btn-creator'));
  } else {
    authTitle.textContent = 'Join as User';
    authMsg.textContent = 'Create your account to download and manage projects';
    loginTitle.textContent = 'Login as User';
    signupTitle.textContent = 'Sign Up as User';
    submitButtons.forEach(btn => btn.classList.remove('auth-btn-creator'));
  }
}

// Auth modal navigation
document.getElementById('login-btn').addEventListener('click', () => {
  authSelection.classList.add('hidden');
  loginForm.classList.remove('hidden');
});

document.getElementById('signup-btn').addEventListener('click', () => {
  authSelection.classList.add('hidden');
  signupForm.classList.remove('hidden');
});

document.getElementById('to-signup').addEventListener('click', () => {
  loginForm.classList.add('hidden');
  signupForm.classList.remove('hidden');
});

document.getElementById('to-login').addEventListener('click', () => {
  signupForm.classList.add('hidden');
  loginForm.classList.remove('hidden');
});

// Guest options (all lead to main website)
document.querySelectorAll('.guest-btn-text').forEach(btn => {
  btn.addEventListener('click', () => {
    currentUserRole = 'guest';
    showMainWebsite();
  });
});

// Form submissions
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  // Here you would normally validate and send to backend
  currentUserRole = currentUserType; // 'creator' or 'user'
  showMainWebsite();
});

signupForm.addEventListener('submit', (e) => {
  e.preventDefault();
  // Here you would normally validate and send to backend
  currentUserRole = currentUserType; // 'creator' or 'user'
  showMainWebsite();
});

// Show main website
function showMainWebsite() {
  // Hide modals
  roleModal.classList.add('hidden');
  authModal.classList.add('hidden');
  
  // Show main content
  mainHeader.classList.remove('hidden');
  mainContent.classList.remove('hidden');
  mainFooter.classList.remove('hidden');
  userTypeBadge.classList.remove('hidden');
  
  // Update UI based on user role
  updateMainUI();
  
  // Load programs and start typing effect
  displayPrograms(programs);
  startTypingEffect();
}

// Update main UI based on user role
function updateMainUI() {
  const badge = userTypeBadge;
  const mainTitle = document.getElementById('main-title');
  const programsTitle = document.getElementById('programs-title');
  
  badge.className = `user-type-badge ${currentUserRole}`;
  
  // "Coding" in orange/gold color
  mainTitle.innerHTML = 'Level Up Your <span style="background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">Coding</span>';
  
  // Only change badge text and programs title based on role
  if (currentUserRole === 'creator') {
    badge.textContent = '👨‍💻 Creator';
    programsTitle.textContent = 'Your Published Programs';
  } else if (currentUserRole === 'user') {
    badge.textContent = '🚀 User';
    programsTitle.textContent = 'Available Programs';
  } else {
    badge.textContent = '👀 Guest';
    programsTitle.textContent = 'Featured Programs';
  }
}

// Display all projects with Download Project button on each card
function displayPrograms(list) {
  const container = document.getElementById('programs-container');
  container.innerHTML = '';
  list.forEach((p) => {
    const card = document.createElement('div');
    card.className = 'program-card';
    card.innerHTML = `
      <div class="program-logo">
        <img src="${teaCupImageURL}" alt="Tea Cup Logo" />
      </div>
      <div class="program-content">
        <div class="program-title">${p.title}</div>
        <div class="program-meta">by <span class="author">${p.author}</span></div>
        <div class="program-desc">${p.description}</div>
        <button class="download-btn">📥 Download Project</button>
      </div>
    `;
    container.appendChild(card);
  });
}

// Filtering programs by search
document.getElementById('search').addEventListener('input', (e) => {
  const value = e.target.value.toLowerCase();
  const filtered = programs.filter(
    (p) =>
      p.title.toLowerCase().includes(value) ||
      p.author.toLowerCase().includes(value) ||
      p.description.toLowerCase().includes(value)
  );
  displayPrograms(filtered);
});

// Each "Download Project" button performs the download action
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('download-btn')) {
    const card = e.target.closest('.program-card');
    alert('Download started for ' + card.querySelector('.program-title').textContent + '.');
  }
});

// Hamburger menu functionality
const menuBtn = document.getElementById('menu-btn');
const dialogOverlay = document.getElementById('dialog-overlay');
const dialogClose = document.getElementById('dialog-close');
const dialogBox = document.getElementById('dialog-box');

function openDialog() {
  dialogOverlay.classList.remove('hidden');
}

function closeDialog() {
  dialogOverlay.classList.add('hidden');
}

menuBtn?.addEventListener('click', function(e) {
  e.stopPropagation();
  openDialog();
});

dialogClose?.addEventListener('click', function(e) {
  e.stopPropagation();
  closeDialog();
});

dialogBox?.addEventListener('click', function(e) {
  e.stopPropagation();
});

dialogOverlay?.addEventListener('click', function(e) {
  if (e.target === dialogOverlay) {
    closeDialog();
  }
});

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape' && dialogOverlay && !dialogOverlay.classList.contains('hidden')) {
    closeDialog();
  }
});

document.querySelectorAll('.dialog-item').forEach(btn => {
  btn.addEventListener('click', function(e) {
    e.stopPropagation();
    alert(`${btn.innerText} clicked!`);
    closeDialog();
  });
});

// Typing effect
const phrases = [
  "Copy and Paste Codes",
  "Publish Your Creations",
  "Explore and Share Projects",
  "easy to copy easy to run programs",
  "Build, Test and Collaborate"
];

const typingSpeed = 110;
const erasingSpeed = 10;
const delayBetween = 1500;

let phraseIndex = 0;
let letterIndex = 0;
let typedTextElem = null;
let typingStarted = false;

function type() {
  if (!typedTextElem) return;
  if (letterIndex < phrases[phraseIndex].length) {
    typedTextElem.textContent += phrases[phraseIndex].charAt(letterIndex);
    letterIndex++;
    setTimeout(type, typingSpeed);
  } else {
    setTimeout(erase, delayBetween);
  }
}

function erase() {
  if (!typedTextElem) return;
  if (letterIndex > 0) {
    typedTextElem.textContent = phrases[phraseIndex].substring(0, letterIndex - 1);
    letterIndex--;
    setTimeout(erase, erasingSpeed);
  } else {
    phraseIndex++;
    if (phraseIndex >= phrases.length) phraseIndex = 0;
    setTimeout(type, typingSpeed);
  }
}

function startTypingEffect() {
  if (typingStarted) return;
  typedTextElem = document.getElementById('typed-text');
  if (typedTextElem && phrases.length) {
    typingStarted = true;
    setTimeout(type, delayBetween);
  }
}
// Creator Publishing Page Logic
const creatorDashboard = document.getElementById('creator-dashboard');
const publishForm = document.getElementById('publish-form');
const uploadArea = document.getElementById('upload-area');
const fileInput = document.getElementById('file-input');
const fileList = document.getElementById('file-list');
const termsModal = document.getElementById('terms-modal');
const showTermsBtn = document.getElementById('show-terms-btn');
const closeTermsBtn = document.getElementById('close-terms');
const acceptTermsBtn = document.getElementById('accept-terms');
const termsCheckbox = document.getElementById('terms-checkbox');
const cancelPublishBtn = document.getElementById('cancel-publish');

let uploadedFiles = [];

// Show creator dashboard when creator logs in
function showCreatorDashboard() {
  creatorDashboard.classList.remove('hidden');
  mainHeader.classList.add('hidden');
  mainContent.classList.add('hidden');
  mainFooter.classList.add('hidden');
  userTypeBadge.classList.add('hidden');
}

// Modified showMainWebsite function to check for creator
const originalShowMainWebsite = showMainWebsite;
showMainWebsite = function() {
  roleModal.classList.add('hidden');
  authModal.classList.add('hidden');
  
  if (currentUserRole === 'creator') {
    showCreatorDashboard();
  } else {
    mainHeader.classList.remove('hidden');
    mainContent.classList.remove('hidden');
    mainFooter.classList.remove('hidden');
    userTypeBadge.classList.remove('hidden');
    
    updateMainUI();
    displayPrograms(programs);
    startTypingEffect();
  }
};

// File upload handling
uploadArea?.addEventListener('click', () => fileInput?.click());

fileInput?.addEventListener('change', handleFileSelect);

uploadArea?.addEventListener('dragover', (e) => {
  e.preventDefault();
  uploadArea.classList.add('drag-over');
});

uploadArea?.addEventListener('dragleave', () => {
  uploadArea.classList.remove('drag-over');
});

uploadArea?.addEventListener('drop', (e) => {
  e.preventDefault();
  uploadArea.classList.remove('drag-over');
  const files = e.dataTransfer.files;
  handleFiles(files);
});

function handleFileSelect(e) {
  const files = e.target.files;
  handleFiles(files);
}

function handleFiles(files) {
  for (let file of files) {
    if (file.size > 50 * 1024 * 1024) {
      alert(`File ${file.name} exceeds 50MB limit`);
      continue;
    }
    uploadedFiles.push(file);
    addFileToList(file);
  }
}

function addFileToList(file) {
  const fileItem = document.createElement('div');
  fileItem.className = 'file-item';
  const fileSize = (file.size / 1024).toFixed(2);
  const sizeUnit = fileSize > 1024 ? `${(fileSize / 1024).toFixed(2)} MB` : `${fileSize} KB`;
  
  fileItem.innerHTML = `
    <div class="file-info">
      <span class="file-icon">📄</span>
      <div class="file-details">
        <div class="file-name">${file.name}</div>
        <div class="file-size">${sizeUnit}</div>
      </div>
    </div>
    <button type="button" class="file-remove" data-filename="${file.name}">×</button>
  `;
  
  fileList.appendChild(fileItem);
  
  fileItem.querySelector('.file-remove').addEventListener('click', function() {
    const filename = this.dataset.filename;
    uploadedFiles = uploadedFiles.filter(f => f.name !== filename);
    fileItem.remove();
  });
}

// Terms & Conditions
showTermsBtn?.addEventListener('click', (e) => {
  e.preventDefault();
  termsModal?.classList.remove('hidden');
});

closeTermsBtn?.addEventListener('click', () => {
  termsModal?.classList.add('hidden');
});

acceptTermsBtn?.addEventListener('click', () => {
  if (termsCheckbox) termsCheckbox.checked = true;
  termsModal?.classList.add('hidden');
});

termsModal?.addEventListener('click', (e) => {
  if (e.target === termsModal) {
    termsModal.classList.add('hidden');
  }
});

// Cancel publishing
cancelPublishBtn?.addEventListener('click', () => {
  if (confirm('Are you sure you want to cancel? All entered data will be lost.')) {
    creatorDashboard?.classList.add('hidden');
    mainHeader.classList.remove('hidden');
    mainContent.classList.remove('hidden');
    mainFooter.classList.remove('hidden');
    userTypeBadge.classList.remove('hidden');
    publishForm?.reset();
    uploadedFiles = [];
    if (fileList) fileList.innerHTML = '';
  }
});

// Form submission
publishForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const projectData = {
    name: document.getElementById('project-name')?.value,
    category: document.getElementById('project-category')?.value,
    description: document.getElementById('project-description')?.value,
    tags: document.getElementById('project-tags')?.value,
    github: document.getElementById('github-link')?.value,
    files: uploadedFiles
  };
  
  if (uploadedFiles.length === 0) {
    alert('Please upload at least one file');
    return;
  }
  
  // Here you would send data to your backend
  console.log('Project Data:', projectData);
  
  alert('🎉 Project published successfully!');
  
  // Reset and go back to main page
  publishForm.reset();
  uploadedFiles = [];
  if (fileList) fileList.innerHTML = '';
  creatorDashboard?.classList.add('hidden');
  mainHeader.classList.remove('hidden');
  mainContent.classList.remove('hidden');
  mainFooter.classList.remove('hidden');
  userTypeBadge.classList.remove('hidden');
});


// Initialize
console.log('Program Explorer initialized with role selection');