const USER_STORAGE_KEYS = {
    USERS: "mal2ga_users_v1",
    SESSION: "mal2ga_session_v1"
};

const DEFAULT_USERS = [
    {
        id: "usr-admin-1",
        name: "Administradora Mal2ga",
        email: "admin@mal2ga.com",
        password: "Admin123!",
        role: "admin"
    },
    {
        id: "usr-client-1",
        name: "Cliente Demo",
        email: "cliente@mal2ga.com",
        password: "Cliente123!",
        role: "user"
    }
];

function loadUsers() {
    try {
        const raw = localStorage.getItem(USER_STORAGE_KEYS.USERS);
        if (!raw) {
            saveUsers(DEFAULT_USERS);
            return [...DEFAULT_USERS];
        }
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) && parsed.length ? parsed : [...DEFAULT_USERS];
    } catch (err) {
        console.error("Error leyendo usuarios:", err);
        return [...DEFAULT_USERS];
    }
}

function saveUsers(usersList) {
    try {
        localStorage.setItem(USER_STORAGE_KEYS.USERS, JSON.stringify(usersList));
    } catch (err) {
        console.error("Error guardando usuarios:", err);
    }
}

function loadSession() {
    try {
        const raw = localStorage.getItem(USER_STORAGE_KEYS.SESSION);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        const found = usersData.find(u => u.id === parsed?.id);
        return found ? { id: found.id, name: found.name, email: found.email, role: found.role } : null;
    } catch (err) {
        console.error("Error leyendo la sesion:", err);
        return null;
    }
}

function saveSession(sessionObj) {
    if (sessionObj) {
        localStorage.setItem(USER_STORAGE_KEYS.SESSION, JSON.stringify(sessionObj));
    } else {
        localStorage.removeItem(USER_STORAGE_KEYS.SESSION);
    }
}

let usersData = loadUsers();
let currentSession = loadSession();

const isAdmin = () => currentSession?.role === "admin";

const authModal = document.getElementById("auth-modal");
const openAuthBtn = document.getElementById("open-auth-btn");
const mobileAuthBtn = document.getElementById("mobile-auth-btn");
const closeAuthBtn = document.getElementById("close-auth-btn");
const authBtnLabel = document.getElementById("auth-btn-label");
const mobileAuthLabel = document.getElementById("mobile-auth-label");
const authSubtitle = document.getElementById("auth-subtitle");
const authLoggedPanel = document.getElementById("auth-logged-panel");
const authFormsPanel = document.getElementById("auth-forms-panel");
const sessionNameEl = document.getElementById("session-name");
const sessionEmailEl = document.getElementById("session-email");
const sessionRoleBadgeEl = document.getElementById("session-role-badge");
const sessionAdminActionsEl = document.getElementById("session-admin-actions");
const authOpenAdminBtn = document.getElementById("auth-open-admin-btn");
const logoutBtn = document.getElementById("logout-btn");
const authTabLogin = document.getElementById("auth-tab-login");
const authTabRegister = document.getElementById("auth-tab-register");
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const fillAdminDemoBtn = document.getElementById("fill-admin-demo");
const fillUserDemoBtn = document.getElementById("fill-user-demo");

function syncAuthUI() {
    if (currentSession) {
        const shortName = currentSession.name.split(" ")[0];
        authBtnLabel.textContent = isAdmin() ? `${shortName} (Admin)` : shortName;
        mobileAuthLabel.textContent = `${currentSession.name} (${isAdmin() ? "Admin" : "Cliente"})`;
    } else {
        authBtnLabel.textContent = "Iniciar sesión";
        mobileAuthLabel.textContent = "Iniciar sesión";
    }

    const iconClass = isAdmin()
        ? "fa-solid fa-boxes-stacked text-brand-salmon"
        : "fa-solid fa-lock text-brand-salmon";
    document.getElementById("admin-btn-icon").className = iconClass;
    document.getElementById("mobile-admin-icon").className = isAdmin()
        ? "fa-solid fa-boxes-stacked"
        : "fa-solid fa-lock";
    document.getElementById("footer-admin-icon").className = isAdmin()
        ? "fa-solid fa-boxes-stacked"
        : "fa-solid fa-lock";

    if (currentSession) {
        authLoggedPanel.classList.remove("hidden");
        authFormsPanel.classList.add("hidden");
        authSubtitle.textContent = "Sesión activa en este navegador.";
        sessionNameEl.textContent = currentSession.name;
        sessionEmailEl.textContent = currentSession.email;
        sessionRoleBadgeEl.textContent = isAdmin() ? "Administrador" : "Cliente";
        sessionRoleBadgeEl.className = isAdmin()
            ? "px-2.5 py-1 rounded-full text-[11px] font-bold uppercase bg-brand-sand text-brand-terracotta border border-brand-border"
            : "px-2.5 py-1 rounded-full text-[11px] font-bold uppercase bg-gray-100 text-brand-taupe border border-brand-border";
        sessionAdminActionsEl.classList.toggle("hidden", !isAdmin());
    } else {
        authLoggedPanel.classList.add("hidden");
        authFormsPanel.classList.remove("hidden");
        authSubtitle.textContent = "Solo los administradores pueden gestionar el stock.";
    }
}

function openAuthModal(mode = "login") {
    setAuthMode(mode);
    authModal.classList.remove("hidden");
    authModal.classList.add("flex");
    document.body.style.overflow = "hidden";
}

function closeAuthModal() {
    authModal.classList.add("hidden");
    authModal.classList.remove("flex");
    document.body.style.overflow = "";
}

function setAuthMode(mode) {
    const isLogin = mode === "login";
    loginForm.classList.toggle("hidden", !isLogin);
    registerForm.classList.toggle("hidden", isLogin);
    authTabLogin.className = isLogin
        ? "py-2 rounded-lg text-xs font-bold bg-white text-brand-terracotta shadow-sm"
        : "py-2 rounded-lg text-xs font-semibold text-brand-taupe";
    authTabRegister.className = !isLogin
        ? "py-2 rounded-lg text-xs font-bold bg-white text-brand-terracotta shadow-sm"
        : "py-2 rounded-lg text-xs font-semibold text-brand-taupe";
}

openAuthBtn.addEventListener("click", () => openAuthModal("login"));
mobileAuthBtn.addEventListener("click", () => {
    document.getElementById("mobile-menu").classList.add("hidden");
    openAuthModal("login");
});
closeAuthBtn.addEventListener("click", closeAuthModal);
authTabLogin.addEventListener("click", () => setAuthMode("login"));
authTabRegister.addEventListener("click", () => setAuthMode("register"));

fillAdminDemoBtn.addEventListener("click", () => {
    setAuthMode("login");
    document.getElementById("login-email").value = "admin@mal2ga.com";
    document.getElementById("login-password").value = "Admin123!";
});

fillUserDemoBtn.addEventListener("click", () => {
    setAuthMode("login");
    document.getElementById("login-email").value = "cliente@mal2ga.com";
    document.getElementById("login-password").value = "Cliente123!";
});

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;
    const user = usersData.find(u =>
        u.email.toLowerCase() === email && u.password === password
    );
    if (!user) {
        showToast("Correo o contraseña incorrectos");
        return;
    }
    currentSession = { id: user.id, name: user.name, email: user.email, role: user.role };
    saveSession(currentSession);
    syncAuthUI();
    closeAuthModal();
    showToast(`Bienvenida, ${user.name}`);
});

registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("register-name").value.trim();
    const email = document.getElementById("register-email").value.trim().toLowerCase();
    const password = document.getElementById("register-password").value;

    if (usersData.some(u => u.email.toLowerCase() === email)) {
        showToast("Ese correo ya esta registrado");
        return;
    }
    const newUser = {
        id: `usr-${Date.now()}`,
        name,
        email,
        password,
        role: "user"
    };
    usersData.push(newUser);
    saveUsers(usersData);
    currentSession = { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role };
    saveSession(currentSession);
    registerForm.reset();
    syncAuthUI();
    closeAuthModal();
    showToast("Cuenta creada como Cliente");
});

logoutBtn.addEventListener("click", () => {
    currentSession = null;
    saveSession(null);
    closeAdminModal();
    syncAuthUI();
    showToast("Sesion cerrada");
});

authOpenAdminBtn.addEventListener("click", () => {
    closeAuthModal();
    openAdminModal();
});

function renderAdminUsers() {
    const adminUsersPanel = document.getElementById("admin-users-panel");
    const adminCount = usersData.filter(u => u.role === "admin").length;
    adminUsersPanel.innerHTML = `
        <form id="admin-create-user-form" class="p-4 rounded-2xl bg-white border border-brand-border grid grid-cols-1 sm:grid-cols-4 gap-2.5">
            <input id="new-user-name" type="text" required placeholder="Nombre" class="px-3 py-2 rounded-xl bg-brand-bg border border-brand-border text-xs">
            <input id="new-user-email" type="email" required placeholder="correo@mal2ga.com" class="px-3 py-2 rounded-xl bg-brand-bg border border-brand-border text-xs">
            <input id="new-user-pass" type="password" required minlength="6" placeholder="Contraseña" class="px-3 py-2 rounded-xl bg-brand-bg border border-brand-border text-xs">
            <div class="flex gap-2">
                <select id="new-user-role" class="flex-1 px-2 py-2 rounded-xl bg-brand-bg border border-brand-border text-xs font-semibold">
                    <option value="user">Cliente</option>
                    <option value="admin">Admin</option>
                </select>
                <button type="submit" class="px-3.5 py-2 rounded-xl btn-gradient text-white text-xs font-bold">Crear</button>
            </div>
        </form>
        <div class="space-y-2.5">
            ${usersData.map(u => {
                const isLastAdmin = u.role === "admin" && adminCount <= 1;
                return `
                <div class="p-4 rounded-2xl bg-white border border-brand-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                        <p class="font-bold text-brand-espresso text-sm">${u.name}</p>
                        <p class="text-xs text-brand-taupe">${u.email}</p>
                    </div>
                    <div class="flex items-center gap-2">
                        <select onchange="changeUserRole('${u.id}', this.value)" ${isLastAdmin ? "disabled" : ""} class="px-2.5 py-1.5 rounded-xl bg-brand-sand border border-brand-border text-xs font-semibold disabled:opacity-50">
                            <option value="user" ${u.role === "user" ? "selected" : ""}>Cliente</option>
                            <option value="admin" ${u.role === "admin" ? "selected" : ""}>Admin</option>
                        </select>
                        <button type="button" ${isLastAdmin ? "disabled" : ""} onclick="deleteUser('${u.id}')" class="px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-semibold disabled:opacity-40" title="Eliminar usuario">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </div>
                `;
            }).join("")}
        </div>
    `;

    document.getElementById("admin-create-user-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("new-user-name").value.trim();
        const email = document.getElementById("new-user-email").value.trim().toLowerCase();
        const password = document.getElementById("new-user-pass").value;
        const role = document.getElementById("new-user-role").value;

        if (usersData.some(u => u.email.toLowerCase() === email)) {
            showToast("Ya existe un usuario con ese correo");
            return;
        }
        usersData.push({ id: `usr-${Date.now()}`, name, email, password, role });
        saveUsers(usersData);
        updateBadges();
        renderAdminUsers();
        showToast("Usuario creado");
    });
}

function changeUserRole(userId, nextRole) {
    if (!isAdmin()) return;
    const target = usersData.find(u => u.id === userId);
    if (!target) return;
    const adminCount = usersData.filter(u => u.role === "admin").length;
    if (target.role === "admin" && nextRole !== "admin" && adminCount <= 1) {
        showToast("Debe quedar al menos un administrador");
        renderAdminUsers();
        return;
    }
    target.role = nextRole;
    saveUsers(usersData);
    if (currentSession?.id === userId) {
        currentSession.role = nextRole;
        saveSession(currentSession);
        syncAuthUI();
        if (nextRole !== "admin") {
            closeAdminModal();
            showToast("Tu cuenta ya no es administradora");
            return;
        }
    }
    renderAdminUsers();
    showToast("Rol actualizado");
}

function deleteUser(userId) {
    if (!isAdmin()) return;
    const target = usersData.find(u => u.id === userId);
    if (!target) return;
    const adminCount = usersData.filter(u => u.role === "admin").length;
    if (target.role === "admin" && adminCount <= 1) {
        showToast("No puedes eliminar al ultimo administrador");
        return;
    }
    usersData = usersData.filter(u => u.id !== userId);
    saveUsers(usersData);
    if (currentSession?.id === userId) {
        currentSession = null;
        saveSession(null);
        closeAdminModal();
        syncAuthUI();
    }
    updateBadges();
    renderAdminUsers();
    showToast("Usuario eliminado");
}

function resetUsers() {
    localStorage.removeItem(USER_STORAGE_KEYS.USERS);
    localStorage.removeItem(USER_STORAGE_KEYS.SESSION);
    usersData = [...DEFAULT_USERS];
    saveUsers(usersData);
    currentSession = null;
}
