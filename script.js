// ==========================================
// 1. FIREBASE CORE SETUP (Must be at the top)
// ==========================================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// 2. YOUR FIREBASE CONFIGURATION
// Replace the values below with your actual keys from the Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSy...", 
  authDomain: "your-app.firebaseapp.com",
  projectId: "your-app-id",
  storageBucket: "your-app.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456:web:abcdef"
};

// 3. INITIALIZE THE BRIDGE
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ==========================================
// 2. OWNER DASHBOARD LOGIC
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    console.log("Owner Dashboard Script Loaded and Firebase Connected");

    // --- TEST FUNCTION: Checks if Firebase is working immediately ---
    async function testSave() {
        try {
            const docRef = await addDoc(collection(db, "test_collection"), {
                message: "Hello from Owner Dashboard!",
                time: new Date()
            });
            console.log("Firebase Test Success! Document ID: ", docRef.id);
        } catch (e) {
            console.error("Firebase Connection Error: ", e);
        }
    }
    testSave(); // Runs once when you open the page

    // 1. ACTIVE NAVIGATION HIGHLIGHTING
    const currentPath = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // 2. TEACHER APPROVAL LOGIC
    const approveButtons = document.querySelectorAll('.approve-btn');
    approveButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const row = e.target.closest('tr');
            const teacherName = row.cells[0].innerText;
            
            if(confirm(`Are you sure you want to approve ${teacherName}?`)) {
                console.log(`Approving teacher: ${teacherName}`);
                // Future Step: addDoc(collection(db, "approved_teachers"), { name: teacherName });
                row.style.opacity = '0.5';
                e.target.innerText = "Approved";
                e.target.style.backgroundColor = "#64748b";
                e.target.disabled = true;
            }
        });
    });

    // 3. AD MANAGEMENT LOGIC
    const saveAdBtn = document.querySelector('.save-btn');
    if (saveAdBtn) {
        saveAdBtn.addEventListener('click', async () => {
            const adCode = document.querySelector('textarea').value;
            
            // This saves the Ad text directly to your Firebase database!
            try {
                await addDoc(collection(db, "site_settings"), {
                    type: "advertisement",
                    code: adCode,
                    updatedAt: new Date()
                });
                alert("Advertisement saved to Cloud Database!");
            } catch (err) {
                alert("Error saving ad: " + err);
            }
        });
    }

    // 4. GLOBAL SETTINGS TOGGLES
    const toggles = document.querySelectorAll('.toggle-btn');
    toggles.forEach(btn => {
        btn.addEventListener('click', () => {
            btn.classList.toggle('active');
            const settingName = btn.closest('.settings-item').querySelector('h4').innerText;
            const status = btn.classList.contains('active') ? "Enabled" : "Disabled";
            console.log(`${settingName} is now ${status}`);
        });
    });
});