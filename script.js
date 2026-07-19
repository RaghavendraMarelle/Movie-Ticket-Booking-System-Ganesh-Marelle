const firebaseConfig = {
  apiKey: "AIzaSyDsMwQuIsaeVeC7AVpGHd12eTwVgnVk_5Y",
  authDomain: "movie-ticket-booking-sys-ca5da.firebaseapp.com",
  databaseURL: "https://movie-ticket-booking-sys-ca5da-default-rtdb.firebaseio.com",
  projectId: "movie-ticket-booking-sys-ca5da",
  storageBucket: "movie-ticket-booking-sys-ca5da.appspot.com",
  messagingSenderId: "990229567806",
  appId: "1:990229567806:web:3a1a60ceecd55e54fd746f"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const database = firebase.database();



// ✅ Wait for DOM (Document Object Model) to load
//DOMContentLoaded what will happen when all the html elemnts will load on the webpage

document.addEventListener("DOMContentLoaded", () => {
    const registerBtn = document.getElementById("register-btn");
    const loginBtn = document.getElementById("login-btn");
    const forgetBtn = document.getElementById("forget-btn");



    registerBtn.addEventListener("click", () => {
      const name = document.getElementById("user-name").value;
      const email = document.getElementById("user-email").value;
      const password = document.getElementById("user-password").value;
 
      if ( !email || !password ) {
        alert("Please enter email and password!");
      return;
      }

      localStorage. setItem("user_name", name);
      localStorage.setItem("email", email);

      auth. createUserWithEmailAndPassword(email, password)
        .then(userCredential => {
          alert("Registration successful! Welcome, " + userCredential.user.email);
          window. location.href = "event_selection.html";
        })
        .catch(error => {
         alert(error.message);
        });
    });

    loginBtn.addEventListener("click", () => {
        const name = document.getElementById("user-name").value;
        const email = document.getElementById("user-email").value;
        const password = document.getElementById("user-password").value;
  
        if ( !email || !password ) {
          alert("Please enter email and password!");
        return;
        }

        localStorage. setItem("user_name", name);
        localStorage.setItem("email", email);

        auth.signInWithEmailAndPassword(email, password)
        .then(userCredential => {
        alert("Login successful! Welcome back, " + userCredential.user.email);
        window. location.href = "event_selection.html";
        })
        .catch(error => {
        alert(error.message);
        });
    });



























    
})