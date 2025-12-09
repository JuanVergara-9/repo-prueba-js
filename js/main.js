// ===== Aplicación Principal DeliBook =====

// Selectores
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const loginMsg = document.getElementById("loginMsg");
const registerMsg = document.getElementById("registerMsg");
const notesList = document.getElementById("notesList");
const noteInput = document.getElementById("noteInput");
const addNoteBtn = document.getElementById("addNoteBtn");
const workspaceBtn = document.getElementById("workspaceBtn");
const logoutBtn = document.getElementById("logoutBtn");
const homeActions = document.getElementById("homeActions");

// ===== Funciones de UI =====
// Renderizar información del usuario
function renderUserInfo(user) {
    const userInfo = document.getElementById("userInfo");
    const homeTitle = document.getElementById("homeTitle");
    const logoutName = document.getElementById("logoutName");

    if (!user) {
        if (userInfo) userInfo.textContent = "Sin sesión.";
        if (homeTitle) homeTitle.textContent = "DELIBOOK";
        if (logoutName) logoutName.textContent = "";
        return;
    }

    if (userInfo) {
        userInfo.textContent = `${user.nombre} ${user.apellido} (${user.usuario})`;
    }
    if (homeTitle) {
        homeTitle.textContent = `Hola, ${user.nombre}`;
    }
    if (logoutName) {
        logoutName.textContent = user.nombre;
    }
}

// Mostrar mensaje en un contenedor
function showMessage(element, message, type = "error") {
    if (!element) return;
    element.textContent = message;
    element.className = `msg ${type}`;
}

// Limpiar mensaje
function clearMessage(element) {
    if (element) {
        element.textContent = "";
        element.className = "msg";
    }
}

// ===== Inicializar usuarios por defecto =====
initDefaultUsers();

// ===== Inicializar navegación =====
initNavigation();

// ===== Registro de usuario =====
if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        clearMessage(registerMsg);

        const nombre = document.getElementById("regNombre").value.trim();
        const apellido = document.getElementById("regApellido").value.trim();
        const email = document.getElementById("regEmail").value.trim();
        const usuario = document.getElementById("regUsuario").value.trim();
        const pass = document.getElementById("regPass").value.trim();

        const result = registerUser(nombre, apellido, email, usuario, pass);
        
        if (result.success) {
            showMessage(registerMsg, result.message, "success");
            registerForm.reset();
            setTimeout(() => {
                navigateTo("login");
            }, 1500);
        } else {
            showMessage(registerMsg, result.message, "error");
        }
    });
}

// ===== Login =====
if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        clearMessage(loginMsg);

        const identifier = document.getElementById("loginUser").value.trim();
        const loginPass = document.getElementById("loginPass").value.trim();
        
        const result = performLogin(identifier, loginPass);
        
        if (result.success) {
            renderUserInfo(result.user);
            updateNavVisibility();
            loginForm.reset();
            navigateTo("home");
        } else {
            showMessage(loginMsg, result.message, "error");
        }
    });
}

// ===== Logout =====
function handleLogout() {
    const currentUser = getCurrentUser();
    
    // Renderizar el nombre en logout antes de limpiar
    if (currentUser) {
        const logoutName = document.getElementById("logoutName");
        if (logoutName) {
            logoutName.textContent = currentUser.nombre;
        }
    }
    
    clearSession();
    renderUserInfo(null);
    updateNavVisibility();
    navigateTo("logout");
    
    // Redirigir al inicio después de 2 segundos
    setTimeout(() => {
        navigateTo("home");
    }, 2000);
}

// ===== Actualizar visibilidad de navegación =====
function updateNavVisibility() {
    const loggedIn = isLoggedIn();
    
    if (workspaceBtn) {
        workspaceBtn.style.display = loggedIn ? "inline-block" : "none";
    }
    if (logoutBtn) {
        logoutBtn.style.display = loggedIn ? "inline-block" : "none";
    }
    if (homeActions) {
        if (loggedIn) {
            homeActions.innerHTML = `
                <button class="primary-btn" data-go="workspace">Ir al espacio de trabajo</button>
                <button class="ghost-btn" data-go="logout">Cerrar sesión</button>
            `;
            // Re-attach event listeners
            const newButtons = homeActions.querySelectorAll("[data-go]");
            newButtons.forEach(btn => {
                btn.addEventListener("click", () => {
                    const target = btn.dataset.go;
                    if (target === "logout") {
                        handleLogout();
                    } else {
                        navigateTo(target);
                    }
                });
            });
        } else {
            homeActions.innerHTML = `
                <button class="primary-btn" data-go="login">Iniciar Sesión</button>
                <button class="ghost-btn" data-go="register">Registrarse</button>
            `;
            // Re-attach event listeners
            const newButtons = homeActions.querySelectorAll("[data-go]");
            newButtons.forEach(btn => {
                btn.addEventListener("click", () => {
                    navigateTo(btn.dataset.go);
                });
            });
        }
    }
}

// ===== Notas rápidas en workspace =====
function getNotes() {
    return JSON.parse(localStorage.getItem("notasDeliBook") || "[]");
}

function saveNotes(list) {
    localStorage.setItem("notasDeliBook", JSON.stringify(list));
}

function renderNotes() {
    if (!notesList) return;
    const notes = getNotes();
    notesList.innerHTML = "";
    notes.forEach((note) => {
        const li = document.createElement("li");
        li.textContent = note;
        notesList.appendChild(li);
    });
}

if (addNoteBtn) {
    addNoteBtn.addEventListener("click", () => {
        const text = noteInput.value.trim();
        if (!text) return;
        const list = getNotes();
        list.push(text);
        saveNotes(list);
        noteInput.value = "";
        renderNotes();
    });
}

// ===== Estado inicial =====
function init() {
    const user = getCurrentUser();
    renderUserInfo(user);
    renderNotes();
    updateNavVisibility();
    
    // Verificar si hay sesión activa
    if (user) {
        navigateTo("home");
    } else {
        navigateTo("home"); // Mostrar home público primero
    }
}

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

